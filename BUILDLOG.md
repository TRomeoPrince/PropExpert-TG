# Build log (Claude and ChatGPT)

## Rules for any assistant working here
1. Read this file first. After each step, add a dated entry: what changed, how it was tested, whether it was deployed, what is unfinished.
2. `git pull` before editing. Compare the live Worker with `worker.js` before deploying, so nobody overwrites the other's work.
3. A push does not deploy. Deploy to Worker `propexpert-tg` (D1 `propbot`) and keep existing secrets.
4. Never commit keys or tokens. This repo is public.
5. Say clearly if something was only tested with mocks.

## Owner requirements
Any prop firm; answers in group and private chat; simple explanations; the owner's own codes and links take priority; free where possible; owner works from a phone; no source links in answers.

## How it works
- Files: `Prop-Museum/*.md` (firms, `Price-*.md` prices), `museum/general/rules.md`. `/sync` copies them into D1 (40 per run).
- Model order: Groq, Workers AI, Gemini, NVIDIA (NVIDIA is trial use only).
- Web: Groq browser search, then Tavily. `/price` added by ChatGPT.
- Codes: admin codes first; web codes only for firms with none, labelled unverified.
- Limits: 10 questions a day per member (admin exempt).
- Secrets: BOT_TOKEN, BOT_USERNAME, WEBHOOK_SECRET, TAVILY_API_KEY, GEMINI_API_KEY, NVIDIA_API_KEY, GROQ_API_KEY, GITHUB_TOKEN.

## History
- 27-28 Dec (Claude): first bot, web search, manual entry, group question detection, simpler explanations, follow-up memory, museum sync, gap alerts, ratings and feedback, Gemini, sync fixes.
- 29 Dec (ChatGPT): price records, `/price`, more firm files.
- 29 Dec (Claude): removed source links; longer memory; admin codes, links, broadcast (`/stop` opts out).
- 29 Dec (Claude): menu buttons; Groq replaces the unused Grok code; `/firms` lists museum firms; duplicate-name fix. Mock tests only.

- 29 Dec (Claude): keyboard buttons in private chat with an admin panel; groups keep inline menu. Mock tests only; deployed.
- 29 Dec (Claude): answers now load only the mentioned firms' files (museum is large). Mock tests; deployed.
- 30 Dec (Claude): fuller trailing drawdown entry in museum/general/rules.md (needs /sync).
- 30 Dec (Claude): passing and psychology guides (museum/general/guides.md), sent word for word. Needs /sync.
- 30 Dec (Claude): guides now add web tips; museum definitions that do not answer now trigger a web search. Mock tests.
- 30 Dec (Claude): trading plans for a named account (saved rules plus web); firm abbreviations such as NLF. Mock tests.
- 30 Dec (Claude): short forms (FN, NLF, Velo) resolved from museum names, then web; learned ones are remembered. Mock tests.
- 30 Dec (Claude): Feedback / Bug button; admin replies to feedback are forwarded to the member. Mock tests.
- 30 Dec (Claude): broadcast picker to choose groups and private users. Mock tests.
- 30 Dec (Claude): premium plan saved (FUTURE_PLANS.md); rate-limited models are skipped, all-failed message is friendly, Groq search backs up Tavily. Mock tests.
- 30 Dec (Claude): member limit raised to 50 a day for marketing. Deployed.
- 30 Dec (Claude): web search order is now Groq first, Tavily backup. Mock tests; deployed.
- 29 Dec (ChatGPT): added four affiliate deal entries directly to live D1 `propbot`: Moneta Funded (both supplied coupons and tracking link), Blue Guardian (40%, `PrinceR`), NextLevel Funded (60%, `PRINCE`), and Eightcap (`PRINCE10`). Verified all four rows with a read-back query. No Worker code change or redeploy needed; Telegram `/codes` response not independently tested.

## Open
- Live test: buttons, `/aitest`, codes, broadcast, `/price`.
- Verify firm and price figures against official pages; price coverage is partial.
- Rotate keys shared in chat; replace GITHUB_TOKEN with a read-only one.
