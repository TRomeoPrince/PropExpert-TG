# Handover (28 December 2026)

## Live deployment
- Cloudflare Worker `propexpert-tg`, D1 database `propbot`
- Pushing to GitHub does NOT deploy. Deploy to Cloudflare separately, keeping existing secrets.
- `worker.js` here matches the deployed code at the time of writing.

## Requirements agreed with the owner
- Any prop firm, not a fixed list: web search, plus manual entry for sites that block bots
- Detect questions from ordinary group messages
- Simple explanations, simpler on request
- Free to run where possible; owner works from a phone

## Decisions
- Discount codes come only from the admin, never from the web
- Workers AI (Llama 3.3 70B) first, NVIDIA as backup (NVIDIA free endpoint is trial use only)
- Hand-written simpler explanations for common rules
- Limit: 10 AI questions per user per day; 20 s cooldown on unprompted group answers
- Conversation memory: last exchange per user, 10 minutes

## Status
- Seen working in the group: unprompted answers and simplify replies
- Simulated tests only: web search, admin commands, latest follow-up memory
- No firms or codes confirmed as added yet

## Next
- Retest follow-ups in the group
- Test web search and `/claim`, then add firms and codes
- Tune question detection from real chat examples
