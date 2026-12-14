// SpektrumStudio .SPM parser — v1 (read-only)
// Works in the browser (window.SPMParser) and in Node (module.exports).
// Parses the unified AirWare 2.11 .SPM format used by Dean's DX6 G3, DX6e and DX9.
(function (global) {
  "use strict";

  function section(text, tag) {
    var m = text.match(new RegExp("<" + tag + ">([\\s\\S]*?)</" + tag + ">"));
    return m ? m[1] : null;
  }
  function sections(text, tag) {
    var out = [], re = new RegExp("<" + tag + ">([\\s\\S]*?)</" + tag + ">", "g"), m;
    while ((m = re.exec(text)) !== null) out.push(m[1]);
    return out;
  }
  function field(block, name) {
    if (!block) return null;
    var m = block.match(new RegExp("(?:^|[\\r\\n])\\s*" + name + '="([^"]*)"'));
    if (m) return m[1];
    m = block.match(new RegExp("(?:^|[\\r\\n])\\s*" + name + "=\\s*([^\\r\\n]+)"));
    return m ? m[1].trim() : null;
  }
  function numList(block, name) {
    var v = field(block, name + ":");
    if (v === null) {
      var m = block && block.match(new RegExp(name + ":\\s*([-\\d ]+)"));
      v = m ? m[1] : null;
    }
    if (v === null) return null;
    return v.trim().split(/\s+/).map(Number);
  }

  function parseSPM(text) {
    var model = {};
    var head = section(text, "Spektrum") || "";
    model.generator = field(head, "Generator");
    model.airware = (field(head, "VCode") || "").trim();
    model.name = field(head, "Name");
    model.type = field(head, "Type");
    model.bCode = field(head, "bCode");
    model.modelNum = field(head, "; modelNum") || field(head, "modelNum");
    model.xplus = field(head, "enabXPLUS");

    var acro = section(text, "Acro");
    if (acro) { model.wing = field(acro, "Wing"); model.tail = field(acro, "Tail"); }

    model.servos = sections(text, "Servo").map(function (b) {
      return {
        name: field(b, "name"),
        direction: field(b, "direction"),
        subTrim: Number(field(b, "subTrim") || 0),
        travelLow: Number(field(b, "travelLow") || -100),
        travelHigh: Number(field(b, "travelHigh") || 100),
        sourceID: field(b, "sourceID")
      };
    });

    var dr = section(text, "DR_Expo");
    if (dr) {
      model.drExpo = {
        drHigh: numList(dr, "drHigh"), drLow: numList(dr, "drLow"),
        expoHigh: numList(dr, "expoHigh"), expoLow: numList(dr, "expoLow")
      };
    }

    var flap = section(text, "FlapSystem");
    if (flap) {
      model.flapSystem = {
        flapTarget: numList(flap, "flapTarget"),
        elevatorTarget: numList(flap, "elevatorTarget"),
        speed: field(flap, "speed")
      };
    }

    model.mixes = {};
    ["AR-Mix", "EF-Mix"].forEach(function (tag) {
      var b = section(text, tag);
      if (!b) return;
      var curve = b.match(/\[Curvedata\]([\s\S]*?)\[\/Curvedata\]/);
      model.mixes[tag] = {
        name: field(b, "mixName"),
        activePositions: field(b, "activePositions"),
        active: field(b, "activePositions") !== "%0000",
        outChan: field(b, "outChan"),
        curveY: curve ? numList(curve[1], "Y") : null,
        curvePoints: curve ? field(curve[1], "points") : null
      };
    });

    var tc = section(text, "ThroCut");
    if (tc) model.throttleCut = { active: field(tc, "activePositions") !== "%0000", percent: field(tc, "percent") };

    model.timers = sections(text, "Timer").map(function (b) {
      return { mode: field(b, "Mode"), minutes: Number(field(b, "Minutes") || 0), seconds: Number(field(b, "Seconds") || 0), name: field(b, "Name") };
    }).filter(function (t) { return t.mode; });

    var voice = section(text, "Voice");
    model.hasVoice = voice !== null;
    if (voice) {
      model.voice = {
        masterVolume: field(voice, "masterVolume"),
        sysVolume: field(voice, "sysVolume"),
        warnVolume: field(voice, "warnVolume"),
        timerVolume: field(voice, "timerVolume")
      };
    }

    var diff = section(text, "Differential");
    if (diff) model.differential = numList(diff, "rate");

    model.sectionTags = Array.from(new Set(
      (text.match(/<([A-Za-z][A-Za-z0-9_-]*)>/g) || []).map(function (s) { return s.slice(1, -1); })
    )).sort();
    return model;
  }

  var api = { parseSPM: parseSPM };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.SPMParser = api;
})(typeof window !== "undefined" ? window : globalThis);
