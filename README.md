# AGX Six-Player No-Limit Hold'em Agent (Apex U)

This repository contains our standalone JavaScript agent (`Apex U`) and verification artefacts for six-player no-limit Texas Hold'em under standard reset-stack match rules (240 hands across six 40-hand seat rotations, 10,000-chip starting stacks per hand, blinds 50/100, and strict offline execution within 4 MiB and 20 s cumulative CPU per match).

## Repository Contents
- `poker.js` — Complete standalone `Apex U` agent implementing `act(observation)` with zero external runtime dependencies. It combines position-aware preflop pricing, Monte Carlo and exact river postflop equity evaluation, offline action-value critics, and a distinctive-leader odds-ratio override trained on historical multi-table play.
- `results/finishes.csv` — Aggregated finish-rank counts across two time windows covering 319 live six-player games prior to the competition match-start cutoff (82 first-place finishes, 63 sixth-place finishes, 3.36 mean finish), rather than a match-by-match log.
- `results/paired.csv` — Summary outputs from coupled six-rotation paired simulations comparing `Apex U` against baseline `Apex A` across two out-of-sample evaluation windows under raw and context-recalibrated opponent models.
- `verify.mjs` — Lightweight integrity and summary checker (not a match simulator).

## Quick Verification
With Node.js installed, run:

`node verify.mjs`

This script checks the `poker.js` SHA digest and JavaScript syntax, and cross-checks the summary table statistics in `results/finishes.csv` and `results/paired.csv`.
