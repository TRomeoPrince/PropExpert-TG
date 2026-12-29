# Master List Audit — coverage, aliases and unresolved verification

- **Repository:** `TRomeoPrince/PropExpert-TG`
- **Checked:** 29 December 2026
- **Purpose:** prevent duplicate dossiers and distinguish retail challenge firms from institutional trading businesses.

## Repository coverage at this audit

The Museum index currently links **252 unique Markdown records**:
- **229 firm, programme, status and institutional profiles**
- **22 dated price snapshots**
- **1 master-list audit guide**

The directory contains 253 Markdown files: the README plus 252 indexed files. Those 252 README targets comprise 229 firm, programme, status and institutional profiles, 22 dated price snapshots and this one audit guide. The Cloudflare D1 `museum` table contains 252 unique records (all Markdown files except the README), with no duplicate paths. The D1 SHA values were compared against the GitHub repository tree; all 252 stored records match the current GitHub blob SHA.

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
