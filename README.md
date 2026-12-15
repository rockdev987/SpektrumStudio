# SpektrumStudio

**Program your Spektrum RC radio on a big screen — no more scroll-wheel hunting.**

Spektrum radios (DX6, DX6e, DX9 and family) store each model as a text `.SPM`
file on an SD card. SpektrumStudio opens those files on your computer so you
can see *everything at once* — servos, rates, expo, flaps, mixes, timers,
throttle cut and voice alerts — and, in time, edit them and build new models
from smart templates instead of endless dropdown menus on the radio.

## Status: v0.1.4 — read-only viewer (styled UI, full Voice Alerts card)

v0.1.2 fix: the viewer is a SINGLE self-contained index.html (parser inlined).

v0.1.3: channels pared to the radio (DX6/DX6e show 6, DX9 shows 9 — the file's
extra Aux/X-Plus slots are for bigger radios); Rates & Expo shown per surface
(Aileron/Elevator/Rudder) as High/Low D/R switch positions; unused (Disabled)
timers hidden; Voice Alerts card moved last; and an SD-card folder mode
(Chrome/Edge): open the card's folder once and backups are written back onto
the same card, beside the originals.

v0.1.4: first decoded phrase words in the Voice Alerts card — Gear Up / Gear
Down and the flap triple now show as words, anchored by the T 33's confirmed
gear setup against the official Sound List v1.09 (see docs/VOICE_ALERTS.md).

- Open one or more `.SPM` files (drag & drop) and view a model on one screen.
- Verified against 81 real model files from a DX6 G3, a DX6e and a DX9 —
  all running AirWare 2.11, all parse cleanly.
- The viewer **never writes to your files**. Editing comes later, and only
  after round-trip testing proves an edited file imports back into a radio
  exactly as intended.

## Safety first

These files fly real aircraft. The project's rules:

1. Read-only before read-write. Round-trip proof before any editing ships.
2. Your original files are never modified — the app works on copies, and it
   saves a byte-identical backup of the original in your working directory
   (the viewer has a one-click backup button; the future editor will back up
   before every save, no exceptions).
3. Test every changed model on the ground (surface directions, rates, motor
   direction, gyro/SAFE behaviour) before flight. Always.

## What we learned (docs/)

- `docs/RADIO_SPECS.md` — DX6 G3 / DX6e / DX9 compared: channels, voice,
  switch counts and positions per switch.
- `docs/OPTIONS_INVENTORY.md` — what a real 46-plane fleet actually uses
  (retracts, flaps, mixes, hardware profiles), plus future options from the
  manuals (Heli, Sailplane, Multirotor, V-tails, camber…).
- `docs/DECISIONS.md` — the agreed process and product decisions.
- `docs/RECOMMENDATIONS.md` — baseline settings worth suggesting to pilots.
- `docs/VOICE_ALERTS.md` — how voice events decode: trigger map proven from real files (89 = Throttle Cut, 87 = Dual Rates, channel-source events like the T 33's gear announcement).

Key findings so far:

- The `.SPM` format is **unified** across DX6/DX6e/DX9 — a model copied
  between radios differs only in 5 header lines. One parser serves all three.
- The DX6e has **no voice** — its files simply have no `<Voice>` section.
- Receiver/gyro type (plain, FMS Reflex V3, Spektrum SAFE/AS3X) is **not**
  stored in the `.SPM`; profiles in SpektrumStudio will set the transmitter
  side: mode channel/switch, names, voice callouts, conflict warnings.

## Roadmap

- v0.1 Read-only viewer (this release)
- v0.2 Round-trip writer proof (parse → write → byte-compare)
- v0.3 First safe edits (rates & expo), spare-slot test workflow
- v0.4 New-model builder: base template + smart dropdowns
  (radio → wing → tail → hardware profile → gear/flaps), mixes with
  recommended baselines
- Later: NX (.NSPM) and iX (.iSPM) file support

## Run it

Download the latest release from **Releases**, unzip, open `index.html` in
your browser. Everything runs locally on your computer — no account, no
upload, your model files never leave your machine. Or just open
`index.html` from this repo.

## Contributing

Other clubs and flyers are welcome — sample files (with radio serial
identity removed), parser fixes and radio knowledge all help. If you share
a `.SPM`, please export it from a spare/template slot and check it does not
carry personal data first.

## License

MIT — see `LICENSE`.

*Not affiliated with Horizon Hobby or Spektrum. Spektrum, DX6, DX6e, DX9,
AS3X and SAFE are trademarks of Horizon Hobby, LLC.*
