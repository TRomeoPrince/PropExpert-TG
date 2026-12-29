# Doji Perps

**Firm:** Doji Perps (operated by Volatys Dynamics LTD, Gibraltar)  
**Reference:** Official Rulebook v1.3, Rules page and FAQ  
**Date checked:** 29 December 2026  
**Category:** Retail simulated crypto perpetual-futures prop programme

## Product and market

Doji Perps evaluates traders on perpetual futures through its own browser-based terminal using Hyperliquid market prices. The firm states that both evaluation and funded accounts are simulated; no trades are executed on live markets. Published account sizes range from $5,000 to $100,000.

## 1-Step — Fast Track

Default configuration:
- Profit target: 10%.
- Daily loss: 5%.
- Maximum drawdown: 10%, static by default.
- Profit split: 80%.
- Minimum trading days: 5.
- No time limit.
- Default daily payout frequency.
- Configurable before purchase: target 5–15%; daily loss 2–8%; max drawdown 4–12%; calculation method (intraday, end-of-day or static); profit split 50–90%; minimum days 3–10; consistency 10–50%; payout frequency.

## 2-Step — Classic

Default configuration:
- Phase 1 target: 8%.
- Phase 2 target: 5%.
- Daily loss: 5%.
- Maximum drawdown: 10%, trailing by default.
- Profit split: 80%.
- Minimum trading days: 10 total, normally split 60/40 between phases.
- No time limit.
- Configurable before purchase: phase 1 target 5–12%; phase 2 target 3–8%; daily loss 3–8%; max drawdown 6–15%; loss calculation type; profit split 70–90%; minimum days 5–20; payout frequency.

## Loss and breach mechanics

- The trading day resets at 00:00 UTC.
- Daily loss and maximum drawdown are checked against equity; calculation methods are configurable.
- Touching the daily-loss floor is a soft breach: open positions close and trading is blocked until the next UTC reset, but the account remains active.
- Touching the maximum-drawdown floor is a hard breach and closes the account.
- The maximum drawdown never resets; 2-Step uses a trailing high-water mark by default.

## Funded payouts

- Daily, weekly or bi-weekly payout frequency can be selected.
- Daily payout accounts have no minimum funded trading days; the consistency rule still applies.
- Weekly payouts require 5 trading days per cycle; bi-weekly requires 10.
- Consistency is configurable at 10–50% on 1-Step; daily payouts cap it at 30%. Weekly/bi-weekly payouts are not capped by that rule.
- Profit split is configurable: 50–90% on 1-Step and 70–90% on 2-Step. Above 80% requires Doji Coins earned through trading.
- Payouts are requested through Doji Wallet; identity verification is required before the first payout. Rise or Confirmo are listed payout rails.

## Trading permissions and restrictions

The rulebook expressly allows news trading, overnight/weekend holding, EAs/algorithmic trading, copying between the trader's own accounts, and trading without a mandatory stop-loss, subject to the configured risk limits and the rulebook's prohibited-conduct section. Do not interpret permission for own-account copying as permission to copy other people's accounts.

## Not stated / verify

Fees depend on account size and configured parameters; the configurator is the controlling price source. Check the current rulebook for prohibited conduct, funding payments on open positions, market-specific leverage caps and payout caps before purchase.

## Official sources

- https://dojiperps.com/rules
- https://dojiperps.com/legal/rules
- https://dojiperps.com/faq
