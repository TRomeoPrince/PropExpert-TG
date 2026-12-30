# Propr

**Firm:** Propr  
**Reference:** Official Propr rulebook and official website  
**Date checked:** 30 December 2026  
**Category:** Retail simulated prop programme for perpetual futures and prediction markets

## Programme scope

Propr operates two distinct programme lines:

1. Perpetual futures (Perps), built on Hyperliquid.
2. Prediction markets, using Polymarket.

This dossier keeps their rules separate. The official rulebook is version 1.0 and expressly governs Classic 1-Step, Turbo 1-Step, Pro 1-Step, 1-Step Max, Classic 2-Step, and the Predictions programme.

- Maximum funded balance: $300,000 aggregate.
- Maximum challenge AUM: $200,000 aggregate.
- Reward split: 80%.
- Payout currency: USDC, on-chain.
- Payout processing: within 24 hours, according to the rulebook.
- Time limit: none.
- Minimum trading days: none.
- Challenge fees: one-time; non-refundable once the account is activated.
- KYC: not required to buy or begin a challenge; required before funded-account activation and payout.

## Perps — challenge types

### Classic 1-Step

| Account | Fee | Target | Daily loss | Max drawdown |
|---|---:|---:|---:|---:|
| $5,000 | $60 | 10% | 3% | 6% static |
| $10,000 | $110 | 10% | 3% | 6% static |
| $25,000 | $275 | 10% | 3% | 6% static |
| $50,000 | $495 | 10% | 3% | 6% static |
| $100,000 | $999 | 10% | 3% | 6% static |
| $200,000 | $1,998 | 10% | 3% | 6% static |

### Turbo 1-Step

| Account | Fee | Target | Daily loss | Max drawdown |
|---|---:|---:|---:|---:|
| $5,000 | $25 | 9% | 3% | 3% static |
| $10,000 | $50 | 9% | 3% | 3% static |
| $25,000 | $125 | 9% | 3% | 3% static |
| $50,000 | $245 | 9% | 3% | 3% static |
| $100,000 | $450 | 9% | 3% | 3% static |
| $200,000 | $899 | 9% | 3% | 3% static |

### Pro 1-Step

| Account | Fee | Target | Daily loss | Max drawdown |
|---|---:|---:|---:|---:|
| $5,000 | $45 | 12% | 3% | 5% static |
| $10,000 | $85 | 12% | 3% | 5% static |
| $25,000 | $185 | 12% | 3% | 5% static |
| $50,000 | $355 | 12% | 3% | 5% static |
| $100,000 | $699 | 12% | 3% | 5% static |
| $200,000 | $1,399 | 12% | 3% | 5% static |

### 1-Step Max

| Account | Fee with 3% daily limit | Fee without daily limit | Target | Max drawdown |
|---|---:|---:|---:|---:|
| $5,000 | $49 | $91 | 10% | 5% static |
| $10,000 | $95 | $177 | 10% | 5% static |
| $25,000 | $249 | $438 | 10% | 5% static |
| $50,000 | $495 | $872 | 10% | 5% static |

The 1-Step Max product is not listed for $100K or $200K. Without the optional daily-loss limit, the 5% static drawdown is the only loss floor. Max leverage is 40x on the S&P 500 and Nasdaq, 20x on gold, 10x on WTI/Brent oil and standard limits on other markets. Total open exposure cannot exceed 40x starting balance.

### Classic 2-Step

| Account | Fee | Step 1 target | Step 2 target | Daily loss | Max drawdown |
|---|---:|---:|---:|---:|---:|
| $5,000 | $50 | 5% | 10% | 5% | 8% trailing |
| $10,000 | $100 | 5% | 10% | 5% | 8% trailing |
| $25,000 | $250 | 5% | 10% | 5% | 8% trailing |
| $50,000 | $450 | 5% | 10% | 5% | 8% trailing |
| $100,000 | $749 | 5% | 10% | 5% | 8% trailing |
| $200,000 | $1,499 | 5% | 10% | 5% | 8% trailing |

The 2-Step drawdown trails the high-water mark, but stops trailing once it reaches the starting balance. It resets to the starting level after a payout.

