# Master List Audit — coverage, aliases and unresolved verification

- **Repository:** `TRomeoPrince/PropExpert-TG`
- **Checked:** 30 December 2026
- **Purpose:** prevent duplicate dossiers and distinguish retail challenge firms from institutional trading businesses.

## Repository coverage at this audit

The Museum index currently links **345 unique non-README Markdown records**:
- **322 firm, programme, status and institutional profiles**
- **22 dated price snapshots**
- **1 master-list audit guide**

The directory contains 346 Markdown files: README.md plus 345 unique indexed records. README.md contains 348 Markdown link references, including repeated references, resolving to all 345 distinct non-README files. No broken Markdown links were found. The Cloudflare D1 `museum` table contains legacy duplicate rows and paths that are not part of the current GitHub directory, so its global row count is not a reliable measure of repository coverage. This audit certifies only the records explicitly synchronized and SHA-checked in each batch.

## Duplicate and alias handling

| Names encountered | Treatment |
|---|---|
| The5ers / The 5%ers | Same firm; retain one canonical dossier. |
| My Funded Futures / MyFundedFutures | Same futures brand; do not create duplicate firm records. |
| Goat Funded Trader / Goat Funded Futures | Same brand family, but FX/CFD and Futures products remain separate where their rules differ. |
| Alpha Funded / Alpha Trader Firm | Same brand family where the official brand identity confirms it; keep the canonical Alpha Trader Firm record. Do not merge with Alpha Capital Group. |
| Quant Tekel / QT Funded | Same brand family; QT Funded is the canonical current rules dossier. |
| My Flash Funding / Sway Funded | My Flash Funding is retained as a historical acquired-brand record; do not list it as a separate active firm. |
| Savius FX / Savius Futures | Separate programme types; keep separate rule records. |
| The Trading Pit Futures / The Trading Pit CFD & Stocks | Separate programmes; keep separate rule records. |
| Tradeify Futures / Tradeify FX / Tradeify Perps | Same wider brand family, but distinct products, platforms and rules; keep separate records. |
| Day One Funded Genesis / Day One Funded Futures | Same brand, materially different markets and programme rules; keep separate records. |
| Blue Guardian / Blueberry Funded | Distinct brands and firms; do not merge based on similar names. |
| Maven Trading / Maven Securities | Distinct firms; do not merge based on the shared word Maven. |
| Quantlab / Quant Tekel | Distinct entities; do not merge. |
| Axi Select | Broker-operated capital allocation programme, not a paid retail challenge. |
| Black Eagle Financial Group / Chimera Securities | Professional trader capital relationships, not standard pay-to-enter simulated challenges. |

## Institutional firms are a separate category

Institutional proprietary traders, market makers, liquidity providers, systematic investment managers, CTAs and broker-dealers are documented separately from retail challenge providers. Examples include Jane Street, Citadel Securities, Jump Trading, HRT, DRW, Optiver, IMC, SIG, Flow Traders, Akuna, Belvedere, CTC, Virtu, Tower Research, Two Sigma, AQR, D. E. Shaw, Arrowstreet, Balyasny, 3Red Partners, AlphaGrep, Graviton, Quadeye, Quantlab, GTS, XTX Markets, B2C2, CFM and other firms listed in the README.

A firm appearing in this institutional section does not mean it sells retail funded challenges. No retail evaluation fee, drawdown rule or retail profit split should be invented where the firm does not publish one.

## Records requiring extra caution or further official verification

