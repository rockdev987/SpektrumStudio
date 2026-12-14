# Voice Alerts — what Dean's files actually say (Dec 14, 2026)

Decoded from the <Voice> sections of his 73 voice-capable .SPM files
(DX6 G3 + DX9; DX6e files have no Voice section at all).

## How a voice event works in the file
Each `[userEvent]` has a `conditionID` (the switch/input it listens to) and up
to 5 phrase codes — one per switch position, spoken in order. Codes are IDs
into Spektrum's built-in voice phrase list (e.g. %FD9A). A code of %0000 means
no phrase for that position.

## The trigger map (proven from Dean's own files)
A voice event's conditionID matches the condition/source ID of the thing it
announces, verifiable inside the same file:
- **89 = Throttle Cut** — the <ThroCut> block carries conditionID=89.
  Template event: phrases %FD9A / %FD9B (the two cut states).
- **87 = Dual Rates switch** — the <DR_Expo> blocks carry conditionID=87.
  Template event: phrases %0062 / %0064 (the two rate states).
- **Channel switches** — an event whose conditionID equals a channel's
  sourceID announces that channel's switch. Proven example, T 33:
  GER (gear) servo sourceID=84, and its extra voice event is conditionID=84
  with exactly 2 phrases (%FDB3 / %FDB4) — the gear up/down announcement on
  Dean's only retract model.

## Dean's fleet pattern
- 70 of 73 voice models carry the same two template events (Throttle Cut +
  Dual Rates) and nothing else. Master volume 80 in most (50 in 9, 90 in 8);
  all other volumes 50. No custom voice sequences anywhere.
- 11 planes add ONE extra 3-position announcement event (T 34, Cherokee,
  Chipmunk, ElecCub, P51, AstroHog, GeeBee, Twister, QQ Extra 300, and
  T 34 Flaps which adds two) — the switch driving their Gear/Aux channel.
  Most share the phrase set %FE6F / %FE42 / %FE77.
- Phrase *words* are not in the file — only IDs into the radio's built-in
  list. Matching IDs to the exact spoken words needs Spektrum's phrase table
  (or Dean's ears: he knows what his radio says).

## In the viewer (v0.1.1+)
The Voice Alerts card shows all 9 volume levels as bars and every active
event with its decoded announcement target and phrase codes per position.
