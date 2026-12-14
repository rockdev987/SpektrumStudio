# SpektrumStudio — Options Inventory
Compiled Dec 14, 2026 from Dean's 81 real .SPM files (35 DX6 G3 + 8 DX6e + 38 DX9,
~46 unique planes; DX9 copies of DX6 models counted once where noted)
plus the Spektrum DX9 manual / Spektrum product specs, FMS Reflex V3 manual,
and Spektrum's stabilized-receiver (AS3X/SAFE) guides.

## A. What Dean's fleet actually uses today (from the files)

- Model type: **Acro only, all 81 files. Tail: Normal only, all 81.**
- Wing types in use: Standard (most), Elevon (Delta, Lighting, Delta Mini),
  Dual Aileron (Sbach x2 families, Viper 50), 1 Aileron + 1 Flap
  (Cessna 182, T 33, T 34 Flaps), Flaperon (Swift).
- Retractable gear: **YES — T 33 only.** Its GER channel is reversed vs
  default; it is the only model where the gear channel servo setup is touched.
- Flap System active (non-zero flap travel): Swift (flaperon, with elevator
  compensation), Cessna 182 (with elevator comp), T 33, T 34 Flaps.
- Dual-aileron channels LAL/RAL customized on 9 model files.
- Servo tweaks (reverse / sub-trim / travel) are mostly on ELE, then AIL,
  then RUD — very few models touch anything else.
- Throttle Cut: **active on all 81 files.**
- Timers: all Count Down — 8 min (most), 5, 6, 3 min; only exception is the
  DX6e "Sim" model, which has no timer.
- Dual rates / expo: a clear house pattern — low rate ~70% on one surface,
  expo 30/30 is the most common; variants 50–75% low rate, expo 15/35 in a few.
- Mixes: almost unused. Only ElecCub runs an Aileron>Rudder mix.
  Elevator>Flap mix: never active. Aileron differential: **zero on every
  file**, even the dual-aileron ones.
- Flight-mode names: default "FLIGHT MODE 1–10" everywhere — not renamed.
- Channel 5 (GER) and Aux channel *source assignments vary* between models
  (several different switch sources) — this is where gyro/SAFE mode switches
  live on the transmitter side. Exact switch-ID decoding is still to do.
- Voice: present on DX6 G3 + DX9 files, absent on DX6e (by hardware).

## B. Hardware profiles — the smart dropdown Dean asked for

Key fact: **the receiver/gyro type is NOT stored in the .SPM file.**
AS3X/SAFE gains and modes live in the receiver (set by Forward Programming);
Reflex gains live in the Reflex box (set by its Bluetooth app / PC software).
So a hardware profile in SpektrumStudio sets the *transmitter side* only:
which channel + switch carries the flight-mode signal, flight-mode names,
voice callouts, and which channels are therefore unavailable for gear/flaps.

1. **Plain receiver (no gyro)** — no mode channel needed; Ch 5 free for gear.
2. **FMS Reflex V3** (separate gyro box, Dean has these) — 3 modes:
   Stabilized / Optimized / Off, on a 2- or 3-position switch
   (2-pos = Stabilized/Optimized only). Mode channel is normally Ch 5,
   or Ch 7 when the plane also has gear/flaps (FMS manual). SBUS/PPM/PWM
   auto-detected. Choosing this profile should: assign the mode channel to a
   3-pos switch, name the modes, add the voice callouts (DX6/DX9), and warn
   if Ch 5 is already claimed by retracts.
3. **Spektrum SAFE / AS3X receiver** (AR630/AR631/AR637T/AR8360T etc.) —
   flight-mode channel is chosen in Forward Programming on the receiver;
   transmitter side assigns that channel (often Ch 5 or Aux) to a 3-position
   switch, typical pattern FM1 = SAFE self-level, FM2 = AS3X only,
   FM3 = gyro off. Profile should reserve that channel and warn about the
   classic squeeze: **6 channels + retracts + flaps + SAFE mode channel
   does not fit** — that's a DX9 (or fewer features) plane.

## C. Future options from the manuals (not in Dean's fleet yet)

- Model types: **Heli, Sailplane, Multirotor** (all radios support them;
  Dean has none yet).
- Airplane wing types (10 total, DX9 manual): add 1 Ail 2 Flap,
  2 Ail 1 Flap, 2 Ail 2 Flap, Elevon B, 4 Aileron.
- Airplane tail types (6): V-Tail A, V-Tail B, Dual Elevator, Dual Rudder,
  Dual Rudder/Elevator.
- Sailplane: 5 wing / 3 tail types, Camber Preset + Camber System,
  up to 10 flight modes.
- Helicopter: 7 swashplate types, gyro + governor, 7-point pitch/tail curves.
- Up to **10 programmable mixes** per model (Dean uses at most 1) —
  plus preset mixes Elevator>Flap, Aileron>Rudder, Rudder>Aileron/Elevon.
- Flap delay, aileron/flaperon/elevon/V-tail differential (all available,
  currently unused).
- Telemetry: his files already carry telemetry module blocks (incl. a
  Gyroscope module entry) — telemetry alarms/reports are a future panel.

## Design conclusion
Don't build one giant template. Build:
1. **Dean's base template** (his proven pattern: throttle cut on, timer,
   70% low rate, expo 30, voice on DX6/DX9), then
2. **Dropdowns that populate**: Radio -> Model type -> Wing -> Tail ->
   Hardware profile (Plain / Reflex V3 / SAFE-AS3X) -> Gear? Flaps?
   Each choice shows/hides and pre-fills only the sections that apply,
   and warns on channel conflicts (e.g. Ch 5 wanted by both gear and gyro).
