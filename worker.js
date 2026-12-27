// Prop firm bot: Telegram -> Cloudflare Worker -> D1 + Workers AI
// Bindings: DB (D1), AI (Workers AI)
// Secrets:  BOT_TOKEN, WEBHOOK_SECRET   Variable: BOT_USERNAME (no @)
// Optional: MODEL
const DEFAULT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const DAILY_LIMIT = 10; // AI questions per user per day (UTC)

const HELP = `Ask me about prop firms.
/ask your question
/firms - firms I have verified data for
/codes - current discount codes
Always confirm rules on the firm's official site before buying.`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // One-time setup: open /setup?key=WEBHOOK_SECRET in a browser
    if (url.pathname === "/setup") {
      if (url.searchParams.get("key") !== env.WEBHOOK_SECRET) return new Response("Forbidden", { status: 403 });
      const r = await tg(env, "setWebhook", {
        url: `${url.origin}/webhook`,
        secret_token: env.WEBHOOK_SECRET,
        allowed_updates: ["message"],
      });
      return new Response(await r.text());
    }

    if (url.pathname !== "/webhook" || request.method !== "POST") return new Response("OK");
    if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET)
      return new Response("Forbidden", { status: 403 });

    const update = await request.json();
    ctx.waitUntil(handle(update.message, env).catch((e) => console.error(e.stack || e.message)));
    return new Response("OK");
  },
};

function tg(env, method, body) {
  return fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function handle(msg, env) {
  if (!msg?.text || msg.from?.is_bot) return;
  const bot = env.BOT_USERNAME.toLowerCase();
  const text = msg.text.trim();
  const reply = (t) =>
    tg(env, "sendMessage", {
      chat_id: msg.chat.id,
      text: t.slice(0, 4000),
      reply_parameters: { message_id: msg.message_id },
      link_preview_options: { is_disabled: true },
    });

  const cmd = text.match(/^\/(\w+)(?:@(\w+))?\s*([\s\S]*)$/);
  if (cmd && cmd[2] && cmd[2].toLowerCase() !== bot) return; // meant for another bot

  let question;
  if (cmd) {
    const name = cmd[1].toLowerCase();
    if (name === "start" || name === "help") return reply(HELP);
    if (name === "firms") return reply(await listFirms(env));
    if (name === "codes") return reply(await listCodes(env));
    if (name !== "ask") return;
    question = cmd[3];
  } else {
    const tagged = text.toLowerCase().includes(`@${bot}`);
    const repliedToBot = msg.reply_to_message?.from?.username?.toLowerCase() === bot;
    if (msg.chat.type !== "private" && !tagged && !repliedToBot) return;
    question = text.replace(new RegExp(`@${bot}`, "gi"), "");
  }

  question = question.trim().slice(0, 600);
  if (!question) return reply("Type your question after /ask");
  if (!(await underLimit(env, msg.from.id))) return reply("You've reached today's question limit. Try again tomorrow.");
  return reply(await answer(env, question, msg.reply_to_message?.text));
}

async function underLimit(env, userId) {
  const day = new Date().toISOString().slice(0, 10);
  const row = await env.DB.prepare(
    "INSERT INTO usage (user_id, day, n) VALUES (?, ?, 1) " +
    "ON CONFLICT(user_id, day) DO UPDATE SET n = n + 1 RETURNING n"
  ).bind(String(userId), day).first();
  return row.n <= DAILY_LIMIT;
}

async function listFirms(env) {
  const { results } = await env.DB.prepare("SELECT name, checked_on FROM firms ORDER BY name").all();
  if (!results.length) return "No verified firms have been added yet.";
  return results.map((f) => `• ${f.name} (checked ${f.checked_on})`).join("\n");
}

async function listCodes(env) {
  const { results } = await env.DB.prepare(
    "SELECT name, code, discount, code_expires, affiliate FROM firms " +
    "WHERE code IS NOT NULL AND (code_expires IS NULL OR code_expires >= date('now')) ORDER BY name"
  ).all();
  if (!results.length) return "No active codes right now.";
  const lines = results.map((f) =>
    `• ${f.name}: ${f.code} (${f.discount})${f.code_expires ? `, until ${f.code_expires}` : ""}${f.affiliate ? " *" : ""}`
  );
  if (results.some((f) => f.affiliate)) lines.push("\n* Affiliate code: we may earn a commission.");
  return lines.join("\n");
}

async function answer(env, question, previous) {
  const { results } = await env.DB.prepare(
    "SELECT name, market, facts, source_url, checked_on, affiliate FROM firms"
  ).all();
  if (!results.length) return "I don't have verified firm data yet.";

  const context = `${question} ${previous || ""}`.toLowerCase();
  const named = results.filter((f) => context.includes(f.name.toLowerCase()));
  // Named firms only; otherwise all of them (fine for about 10 short entries)
  const data = (named.length ? named : results).slice(0, 10)
    .map((f) => `FIRM: ${f.name}\nMarket: ${f.market}\n${f.facts}\nSource: ${f.source_url}\nChecked: ${f.checked_on}\nAffiliate partner: ${f.affiliate ? "yes" : "no"}`)
    .join("\n\n");

  const out = await env.AI.run(env.MODEL || DEFAULT_MODEL, {
    max_tokens: 400,
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You answer questions about prop trading firms in a Telegram group. " +
          "Use ONLY the FIRM DATA below. If it does not contain the answer, say you don't have verified information. " +
          "Never invent rules, prices or discount codes; for codes tell the user to send /codes. " +
          "Never promise profit or payouts. When recommending, ask for budget, market and style if unknown, " +
          "and say if a recommended firm is an affiliate partner. " +
          "Be short, plain text, and end with the source link and checked date you used.\n\nFIRM DATA:\n" + data,
      },
      ...(previous ? [{ role: "assistant", content: previous.slice(0, 1000) }] : []),
      { role: "user", content: question },
    ],
  });
  return out.response?.trim() || "I couldn't answer that. Try rephrasing.";
}
