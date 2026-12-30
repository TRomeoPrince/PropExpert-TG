# Investabl

- **Canonical name:** Investabl
- **Operator:** Investabl Limited
- **Official website:** https://app.investabl.ai/
- **Rules engine / rulebook:** https://app.investabl.ai/rules
- **Terms:** https://app.investabl.ai/terms
- **Company information:** https://app.investabl.ai/about
- **Help centre:** https://help.investabl.ai/
- **Date checked:** 30 December 2026
- **Classification:** Retail simulated FX/CFD evaluation and instant-funded provider.

## Operator and account model

Investabl Limited states that it is incorporated in Saint Lucia (IBC registration 2026-00599; incorporated 3 August 2026). The company says it is not authorised or regulated by the Saint Lucia Financial Services Commission or another financial authority.

The company's terms and About page state that both evaluation and funded accounts are simulated, use virtual capital and do not place orders in real markets. Payouts are performance rewards paid from the firm's own funds, not brokerage withdrawals. The firm publishes on-chain payout proofs; these are firm-provided records and are not an independent audit of payout reliability.

## Programme catalogue

The current rulebook lists Ultra, Pro, 2-Step, Instant Flow and Instant Lite. Platforms are the proprietary Investabl terminal and, for selected plans, MetaTrader 5. Platform and rules are fixed when the plan is purchased, subject to specific conduct settings that the rulebook says can be updated live.

### Evaluation products

| Plan | Target | Daily loss | Maximum loss | Best-day rule | Minimum days | Profit split |
|---|---:|---:|---:|---:|---:|---:|
| Ultra | 10% | 2% or 3% by selected version | 6% static | None | 3 | 80% |
| Pro | 8% | 4% | 8% static | 40% | 3 | 80% |
| 2-Step | 8% then 5% | 4% | 10% static | None in the published table | 3 per phase | 80% |

The 2-Step phase-2 target is 5%; the starting balance resets to the original account size after phase 1. Each phase requires at least three separate trading days. The rulebook says there is no evaluation deadline.

### Instant products

| Plan | Daily loss | Maximum loss | Profit split | Additional funded-stage condition |
|---|---:|---:|---:|---|
| Instant Flow | 3% | 5% trailing | 70% | 1.5% floating-loss limit |
| Instant Lite | 3% | 6% | 70% | 20% best-day rule on payouts |

Instant plans have no evaluation target or minimum evaluation days. The published table includes account sizes from $1,000 to $8,000 for Instant products; availability varies by plan and platform.

### Published fee examples

These are live-page snapshots captured 30 December 2026, not guaranteed future checkout prices.

| Plan / size | Investabl terminal | MetaTrader 5 |
|---|---:|---:|
| $3K Ultra | $33 (3% daily) or $25 (2% daily) | Not listed |
| $5K Ultra | $55 (3% daily) or $39 (2% daily) | $57 (3%) or $41 (2%) |
| $10K Ultra | $109 (3%) or $79 (2%) | $111 (3%) or $81 (2%) |
| $25K Ultra | $229 (3%) or $169 (2%) | $231 (3%) or $171 (2%) |
| $50K Ultra | $450 (3%) or $319 (2%) | $452 (3%) or $321 (2%) |
| $3K Pro | $27 | Not listed |
| $5K Pro | $44 | $46 |
| $10K Pro | $89 | $91 |
| $25K Pro | $199 | $201 |
| $50K Pro | $399 | $401 |
| $5K 2-Step | $29 | $31.90 |
| $10K 2-Step | $59 | $64.90 |
| $25K 2-Step | $129 | $141.90 |
| $1K Instant Flow | $29 | $31.90 |
| $3K Instant Flow | $89 | $97.90 |
| $5K Instant Flow | $179 | $196.90 |
| $8K Instant Flow | $249 | $273.90 |
| $1K Instant Lite | $25 | $27.50 |
| $3K Instant Lite | $59 | $64.90 |
| $5K Instant Lite | $95 | $104.50 |
| $8K Instant Lite | $155 | $170.50 |

## Risk calculation and evaluation conditions