## Perps — risk calculation and breaches

- Daily loss is calculated from start-of-day balance and resets at 00:00 UTC.
- 1-Step daily loss: 3%.
- 2-Step daily loss: 5%.
- 1-Step Max: optional 3% daily limit; without it, only the 5% static maximum drawdown applies.
- Drawdown and breach checks are equity-based, including floating/open P&L.
- A touch of either equity floor triggers a breach. Open positions are closed and the account is permanently disabled.
- Breaches are final; no reset or appeal is stated.
- For 2-Step, Step 2 begins at the original starting balance after Step 1 is passed.

## Perps — trading permissions

The rulebook says there is no consistency rule, minimum trading-day requirement, time limit, profit cap, mandatory stop-loss, risk-per-trade rule or general news restriction during challenges. Weekend holding, scalping, swing trading, grid trading, EAs/bots and copy trading are allowed.

Exception: funded 1-Step Max accounts cannot open or close positions from two minutes before to two minutes after a high-impact news event. This restriction does not apply to the 1-Step Max challenge or other Propr accounts.

Maximum standard leverage by asset class:
- BTC, ETH and SOL perpetuals: 10x.
- Other crypto perpetuals: 2x.
- Equity perpetuals: 4x.
- S&P 500 and Nasdaq indices: 10x.
- Other indices: 5x.
- Gold, silver, WTI and Brent: 8x.
- Other commodities: 5x.
- FX perpetuals: 25x.

## Perps — funded stage and payouts

- Reward split: trader 80%, Propr 20%.
- Payouts: on demand, no minimum waiting period.
- Minimum payout: $20.
- Processing: within 24 hours.
- Method: USDC on-chain.
- All positions must be closed before requesting a payout.
- Full available profit is swept; partial withdrawals are not available.
- Account balance and drawdown reference reset to the initial funded balance after payout.
- No payout is available on challenge or breached accounts.

## Predictions — separate Polymarket programme

The rulebook lists one Predictions Standard plan: a 1-Step challenge on Polymarket crypto, sports and politics markets.

| Plan | Account size | Fee |
|---|---:|---:|
| Mini | $1,000 | $18 |
| Core | $5,000 | $89 |
| Pro | $10,000 | $179 |
| Elite | $25,000 | $449 |

- Performance target: 15%.
- Daily drawdown: 4% static, resets at 00:00 UTC.
- Total drawdown: 7% static.
- No time limit, minimum trading days or consistency rule.
- Position cap per market: 1/20 of account size.
- Aggregate position cap: 1/10 of account size.
- Only one side of a market may be held; opposite sides across accounts are prohibited.
- Crypto Up/Down entries close 60 seconds before scheduled resolution.
- Orders fill two seconds after submission at the live price then available.
- Minimum hold time: 10 seconds.
- Positions open only between 10¢ and 90¢.
- Polymarket taker fees apply; no funding payments.
- Each payout requires three profitable days since the prior payout; each day must be at least +1%, and days need not be consecutive.
- Payout range: $20 minimum up to 5% of account size per payout.
- Funded daily profit cap: 5% of account size per UTC day.
- Reward split: 80%, paid in USDC.
- Prediction challenges are unavailable to US residents and residents of listed restricted jurisdictions.

## Prohibited conduct and eligibility

Prohibited conduct includes exploiting bugs or latency, account sharing/selling, identity fraud, opposite hedging across accounts or external venues, collusion, challenge cycling intended as binary gambling, wash trading and non-replicable high-risk activity. The firm may suspend or terminate accounts and withhold payouts following review.

The rulebook lists restricted countries and regions; eligibility must be checked directly before purchase. KYC is required before funded-account activation and no payout is processed without completed KYC.

## Official sources

- [Propr — official website](https://www.propr.xyz/)
- [Propr — official rulebook](https://www.propr.xyz/rules)
- [Propr — transparency page](https://www.propr.xyz/transparency)

## Research notes

This dossier prioritizes the official version 1.0 rulebook over the homepage's simplified product selector. The official rulebook contains separate, detailed Perps and Predictions sections. Fees are the listed schedule at the date checked and may change; confirm the selected account and current checkout amount before purchase.