| Firm / brand | Current research status |
|---|---|
| WSFunded / Wall Street Funded | Legal-name change to WSFMarkets Ltd. recorded; current numerical rules and payout terms still need direct official confirmation. |
| DNA Funded | Apparently inactive or unavailable; no official closure notice verified. Historical record only. |
| AstroFund | Official website displayed a maintenance notice on the check date. Historical evaluation rules were captured; Uganda appears on its official restricted-country list. Confirm current service availability before relying on it. |
| Blink Funding | Official marketing and FAQ pages found, but a complete current numerical rule matrix was not accessible. |
| Amadeux | Official programme structure found; exact model-specific numerical rules and broker execution agreement require confirmation. |
| Bastion Trading | Institutional identity supported by company information and SEC-filed material, but its own corporate website did not provide a readable detailed profile in this pass. |
| D. E. Shaw | Provisional institutional profile; more detailed official corporate material should be added before stating strategy or asset-class specifics. |
| Direct Funded Trader | Current homepage advertises multiple variants, while its terms and FAQ contain older or inconsistent descriptions. Use the exact selected product agreement. |
| Equity Edge | Official terms establish a simulated model; third-party warning counts are recorded as community-platform flags, not regulatory findings. |
| Carrot Funding | Official rulebook confirms simulated accounts and a hybrid A-book/B-book funded-trade model. Do not claim every funded trade is executed on-chain. |

## Data integrity

- Firm/product rules are sourced from the official firm's own website, terms, help centre or legal disclosures wherever available.
- Third-party sources are identified as such and used only for context or historical status when an official source is unavailable.
- Missing or unverified rules are labelled **Not stated** rather than guessed.
- Prices are separate dated snapshots, not a live checkout-price feed.
- No discount codes are stored in the Museum.
- Repository document changes are not Worker-code changes; this audit did not require a Worker redeployment.


## Batch 1 reconciliation — 30 December 2026

Nineteen new Markdown dossiers were added in this batch. They cover eight retail programme providers and ten institutional trading/investment firms, plus one historical retail-firm record. The 20th name reviewed, Prop365, is treated as a former brand name of OneFunded and is not duplicated as a separate active provider.

### New records
- Retail: Foraxis, FundedHive, TradersYard, Strix Options, The Concept Trading, Next Level Funded, MFA Traders and Phoenix Trader Funding.
- Institutional: Keyrock, Old Mission Capital, Jerpoint Capital, GSR, Gravity Team, Great Point Capital, Kershner Trading Group, Group One Trading and Aspect Capital.
- Historical: Nyenburgh Holding B.V. (bankruptcy confirmed by the Dutch AFM) and The Trading Capital (historical third-party-only record; current operation not verified).

### Alias and status decisions
- Prop365 is a former name of OneFunded; do not create a duplicate active dossier.
- Nyenburgh Holding B.V. is marked bankrupt, not an active trader opportunity.
- The Trading Capital record is explicitly historical and third-party sourced because no functioning official site or current official rulebook was verified. Do not confuse it with unrelated entities using “Trading Capital” in their names.
- Institutional firms are not retail challenge providers; no retail fees, drawdown rules or payout splits are inferred for them.

### Coverage count after this batch
The repository contained 295 indexed records immediately before this batch: 273 firm/programme/status/institutional profiles, 22 price snapshots and one audit guide. After adding 19 dossiers, the index contains **314 unique Markdown records**: 291 firm/programme/status/institutional profiles, 22 price snapshots and one audit guide. The repository directory contains 315 Markdown files including README.md. The 19 new dossier records and the updated audit were synchronized to D1; their stored SHA values were checked against the current GitHub blob SHA values. The global D1 table also contains duplicate legacy paths, so no overall D1 coverage total is claimed.

### Remaining master-list work
This batch does not establish that the original 300-name list is complete. The original-list source still needs full alias-aware reconciliation, and the 105 names that were not recoverable in the earlier history remain unresolved until the original list is recovered. Do not claim the museum is complete based only on this batch.


## Yo Pips addition — 30 December 2026

Added `Yo-Pips.md` as a new retail simulated FX/CFD prop-programme dossier. The record covers all five standard routes (Core, Edge, Summit, PassFirst and Instant), the published fee matrix, drawdown and trading rules, payouts, add-ons and refunds. It explicitly records the conflict between the general rules page (no standard best-day cap) and the FAQ (40% Best-Day Consistency on funded RTX5 stages); this is flagged for written clarification rather than silently resolved. The dossier and README index are being synchronized to D1 and checked against their GitHub blob SHA values.


## Plutus Trade Base / PTB addition — 30 December 2026

