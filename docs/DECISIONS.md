# SpektrumStudio — Agreed process & decisions (Dec 14, 2026, voice call with Dean)

## Process (safety first)
1. Read-only viewer first — prove the parser understands every file.
2. Round-trip proof before any editing: parse + write back must reproduce a
   file that imports cleanly; originals in samples/ are NEVER modified.
3. Editor later, one feature at a time; edited files go to a spare slot as a
   copy first, bench-tested on the ground (surfaces, rates, motor direction,
   gyro direction) before flight — Dean always ground-tests anyway.
4. SD card is the only transfer path (radios have no internet). Import can
   OVERWRITE or DUPLICATE models on the radio — the app must make the target
   slot/model explicit before writing anything.

## Platform
- **Standalone app on Dean's Windows shop computer** (where he works on the
  planes; SD card plug-and-play at the bench). Not a public website.
- A club-facing view-only version may come later; not v1.
- All three radios run the same Gen 3 AirWare 2.11 — deliberate on Dean's
  part to keep things safe and consistent; one parser serves all three.

## Product shape
- NOT one giant template. Dean's proven base template + smart dropdowns:
  Radio -> Model type -> Wing -> Tail -> Hardware profile
  (Plain receiver / FMS Reflex V3 / Spektrum SAFE-AS3X) -> Retract gear? ->
  Flaps? Each choice populates what goes with it and hides the rest, with
  channel-conflict warnings (e.g. Ch 5 wanted by both gear and gyro mode).
- **Mixes are included as an option** even though Dean barely uses them yet —
  he wants to learn. Include RECOMMENDATIONS (baseline settings) with them.
  Baseline #1: Aileron>Rudder from his ElecCub, set up by his friend Brad
  (see RECOMMENDATIONS.md).
- Voice settings get full attention ("all that madness" — Dean): voice
  events/volumes shown for DX6 G3 + DX9, cleanly hidden for DX6e.

## Workflow the app supports
Export models from radio to SD -> open in app on the big screen -> view/edit
or build new from template+dropdowns -> write ONE file back to SD -> import
on radio -> ground test -> fly.

## Update — open source (Dec 14, 2026)
- Build in GitHub in the open: repo rockdev987/SpektrumStudio is public;
  open source so other clubs can use it and contribute views/files.
- NX and iX club members are FUTURE scope, not now. File formats (NX manual):
  DX = .SPM (read/write on DX; NX and iX can read .SPM), NX exports .NSPM
  (readable by NX + iX, NOT by DX), iX exports .iSPM (iX only, plus iX12
  reads/writes .SPM). So NX/iX support later means adding .NSPM/.iSPM
  parsers — the DX .SPM parser stays the core.
- Dean's personal sample .SPM files are NOT published: each file's
  Originator field encodes his radios' serial identity. Test fixtures for
  the public repo must be sanitized first.
- Distribution: **GitHub Releases** — versioned downloads (zip of the app)
  so anyone can install it on their own Windows PC. First release once the
  viewer is published to the repo and packaged (target v0.1.0, read-only).
- **Original-file backup (Dean, Dec 14, 2026):** the app always saves the
  untouched original file as a backup in the working directory. In the
  viewer this is the "Save backup of original" button (byte-identical copy,
  named "<model> (original backup).SPM"). In the future editor this becomes
  a hard rule: a backup of the original is written BEFORE any edit is saved,
  every time, no exceptions.
- **Layout & display rules (Dean, Dec 14, 2026):** Voice Alerts card goes
  LAST. Channel list is pared to the radio (DX6/DX6e = 6 channels, DX9 = 9);
  the file's extra Aux/X-Plus (XP) slots are storage for bigger radios and
  are hidden. Rates & Expo display per surface as the D/R switch's High/Low
  positions — never as raw storage arrays. Unused timers (mode "Disabled" =
  the radio's second timer slot, not set up) are hidden.
- **Backup location (Dean, Dec 14, 2026):** backups go back to the SAME
  source the file was pulled from — the SD card. Implemented via an
  SD-card folder mode (Chrome/Edge File System Access API): open the card's
  folder, models load from it, and "Save backup of original" writes
  "<model> (original backup).SPM" into that same folder. File-picker and
  drag-drop loads fall back to a download, since the browser can't know
  their source folder.