- Daily loss is equity-based and resets at 00:00 UTC. The daily floor is recalculated from that day's starting equity.
- Maximum loss on Ultra, Pro and 2-Step is static at the stated percentage below starting balance.
- Instant Flow has a 5% trailing maximum loss; Instant Lite has a 6% maximum loss.
- The rulebook uses closed balance for the evaluation profit target. Open positions must be closed before a pass is confirmed.
- Evaluation trading days are UTC calendar days on which at least one trade is opened or closed.
- A breach closes the account permanently; the rules describe no reset or appeal on that account.
- A free 15-day $10,000 evaluation trial is advertised. It uses the same rules as the selected challenge but does not pay rewards.

## Trading conduct

- Bots and EAs are allowed, provided they are controlled by the trader and do not exploit the platform.
- Copy trading is allowed between the trader's own accounts only; copying from other people, signal groups or services is prohibited.
- Martingale, HFT, latency arbitrage, cross-account hedging, coordinated/mirror trading with other people's accounts, bug exploitation and simulated-environment abuse are prohibited.
- Same-symbol opposing positions in one account are prohibited.
- Minimum holding time is 20 seconds. Profit from trades closed sooner is removed; losses count in full.
- A five-hour news window applies around high-impact releases on affected symbols. Profit from trades opened or closed inside the window is removed, subject to the published exemption for positions opened at least five hours before the window begins. Losses count in full.
- Leverage is up to 1:20, with crypto capped at 1:2.
- Maximum aggregate open exposure by market: Forex 5 lots, Metals 5 lots, Indices 30 lots, Crypto 5 lots and Energy 20 lots.
- Published markets include Gold, Silver, SPX500, WTI Oil, Brent Oil, BTC/USD, EUR/USD, GBP/USD, USD/JPY and NAS100.
- The Investabl terminal uses the firm's own published spread/commission structure. Metals commission is 0.001% of trade value; Forex commission is 0.0034%. Indices, crypto and energy are spread-only.
- MT5 spread and swap are set by the broker; Investabl says it does not add a markup.

## Funded payout conditions

- Standard funded split: 80%; Instant Flow and Instant Lite: 70%.
- Ultra/Pro/2-Step payout unlock: three qualifying profitable days in the payout cycle. Each day must close at least 0.5% up; the count restarts after each payout.
- Instant Lite has a 20% best-day limit on payout-window profit.
- Minimum payout is 1% of account size, capped at $100 (e.g. $50 on a $5,000 account).
- Payouts are on demand and paid on-chain. The firm publishes a live median processing-time figure, which is a company-reported metric.
- A 3% processing fee, or $1 if higher, is deducted from the trader's profit share.
- The challenge fee is refunded in full with the third successfully paid payout.
- A payout may be subject to 24–48 hours of manual review.
- Funded accounts close after 30 days without opening a trade.
- The rulebook states lifetime payout is uncapped for the Ultra example; other plan-specific payout caps should be checked in the exact selected plan record.

## Eligibility and Uganda

The current restricted-region list names Belarus, Cuba, Iran, Myanmar, North Korea, Russia, Syria, the United States, Venezuela, and Crimea, Donetsk and Luhansk. Uganda is not named in that list. This is not a guarantee of acceptance: the firm also conducts sanctions/PEP screening and can update restrictions.

The available payout networks and whether Ugandan residents can use a supported wallet/payment route should be confirmed with the firm and at checkout. Do not assume a Ugandan bank payout is offered; the public rules describe on-chain payouts.

## Important cautions

- The rules page is a live rules engine, and its own text says some conduct settings (minimum holding time, exposure caps, leverage and news-window settings) can be read live and may change for existing accounts unless an account-specific override applies.
- The firm says targets, loss limits, split and payout terms are frozen at purchase. Save the account's purchased rule snapshot.
- The company describes itself as unregulated and all accounts as simulated. Do not describe the programme as a live broker account or treat account size as cash capital.

## Official source register

1. https://app.investabl.ai/rules
2. https://app.investabl.ai/about
3. https://app.investabl.ai/terms
4. https://help.investabl.ai/en/articles/16554314-what-are-the-different-trading-rules
5. https://help.investabl.ai/en/articles/16555239-funded-accounts