Added `Plutus-Trade-Base.md` for Plutus Trade Base. “PTB”, “PlutusTradeBase”, “PTB Funding” and the user's “Plutustraderbases” spelling are treated as aliases of the same provider, not separate firms. The dossier covers Lightning, Freedom, Adventure, Two-Step and Instant programmes; corporate disclosures; fees; payout mechanics; trading restrictions; KYC and country eligibility. The README index and D1 mirror are being updated against the current GitHub file hashes.


## Additional firm batch — 30 December 2026

Three new retail simulated-trading programme dossiers were added and indexed:

- **VFunded:** four routes (Sprint, Classic, Ascend and Edge Instant), with published fee and risk matrices. Country-specific eligibility and some detailed trading/payout conditions remain subject to the official policy documents.
- **PropHelix:** Odyssey is a multi-stage $10K-to-$1M progression with a 6% target per stage, 4% daily loss and 8% static overall loss. Other advertised paths (Instant, Steady and Vortex) remain separate and are not assigned Odyssey rules.
- **Verodus:** 1-Step, 2-Step Lite, 2-Step Pro and Instant are listed separately. The captured official page exposed a full 1-Step summary and qualified-performance conditions, but not the complete model-by-model numerical matrix; missing values remain marked Not stated.

### Updated repository coverage

The previous index contained 316 non-README Markdown records: 293 firm/programme/status/institutional profiles, 22 price snapshots and one audit guide. Adding these three dossiers brings the index to **319 unique non-README records**: **296 profiles**, 22 price snapshots and one audit guide. The directory therefore contains **320 Markdown files including README.md**, assuming the existing inventory remains unchanged. This count is a GitHub directory/index count, not a count of distinct active retail firms.


## Alias-resolution additions — 30 December 2026

Three dossiers were added/refreshed: Next Level Funded, Next Stage Funded and VeloPerps. They are distinct providers.

| Canonical firm | Accepted alias/search phrase | Collision handling |
|---|---|---|
| Next Level Funded | NLF; NextLvl Funded | Do not map to Next Stage Funded. |
| Next Stage Funded | NSF; NextStageFunded | Do not map to Next Level Funded. |
| VeloPerps | Velo | Exact brand alias. |
| VeloPerps | VP | Ambiguous acronym; resolve only when the user's query also signals crypto perpetuals or the VeloPerps context. |

The README now contains this alias map and each dossier states its own aliases. This establishes canonical metadata for lookup. It does not by itself prove that the Telegram bot's runtime search normalizes abbreviations: that depends on whether the bot's retrieval/indexer reads the alias section or has an explicit alias dictionary. The bot should index aliases as searchable terms and return the canonical dossier while retaining the user's query as the matched alias.


## Additional futures firms added — 30 December 2026

The following distinct dossiers were added after reviewing the firms' own current websites and legal/programme pages:

| Canonical record | Scope and important qualification |
|---|---|
| [MILTRADERS](Miltraders.md) | Futures Zero, Pro and Instant; Algo product identified but full public rule matrix not captured. Zero/Pro/Instant have materially different funded rules. |
| [Lvlup Futures](Lvlup-Futures.md) | Futures Lvlup and Starter structures kept separate. Official pages conflict on evaluation expiry (no fixed expiry versus 30 days); written confirmation required. |
| [Certa Futures](Certa-Futures.md) | Distinguishes customizable Evaluation-to-Live pathway from the separate simulated Certified Funded agreement. Do not merge their payout/drawdown rules. |

These records are not endorsements. All three require a country-eligibility and payout-rail check for Ugandan residents before purchase. Current checkout/agreement terms take precedence over dated promotional prices and website summaries.


## Additional firms and programme dossiers — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [FundYourEdge](FundYourEdge.md) | New futures-focused firm record. Prime and Clear packages differ in daily loss, consistency and payout rules; all accounts are simulated. |
| [SpiceProp](SpiceProp.md) | New multi-asset simulated programme record. Six distinct products documented; do not merge instant and evaluation tracks. Company states it is not a regulated financial institution. |
| [FundedNext Futures](FundedNext-Futures.md) | Separate futures product-line dossier under the existing FundedNext brand; do not merge its rules with FundedNext CFD accounts. |

