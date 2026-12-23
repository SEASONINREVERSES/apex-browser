# Upstream Provenance — `SEASONINREVERSES/paragon-browser`

- **Fork Name:** Paragon Browser / Ape X Browser (`SEASONINREVERSES/paragon-browser`)
- **Target OS:** Paragon OS (`SEASONINREVERSES/paragon-os`, AMD64 / Win64 PE32+)
- **Fork Date:** 2026-12-22
- **Upstream Frontend Repository:** `https://repo.palemoon.org/MoonchildProductions/Pale-Moon.git`
- **Upstream Frontend Base Commit:** `26ca83e5b80b353241fb566951fd38b836299208`
- **Upstream Platform Repository:** `https://repo.palemoon.org/MoonchildProductions/UXP.git`
- **Upstream Platform Base Commit:** `789efe17ec2200b26c3034355a7a475e359bca15`
- **Platform Submodule Fork:** `https://github.com/SEASONINREVERSES/paragon-uxp.git` (`branch = paragon-main`)
- **Application ID (`MOZ_APP_ID`):** `{a9e705b2-4c1f-4e8a-9b3d-2f6e1c8a5d04}`
- **License:** Mozilla Public License 2.0 (MPL-2.0) — full verbatim SPDX text in `COPYING.MPL-2.0` (and `platform/COPYING.MPL-2.0`).
- **Trademark & Infrastructure Separation:**
  - All Moonchild Productions / Pale Moon branding and trademarks are excluded; active branding lives in `palemoon/branding/paragon`.
  - All Moonchild Productions network endpoints (updates, blocklists, add-on discovery, sync, feedback, support, and search referrals) are disabled or cleared.
  - Binary releases must always correspond to publicly pushed, tagged, buildable commits in both `SEASONINREVERSES/paragon-browser` and `SEASONINREVERSES/paragon-uxp`.
