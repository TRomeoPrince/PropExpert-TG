# Handover (29 December 2026)

## Live deployment
- Cloudflare Worker `propexpert-tg`, D1 database `propbot`
- Worker version 25 is deployed.
- Existing secret bindings and the AI/D1 bindings were preserved during deployment.
- Pushing to GitHub does not automatically deploy; deploy separately when worker code changes.

## Requirements agreed with the owner
- Any prop firm, not a fixed list: web search, plus manual entry for sites that block bots
- Detect questions from ordinary group messages
- Simple explanations, simpler on request
- Free to run where possible; owner works from a phone
- Provide official prop-firm challenge/account prices when asked

## Decisions
- Discount codes come only from the admin, never from the web
- Workers AI first, Gemini/NVIDIA as fallbacks
- Hand-written simpler explanations for common rules
- Limit: 10 AI questions per user per day; 20 s cooldown on unprompted group answers
- Conversation memory is per user/chat
- Pricing snapshots are separate Markdown files under `Prop-Museum/Price-*.md`
- Price answers must distinguish one-time, monthly, activation and promotional fees; always show checked date and official source

## Status
- Pricing support added to `worker.js`: `/price Firm Name` and natural-language price questions.
- 22 price records were inserted directly into the live D1 `museum` table and verified.
- New price files are also committed in GitHub and indexed in `Prop-Museum/README.md`.
- Worker deployment succeeded; version 25 is active.
- Price coverage is partial and should be expanded to more firms.
- 22 new firm/product dossiers have been added in the current batch; continue researching until the 50-entry target is reached.

## Next
- Test `/price Core Funded`, `/price Topstep`, and a natural-language question in Telegram.
- Continue adding official price records for more firms.
- Continue the next firm dossier batch.
- Recheck prices before quoting them as current; prices and promotions change.
