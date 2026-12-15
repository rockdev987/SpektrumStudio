# Switch Mapping Checklist — decode the switch input IDs

**Goal:** Spektrum .SPM files store switch assignments as numbers
(conditionID / sourceID), never letters. To make SpektrumStudio label
switches properly ("Switch H — Throttle Cut"), we assign every switch on
each radio to a different function in ONE test model, export it, and read
the numbers back out of the file. One model per radio = the whole table.

**Status:** ⏳ Waiting — to do with Dean after the Niagara trip (Dec 15–18, 2026).

**Safety:** work only on a copy (MAPTEST). Never edit a real model for this.

---

## Prep (once)

- [ ] SD card for each radio, with room for one more export
- [ ] Radios charged; do this at the bench, no model needs to be bound or powered

## DX6 G3

- [ ] Model Select → copy **Template** → name the copy **MAPTEST**
- [ ] Open MAPTEST and make these assignments (one switch per function):

  | Switch | Assign to | Menu path |
  |---|---|---|
  | A | Gear channel input | System Setup → Channel Assign → Channel Input Assign |
  | B | Aux1 channel input | System Setup → Channel Assign → Channel Input Assign |
  | C | Throttle Cut | Function List → Throttle Cut → Switch |
  | D | Dual Rates | Function List → D/R and Expo → Switch |
  | F | Flap System | Function List → Flap System → Switch |
  | G | A mix (e.g. AIL→RUD) | Function List → Mixing → Switch |
  | H | Flight Mode | System Setup → F-Mode Setup → FM Switch |
  | I | Trainer | leave as-is (usually already the trainer button) |

- [ ] If a menu refuses a switch (some want 3-position), swap it with any
      free function and write the swap here: ______________________
- [ ] Model Export → SD card (export MAPTEST)
- [ ] Send the MAPTEST .SPM to WiZ

## DX9

- [ ] Model Select → copy **Template** → name the copy **MAPTEST**
- [ ] Same assignments as the DX6, plus:
  - [ ] **E → Aux2 channel input** (System Setup → Channel Assign)
- [ ] Note any swaps here: ______________________
- [ ] Model Export → SD card (export MAPTEST)
- [ ] Send the MAPTEST .SPM to WiZ

## DX6e (optional)

- [ ] Same as DX6 — one MAPTEST export confirms the DX6e shares the
      DX6's numbering (expected, since the format is unified)

## WiZ's part (after the files arrive)

- [ ] Read every block's conditionID / sourceID from both MAPTEST files
- [ ] Build the input-ID → switch-letter table for DX6 / DX6e / DX9
- [ ] Cross-check against the existing fleet (e.g. Trainer = 92 in all 81
      files should land on Switch I; T 33 gear source 84 gets its letter)
- [ ] Update the viewer: voice events, throttle cut, D/R, gear/flap/aux
      all labeled by switch letter; publish as a new release
- [ ] Fill in the results table below and keep it as the reference

## Results (fill in after decoding)

| Input ID | DX6 / DX6e | DX9 | Positions |
|---|---|---|---|
| 82 | ? | ? | ? |
| 83 | ? | ? | 3 (from voice phrase counts) |
| 84 | ? | ? | 2 (T 33 gear) |
| 85 | ? | ? | 3 (from voice phrase counts) |
| 87 | ? (Dual Rates function) | ? | ? |
| 89 | ? (Throttle Cut function) | ? | ? |
| 92 | ? (Trainer — likely Switch I) | ? | momentary? |
| + whatever MAPTEST reveals | | | |
