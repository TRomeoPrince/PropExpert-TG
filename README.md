# PropExpert-TG

Telegram bot (@EFSPropBot) that answers prop firm questions for Elite Funded Society.

## What it does
- Answers likely prop firm questions in the group, tagged or not
- Explains common rules simply and handles follow-ups
- Uses saved firm rules first, then web search (labelled unverified)
- `/ask`, `/price Firm`, `/firms`, `/codes`
- Admin (private chat): `/addfirm Name | link`, paste text, `/done`; `/code`; `/delfirm`

## Setup
Cloudflare Worker with a D1 binding `DB` and a Workers AI binding `AI`. Run `schema.sql` in D1.

Secrets: `BOT_TOKEN`, `BOT_USERNAME`, `WEBHOOK_SECRET`, optional `TAVILY_API_KEY`, `NVIDIA_API_KEY`.
Never commit secret values.

Open `/setup?key=WEBHOOK_SECRET` once, and disable privacy mode in @BotFather.