All three records require the trader to verify country eligibility and payment/payout availability before purchase. Dated prices are snapshots, not permanent offers.


## Additional firms and product-line dossiers — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [Mubite](Mubite.md) | Crypto-focused simulated programme provider. Separates One-Step Pro, One-Step Lite, Two-Step Pro and Instant Funding; Instant Lite drawdown explanation contains an internal inconsistency that is flagged in the dossier. |
| [Pipster](Pipster.md) | New simulated FX/CFD firm record. Four programme models; cumulative lifetime payout capacity and funded-stage rule consequences are captured from official pages. |
| [Hola Prime — Futures](Hola-Prime-Futures.md) | Separate futures product-line dossier under Hola Prime; kept distinct from the existing Forex dossier. Covers 1-Step Prime and Direct Account examples. |

The new records are based on official firm materials. Pricing is a dated snapshot; country eligibility and Ugandan payout availability remain items to verify before purchase. The three new Markdown records bring the repository to 330 unique non-README records. This does not certify runtime Telegram alias matching.


## Additional crypto prop firm — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [WenCrypto](WenCrypto.md) | New crypto-only simulated firm record. Single Pass, Double Pass and Buy Now, Pay Later are separated. The 28-day inactivity rule qualifies its general no-fixed-deadline statement; EAs are prohibited. Payout methods and Uganda availability remain unverified. |

The displayed fee examples are dated snapshots and should be rechecked against the selected account at checkout.


## Prelaunch futures provider — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [Opal Futures — Prelaunch](Opal-Futures-Prelaunch.md) | Prelaunch/waitlist record only. The official website says it is not yet open and labels its rules as planned. Do not present it as an active purchasable firm or treat planned prices/rules as final. |

This is a status record, not a claim that Opal Futures has launched. The terms state that Instant Funded accounts are not offered at launch.


## Additional FX and crypto prop firm — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [TradeXProp](TradeXProp.md) | New firm record. Forex X-1/X-2, Crypto X-1/X-2 and Instant Funded X are separated. The Forex X-2 minimum-day field differs between the main comparison and Help Desk article; crypto X-2 phase-target order should be confirmed at checkout. Funded-account capital is described as notional. |

The firm makes promotional payout claims; these are identified as company claims rather than independently verified statistics. Country eligibility and payment access should be checked before purchase.


## Additional firms verified — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [FirewoodFunded](FirewoodFunded.md) | New simulated retail programme provider. Instant, One-Step and Two-Step are separated. The homepage Instant example shows a 4% daily drawdown and trailing maximum drawdown, but these figures must not be transferred to evaluation products. The rules explainer makes several limits challenge-specific; verify the exact selector matrix and Uganda eligibility/payout rails. |
| [DojoTraders](DojoTraders.md) | New multi-market simulated programme provider. Six distinct routes across CFD, futures, crypto and US equities. Prop Account, LLC provides assessments and receives fees; the One-Step Futures product is subscription-based, unlike the stated one-time evaluation model. Numeric risk limits and Uganda payment/withdrawal access require checkout/agreement verification. |

These additions are official-source dossiers, not endorsements or proof of payout reliability. Current checkout and account agreements take precedence over general marketing summaries.


## Additional firms verified — 30 December 2026

| Record | Classification and cautions |
|---|---|
| [Investabl](Investabl.md) | New simulated FX/CFD programme provider. Five routes are separated. Its live rulebook distinguishes static evaluation drawdown from Instant Flow trailing drawdown, includes 20-second minimum holding and news-profit exclusions, and describes on-chain rewards. Operator says it is not regulated by a financial authority. Uganda is not on the currently listed restricted-region list, but sanctions screening and payment access still require confirmation. |
| [F8 Funds](F8-Funds.md) | New simulated evaluation provider. Four programme models have materially different targets, daily/max loss, splits and first payout cycles. Static public programme page does not expose the full model-specific funded trading rules; missing values remain Not stated. Uganda eligibility and payout rails are not stated. |

These are new dossiers based on the firms' own published pages. They are not endorsements or independent payout-verification findings.
