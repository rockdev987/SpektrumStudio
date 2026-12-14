# SpektrumStudio — Radio Specs for Dean's Radios
Compiled Dec 14, 2026 from Spektrum's official Transmitter Comparison Chart
(spektrumrc.com, ©2016 Horizon Hobby) and the DX6 / DX6e / DX9 manuals.
Per-letter switch positions marked * are the standard DX Gen2 layout —
confirm against Dean's actual .SPM exports when they arrive.

## At a glance

|  | DX6 G3 (Dean's) | DX6e | DX9 |
|---|---|---|---|
| Channels | 6 | 6 | 9 |
| Model memory | 250 | 250 | 250 |
| Model types | Acro, Heli, Sail, Multi | Acro, Heli, Sail, Multi | Acro, Heli, Sail, Multi |
| Voice alerts | **Yes** — programmable | **No** — tone only, Audio: No | **Yes** — programmable, 300+ word lexicon, 5 languages |
| Tone alerts | Yes | Yes | Yes |
| Vibration alerts | No | No | **Yes** |
| SD card (.SPM import/export) | Yes | Yes | Yes |
| Wireless trainer | Yes | Yes | Yes |
| X-Plus support | No | No | **Yes** |
| Sequencers | 0 | 0 | 2 |
| Programmable mixes | 5 (all 5 curve-able) | 4 (all 4 curve-able) | 10 (8 curve-able) |
| Flight modes — Air / Sail / Heli / Multi | 3 / 5 / 4 / 5 | 3 / 5 / 4 / 5 | 5 / 10 / 5 / 5 |
| Sliders | 0 | 0 | 2 (side) |
| Rotary knob | 0 | 0 | 1 (top right) |
| Aux digital trimmers | 0 | 0 | 2 |
| Frame rate | 11/22 ms | 22 ms only | 11/22 ms |

## Switches — totals (official comparison chart)

|  | DX6 G3 | DX6e | DX9 |
|---|---|---|---|
| 2-position toggles | 4 | 4 | 2 |
| 3-position toggles | 3 | 3 | 6 |
| Momentary / push button | 1 (Switch I, bind/panic) | 1 (Switch I, bind/panic) | 1 (Switch I, bind/panic) |
| Toggle switches total | 7 (A–D, F–H — no E) | 7 (A–D, F–H — no E) | 8 (A–H) |

## Switches — by letter *

### DX6 / DX6e (7 toggles, no Switch E)
- A — 2-position (0/1) — commonly Gear
- B — 3-position (0/1/2) — commonly Flight Mode / SAFE / Rates
- C — 3-position (0/1/2)
- D — 3-position (0/1/2) — commonly Flaps
- F — 2-position (0/1)
- G — 2-position (0/1)
- H — 2-position (0/1) — commonly Throttle Cut (pos 0 normal, pos 1 cut)
- I — momentary push button (bind / panic)

### DX9 (8 toggles A–H + I)
- B — 3-position (0/1/2) — confirmed in Horizon setup sheets (SAFE/flight modes)
- H — 2-position (0/1) — confirmed in Horizon setup sheets (Throttle Cut)
- Remaining letters (A, C, D, E, F, G): 5 of the 6 are 3-position and 1 is
  2-position per the official totals (6× 3-pos, 2× 2-pos overall) —
  exact letter-by-letter split TO CONFIRM from Dean's DX9 .SPM export
  (the SPM file records each switch's position count in use).

## What this means for SpektrumStudio
- The editor must NOT offer voice-alert fields for DX6e models — the radio
  can't speak them. Voice fields apply to DX6 and DX9 only.
- Switch dropdowns must be limited per radio: e.g. a DX6/DX6e model can never
  assign Switch E, and a 2-position switch must never get a Pos 2 value.
- A DX9 .SPM can use channels 7–9 (Aux2–Aux4 / X-Plus) that a DX6/DX6e file
  can't — cross-radio conversion needs a channel/switch remap check.
- All three share AirWare .SPM import/export via SD card, so one parser
  core with per-radio capability tables (this file) is the right design.

## Open questions for Dean
1. DX6 generation confirmed Dec 14, 2026: Dean's is a G3.
2. DX9 per-letter switch positions — confirm from his .SPM export.
