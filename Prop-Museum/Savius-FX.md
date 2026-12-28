# Savius FX

- **Category:** Forex/CFD-style simulated prop firm (forex, indices and commodities)
- **Official website:** https://savius.com/
- **Official documentation:** https://docs.savius.com/
- **Status checked:** 2026-12-28
- **Account sizes:** $10,000, $25,000, $50,000 and $100,000
- **Account models:** 1-Step and 2-Step

## Programme comparison

| Rule | 1-Step | 2-Step |
|---|---:|---:|
| Evaluation phases | 1 | 2 |
| Profit target | 8% | Phase 1: 10%; Phase 2: 6% |
| Daily loss limit | 2.5% | 3% |
| Maximum loss | 5% trailing | 8% static |
| Evaluation consistency | Best day up to 30% of phase profit | Best day up to 30% of each phase profit |
| Minimum evaluation sessions | At least 4 as a result of consistency | At least 4 in each phase as a result of consistency |
| Funded buffer sessions | 10 | 10 |
| Funded payout best-day rule | Under 20% of cycle profit | Under 20% of cycle profit |
| Payout interval after first request | 10 calendar days | 14 days |

The firm's official comparison gives a $50K example:
- 1-Step: $4,000 target, $1,250 daily loss limit and $2,500 trailing maximum loss.
- 2-Step: $5,000 Phase 1 target, $3,000 Phase 2 target, $1,500 daily loss limit and $4,000 static maximum loss.

## Daily loss limit

- 1-Step: 2.5% of account size.
- 2-Step: 3% of account size.
- The amount is fixed in dollars and deducted from the balance at the start of each trading session.
- The session changes at 17:05 New York time (22:05 UTC during US standard time; 21:05 UTC during US daylight saving time).
- The rule is checked on equity, including open P&L and commissions. Reaching the threshold closes the account.

## Maximum loss

- 1-Step: 5% trailing maximum loss. It follows the highest equity peak, including intraday/open-profit peaks, and never moves down.
- 2-Step: 8% static maximum loss, based on the phase's starting balance.
- Loss limits apply in evaluation, funded buffer and permanent funded stages. Reaching a limit closes the account; the trader cannot return to a previous phase.

## Consistency

- Evaluation/Phase 1/Phase 2: best day may be up to 30% of phase profit. Exceeding 30% raises the required profit target; it does not itself close the account.
- Funded buffer: best day must be under 20% of buffer profit; otherwise the buffer target increases.
- Permanent funded account: best day must be under 20% of the current payout-cycle profit before a payout request becomes available.
- The evaluation consistency rule results in at least four trading days/sessions to pass.

## Funded path and payouts

Path:
- 1-Step: Evaluation → funded buffer → permanent funded account.
- 2-Step: Phase 1 → Phase 2 → funded buffer → permanent funded account.

Payouts are requested only from the permanent funded account. Ordinary request conditions:
- Balance at or above account size + 5%.
- All positions closed.
- At least 3 closed days since the last request, each with net session profit of at least 0.5% of account size.
- Best day under 20% of current payout-cycle profit.
- Payout interval: 10 calendar days for 1-Step; 14 days for 2-Step. The first request does not wait for an interval.
- No other pending request on the account.
- Monthly payout limit: $10,000 gross per person.

| Account | Required permanent funded balance | Qualifying day profit | Minimum request | Maximum gross per request |
|---|---:|---:|---:|---:|
| $10K | $10,500 | $50 | $100 | $400 |
| $25K | $26,250 | $125 | $100 | $1,000 |
| $50K | $52,500 | $250 | $100 | $2,000 |
| $100K | $105,000 | $500 | $100 | $3,000 |

- Profit split: 80% below the second checkpoint; 85% from the second checkpoint; 90% at the third checkpoint.
- Checkpoints are +5%, +10% and +15% cumulative gross profit measured from the start of the funded buffer.
- A 2% processing fee applies after the profit split.
- Requests are gross amounts and are constrained by available closed-session profit, account cap, monthly limit and distance to the loss threshold.
- Savius states it normally takes up to 72 business hours to take charge of a payout request. While a request is pending or under review, traders must not trade.
- At the +15% checkpoint, a 5-day internal review begins after payout-cycle consistency and closed-position conditions are satisfied. All Savius accounts are paused during this review.

## Trading conditions and prohibited conduct

- Overnight and weekend holding are permitted in all phases, funded buffer and permanent funded account.
- No trades for 30 consecutive calendar days closes an account for inactivity.
- News window: the official FAQ states that the news window blocks new positions but does not itself close the account; exact event buffer and affected event list should be checked in the current detailed news policy.
- The official rules identify hedging, EAs and copy trading with other people as examples of prohibited practices that can lead to review, account closure or payout denial.
- Specific EA permissions, permitted copy-trading arrangements, platform list, leverage and complete prohibited-practice definitions: **Not stated** in the sources linked below.
- Commissions per lot: forex $2 per side ($4 round turn); metals/energy $3 per side ($6 round turn); indices $0, according to the official commission article.

## Pricing

Current challenge prices are not recorded here because the cited documentation pages do not provide a stable complete price table for all sizes and both models. Check the live checkout page for the selected account. **Not stated**.

## Official sources

- [What is Savius FX?](https://docs.savius.com/faq/what-is-savius-fx)
- [1-Step vs 2-Step](https://docs.savius.com/faq/what-is-the-difference-between-1-step-and-2-step-on-savius-fx)
- [Daily Loss Limit](https://docs.savius.com/faq/how-does-the-daily-loss-limit-work-on-savius-fx)
- [Maximum Loss Limit](https://docs.savius.com/faq/how-does-the-maximum-loss-limit-work-on-savius-fx)
- [Consistency Rule](https://docs.savius.com/faq/how-does-the-consistency-rule-work-on-savius-fx)
- [Payout Requirements](https://docs.savius.com/faq/what-are-the-requirements-for-a-payout-on-savius-fx)
- [Payout Amounts](https://docs.savius.com/faq/how-much-can-i-withdraw-per-payout-on-savius-fx)
- [Profit Checkpoints](https://docs.savius.com/faq/how-do-profit-checkpoints-work-on-savius-fx)
- [Profit Split](https://docs.savius.com/faq/what-profit-split-do-i-get-on-savius-fx)
- [Overnight and Weekend Holding](https://docs.savius.com/faq/can-i-hold-positions-overnight-and-over-the-weekend-on-savius-fx)
- [Account Closure Rules](https://docs.savius.com/faq/which-rules-can-close-my-savius-fx-account)
- [Commissions](https://docs.savius.com/faq/what-are-the-commissions-on-savius-fx)

**Important:** Savius states that trading is simulated in every phase, including funded stages. Account balances are not withdrawable capital; eligible payouts are calculated as a share of simulated profits under its terms.
