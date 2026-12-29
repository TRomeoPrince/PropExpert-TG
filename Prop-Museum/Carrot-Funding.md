# Carrot Funding

- **Category:** Crypto-native simulated prop evaluation with hybrid funded-trade routing
- **Official website:** https://carrotfunding.io/
- **Official rulebook:** https://carrotfunding.io/rulebook/
- **Checked:** 29 December 2026

## Operating model
CarrotFunding runs its own terminal with Hyperliquid as its native execution venue. Evaluation and funded accounts are simulated; account balances, profits and losses are notional. Prices and fills follow Hyperliquid's live order book, and rewards are paid in USDC.

## Challenge options
The challenge builder allows:
- 1-Phase evaluation: 10% profit target.
- 2-Phase evaluation: 5% Phase 1, then 10% Phase 2.
- Account sizes: $5,000, $10,000, $20,000, $50,000 and $100,000.
- Maximum loss / daily loss pairs: 3%/3%, 6%/3%, or 8%/4%.
- Profit splits: 60%, 80% or 90%.
- Optional lifetime payout caps: none, 10% or 20% of account size.
- Leverage up to 5x.

## Drawdown and risk
- Daily loss limit is measured from equity at 00:00 UTC and resets at 00:00 UTC.
- Maximum loss is static during the challenge.
- In funded accounts, maximum loss becomes a Loss Floor that rises with the highest closed balance (including withdrawals counted as if still in the account) and stops at the starting balance.
- Touching either equity limit breaches and permanently terminates the account.
- No time limit, inactivity rule, best-day rule or consistency requirement.
- News trading and weekend holding are allowed.
- Bots, APIs and AI tools are allowed; profits from positions held under 15 seconds do not count, while losses do.

## Payouts
- On-demand once eligible.
- Paid in USDC on Arbitrum or HyperEVM.
- Minimum payout request: $125 before profit split.
- Standard processing usually under 24 hours, but may take up to 30 days if further checks are required.
- The selected profit split (60%, 80% or 90%) applies.
- Identity verification is required after passing and before funded activation; traders have 30 days to complete it.

## Critical hybrid-routing disclosure
CarrotFunding states that it decides at its sole discretion whether a funded trade is:
- **A-booked:** matched with a trade on Hyperliquid using its vault capital.
- **B-booked:** kept internally with no matching on-chain trade.
- **Partly routed:** a portion is matched on-chain and the remainder is kept internally.

The trader's P&L is stated to be the same whichever route is selected. Therefore, do not tell users that every funded trade is executed on-chain. Only the A-booked portion is visible as a matching Hyperliquid trade.

## Sources
- https://carrotfunding.io/
- https://carrotfunding.io/rulebook/
- https://carrotfunding.io/hyperliquid-prop-firm/
