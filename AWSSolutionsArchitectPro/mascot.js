// ============================================================================
// mascot.js: the study buddy. A customizable critter (cat, puppy, raccoon,
// squirrel, bat or sea otter) that lives in a corner of every page (drag it
// anywhere), chats via Bedrock (backend/mascot/index.py), explains wrong
// answers, recommends what to study next and keeps notes about the learner.
// "Send to bed" walks it to a species-specific sleeping spot where it curls
// up; clicking it there wakes it up again.
//
// - Profile (name + species), position and sleep state live in localStorage.
//   When signed in through the Sync chip, profile/memory/chat live on the server.
// - Chat needs a signed-in account (same Cognito token as sync.js).
// - study-core.js fires `certprep:answer` with the question after every quiz
//   answer; a wrong one makes the mascot offer an explanation.
//
// NOTE: identical copies live in the root folder and in each certification
// folder (Firefox forbids file:// pages from loading ../mascot.js).
// ============================================================================
(function () {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;
  if (window.top !== window) return; // not inside the hidden stats frame
  var CFG = {
    region: 'us-east-1',
    clientId: '',
    api: ''
  };
  var DEMO = !CFG.clientId || !CFG.api; // demo: no backend, so the chat is a placeholder
  var K_PROFILE = 'cpMascot', K_SLEEP = 'cpMascotAsleep', K_LAST = 'cpMascotLastAnswer',
      K_AUTH = 'cpSyncAuth', K_SEEN = 'cpMascotSeen', K_POS = 'cpMascotPos';
  var ls;
  try { ls = window.localStorage; ls.getItem(K_PROFILE); } catch (e) { return; }
  function jget(k, d) { try { var v = ls.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function jset(k, v) { ls.setItem(k, JSON.stringify(v)); }

  // ---------- species art ----------
  // Every critter has two drawings in a 120x124 box: `awake` (standing, facing
  // you, feet on y=114) and `sleep` (curled up in its sleeping spot). Shared
  // part classes drive the animations: .eye/.lid (blink, closed), .mouth/.yawn,
  // .tail, .ear, .foot.l/.foot.r, .wing, .zz. Sleeping spots have a `back`
  // layer (behind the critter) and a `front` layer (in front), and `at` says
  // where the sleeping pose sits inside the spot.
  var INK = '#2b2320';
  function defs(p, b1, b2, y1, y2) {
    return '<defs><radialGradient id="' + p + 'b" cx="38%" cy="32%" r="78%"><stop offset="0" stop-color="' + b1 + '"/><stop offset="1" stop-color="' + b2 + '"/></radialGradient>' +
      '<radialGradient id="' + p + 'y" cx="50%" cy="38%" r="72%"><stop offset="0" stop-color="' + y1 + '"/><stop offset="1" stop-color="' + y2 + '"/></radialGradient></defs>';
  }
  function eye(x, y, r, col, sclera) {
    return '<g class="eye">' + (sclera ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 1.6) + '" fill="' + sclera + '"/>' : '') +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>' +
      '<circle cx="' + (x + r * 0.32) + '" cy="' + (y - r * 0.36) + '" r="' + (r * 0.36) + '" fill="#fff"/>' +
      '<circle cx="' + (x - r * 0.34) + '" cy="' + (y + r * 0.3) + '" r="' + (r * 0.16) + '" fill="#fff" opacity=".85"/></g>';
  }
  function lid(x, y, r, up) {
    var d = up ? -r * 0.9 : r * 0.9;
    return '<path class="lid" d="M' + (x - r) + ' ' + y + 'q' + r + ' ' + d + ' ' + (2 * r) + ' 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  }
  function eyes(x1, x2, y, r, col, sclera) { return eye(x1, y, r, col, sclera) + eye(x2, y, r, col, sclera) + lid(x1, y, r) + lid(x2, y, r); }
  function sleepEyes(x1, x2, y, r, up) { return lid(x1, y, r, up) + lid(x2, y, r, up); }
  function mouthW(x, y, w) {
    return '<path class="mouth" d="M' + x + ' ' + y + 'q-' + (w * 0.5) + ' ' + (w * 0.55) + '-' + w + ' ' + (w * 0.1) + ' M' + x + ' ' + y + 'q' + (w * 0.5) + ' ' + (w * 0.55) + ' ' + w + ' ' + (w * 0.1) + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  }
  function yawn(x, y) {
    return '<g class="yawn"><ellipse cx="' + x + '" cy="' + (y + 3) + '" rx="4.6" ry="5.6" fill="#6e2a36"/><ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="2.6" ry="2" fill="#e8899a"/></g>';
  }
  function blush(x1, x2, y) {
    return '<ellipse class="blush" cx="' + x1 + '" cy="' + y + '" rx="5.5" ry="3.2" fill="#f08a8a" opacity=".42"/><ellipse class="blush" cx="' + x2 + '" cy="' + y + '" rx="5.5" ry="3.2" fill="#f08a8a" opacity=".42"/>';
  }
  function feet(col, toe) {
    return '<g class="foot l"><ellipse cx="46" cy="113" rx="11" ry="6" fill="' + col + '"/><path d="M41 112v4 M46 111v5 M51 112v4" stroke="' + toe + '" stroke-width="1.6" stroke-linecap="round"/></g>' +
           '<g class="foot r"><ellipse cx="74" cy="113" rx="11" ry="6" fill="' + col + '"/><path d="M69 112v4 M74 111v5 M79 112v4" stroke="' + toe + '" stroke-width="1.6" stroke-linecap="round"/></g>';
  }
  function whiskers(cx, y, len, color) {
    var l = cx - 12, r = cx + 12;
    return '<path d="M' + l + ' ' + (y - 2) + 'q-' + (len * 0.5) + '-3-' + len + '-2 M' + l + ' ' + (y + 3) + 'q-' + (len * 0.5) + ' 2-' + len + ' 4 ' +
      'M' + r + ' ' + (y - 2) + 'q' + (len * 0.5) + '-3 ' + len + '-2 M' + r + ' ' + (y + 3) + 'q' + (len * 0.5) + ' 2 ' + len + ' 4" stroke="' + (color || INK) + '" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>';
  }
  var SPECIES = {
    // ----- cat -----
    cat: { label: 'Cat', bedName: 'cat tree',
      awake: function () { return defs('cat', '#f6bf78', '#dd8f45', '#fff4e2', '#f1d8b2') + [
        '<g class="tail" style="transform-origin:86px 100px"><path d="M86 100q28-6 22-36q-3-12-13-12" stroke="#dd8f45" stroke-width="10" fill="none" stroke-linecap="round"/>',
        '<path d="M103 88l8 2 M107 74l8-2 M104 62l7-4" stroke="#c2742f" stroke-width="3.5" stroke-linecap="round"/></g>',
        feet('#f0b56e', '#c2742f'),
        '<ellipse cx="60" cy="90" rx="32" ry="26" fill="url(#catb)"/>',
        '<ellipse cx="60" cy="98" rx="18" ry="15" fill="url(#caty)"/>',
        '<path d="M36 80q24 14 48 0" stroke="#c0392b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="88" r="4" fill="#e9b949"/><circle cx="60" cy="89" r="1.2" fill="#8a6a1c"/>',
        '<g class="ear l" style="transform-origin:38px 40px"><path d="M30 48 20 14 52 32Z" fill="url(#catb)"/><path d="M33 44 27 23 46 35Z" fill="#f4b3a3"/><path d="M22 18l-3-5 M26 16l-1-6" stroke="#dd8f45" stroke-width="2" stroke-linecap="round"/></g>',
        '<g class="ear r" style="transform-origin:82px 40px"><path d="M90 48 100 14 68 32Z" fill="url(#catb)"/><path d="M87 44 93 23 74 35Z" fill="#f4b3a3"/><path d="M98 18l3-5 M94 16l1-6" stroke="#dd8f45" stroke-width="2" stroke-linecap="round"/></g>',
        '<circle cx="60" cy="56" r="31" fill="url(#catb)"/>',
        '<path d="M46 30q4 8 1 17 M60 25v17 M74 30q-4 8-1 17" stroke="#c2742f" stroke-width="4" fill="none" stroke-linecap="round"/>',
        '<ellipse cx="60" cy="67" rx="17" ry="12" fill="url(#caty)"/>',
        eyes(47, 73, 53, 6, INK),
        '<path d="M56.5 62h7l-3.5 4.6z" fill="#e8899a"/>',
        mouthW(60, 66.5, 8), yawn(60, 66),
        whiskers(60, 64, 16),
        blush(42, 78, 62),
        '<g class="paw l"><ellipse cx="47" cy="109" rx="10" ry="6" fill="#f6bf78"/><path d="M43 108v4 M47 107v5 M51 108v4" stroke="#dd8f45" stroke-width="1.5" stroke-linecap="round"/></g>',
        '<g class="paw r"><ellipse cx="73" cy="109" rx="10" ry="6" fill="#f6bf78"/><path d="M69 108v4 M73 107v5 M77 108v4" stroke="#dd8f45" stroke-width="1.5" stroke-linecap="round"/></g>'
      ].join(''); },
      sleep: function () { return defs('cat', '#f6bf78', '#dd8f45', '#fff4e2', '#f1d8b2') + [
        '<ellipse cx="64" cy="96" rx="44" ry="23" fill="url(#catb)"/>',
        '<path d="M66 76q8 6 10 18 M80 78q6 6 7 16 M52 76q-6 8-6 18" stroke="#c2742f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>',
        '<g class="tail" style="transform-origin:104px 104px"><path d="M104 104q6 12-8 14H40q-14 0-14-8" stroke="#dd8f45" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M84 118v-6 M66 118v-6 M48 118v-6" stroke="#c2742f" stroke-width="3.5" stroke-linecap="round"/></g>',
        '<g class="ear l" style="transform-origin:26px 76px"><path d="M20 82 14 58 38 70Z" fill="url(#catb)"/><path d="M22 78 18 64 34 71Z" fill="#f4b3a3"/></g>',
        '<g class="ear r" style="transform-origin:52px 72px"><path d="M56 78 60 54 36 68Z" fill="url(#catb)"/><path d="M53 74 55 60 42 69Z" fill="#f4b3a3"/></g>',
        '<circle cx="38" cy="90" r="23" fill="url(#catb)"/>',
        '<path d="M28 72q3 6 1 12 M38 69v13 M48 72q-3 6-1 12" stroke="#c2742f" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
        '<ellipse cx="38" cy="98" rx="13" ry="9" fill="url(#caty)"/>',
        sleepEyes(29, 47, 89, 4.5),
        '<path d="M35.5 95h5l-2.5 3.2z" fill="#e8899a"/>',
        mouthW(38, 98.3, 6),
        whiskers(38, 96, 12),
        blush(26, 50, 95),
        '<ellipse cx="58" cy="106" rx="9" ry="5.5" fill="#f6bf78"/><path d="M54 105v4 M58 104v5 M62 105v4" stroke="#dd8f45" stroke-width="1.4" stroke-linecap="round"/>'
      ].join(''); },
      scene: { back: '<rect x="56" y="62" width="14" height="60" rx="4" fill="#b08968"/><path d="M58 70q6 10 0 20 M66 86q-6 10 0 20" stroke="#9a7455" stroke-width="2" fill="none" opacity=".6"/>' +
                     '<ellipse cx="63" cy="120" rx="36" ry="8" fill="#8f6b4a"/><path d="M20 56h86a7 7 0 0 1 0 14H20a7 7 0 0 1 0-14z" fill="#c9a27e"/><path d="M28 61h70" stroke="#e3c7a6" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
               front: '', at: { x: 0, y: 62, scale: 0.84 } } },
    // ----- puppy -----
    puppy: { label: 'Puppy', bedName: 'dog bed',
      awake: function () { return defs('pup', '#eab978', '#c9904e', '#fcf1de', '#eed8b8') + [
        '<g class="tail" style="transform-origin:88px 96px"><path d="M88 96q18 2 22-18" stroke="#c9904e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M106 84q3-4 4-8" stroke="#eab978" stroke-width="4" stroke-linecap="round"/></g>',
        feet('#e2ad6a', '#a8692e'),
        '<ellipse cx="60" cy="90" rx="33" ry="26" fill="url(#pupb)"/>',
        '<ellipse cx="60" cy="98" rx="19" ry="15" fill="url(#pupy)"/>',
        '<g class="ear l" style="transform-origin:34px 40px"><path d="M36 36q-20-2-20 32q0 16 13 13q7-14 11-33z" fill="#a8692e"/><path d="M30 44q-6 8-6 24" stroke="#c9904e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>',
        '<g class="ear r" style="transform-origin:86px 40px"><path d="M84 36q20-2 20 32q0 16-13 13q-7-14-11-33z" fill="#a8692e"/><path d="M90 44q6 8 6 24" stroke="#c9904e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>',
        '<circle cx="60" cy="56" r="31" fill="url(#pupb)"/>',
        '<ellipse cx="46" cy="42" rx="6" ry="4" fill="#fcf1de" opacity=".9"/><ellipse cx="74" cy="42" rx="6" ry="4" fill="#fcf1de" opacity=".9"/>',
        '<ellipse cx="60" cy="68" rx="18" ry="13" fill="url(#pupy)"/>',
        eyes(47, 73, 52, 6.5, INK),
        '<ellipse cx="60" cy="63" rx="6.5" ry="5" fill="#2b2320"/><ellipse cx="58" cy="61.5" rx="2" ry="1.3" fill="#fff" opacity=".8"/>',
        mouthW(60, 68, 9), '<path class="tongue" d="M61 71q2 8 7 7" stroke="#e8899a" stroke-width="5" fill="none" stroke-linecap="round"/>', yawn(60, 68),
        '<path d="M34 80q26 14 52 0" stroke="#c0392b" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="60" cy="89" r="4.5" fill="#e9b949"/><circle cx="60" cy="89" r="1.5" fill="#8a6a1c"/>',
        blush(41, 79, 61),
        '<g class="paw l"><ellipse cx="46" cy="109" rx="10" ry="6" fill="#eab978"/><path d="M42 108v4 M46 107v5 M50 108v4" stroke="#c9904e" stroke-width="1.5" stroke-linecap="round"/></g>',
        '<g class="paw r"><ellipse cx="74" cy="109" rx="10" ry="6" fill="#eab978"/><path d="M70 108v4 M74 107v5 M78 108v4" stroke="#c9904e" stroke-width="1.5" stroke-linecap="round"/></g>'
      ].join(''); },
      sleep: function () { return defs('pup', '#eab978', '#c9904e', '#fcf1de', '#eed8b8') + [
        '<g class="tail" style="transform-origin:100px 100px"><path d="M100 100q14-2 12-16" stroke="#c9904e" stroke-width="8" fill="none" stroke-linecap="round"/></g>',
        '<ellipse cx="66" cy="98" rx="42" ry="20" fill="url(#pupb)"/>',
        '<ellipse cx="70" cy="104" rx="28" ry="11" fill="url(#pupy)"/>',
        '<ellipse cx="58" cy="110" rx="9" ry="5.5" fill="#eab978"/><ellipse cx="74" cy="112" rx="9" ry="5.5" fill="#eab978"/>',
        '<path d="M54 109v4 M58 108v5 M70 111v4 M74 110v5" stroke="#c9904e" stroke-width="1.4" stroke-linecap="round"/>',
        '<circle cx="36" cy="90" r="23" fill="url(#pupb)"/>',
        '<ellipse cx="26" cy="78" rx="5" ry="3.5" fill="#fcf1de" opacity=".9"/><ellipse cx="44" cy="76" rx="5" ry="3.5" fill="#fcf1de" opacity=".9"/>',
        '<g class="ear l" style="transform-origin:48px 74px"><path d="M50 72q18-4 20 22q0 10-8 9q-4-10-12-31z" fill="#a8692e"/></g>',
        '<g class="ear r" style="transform-origin:24px 76px"><path d="M22 72q-16 2-14 26q2 8 10 6q2-14 4-32z" fill="#a8692e"/></g>',
        '<ellipse cx="34" cy="98" rx="14" ry="10" fill="url(#pupy)"/>',
        sleepEyes(26, 44, 88, 4.5),
        '<ellipse cx="33" cy="95" rx="5" ry="3.8" fill="#2b2320"/><ellipse cx="31.5" cy="94" rx="1.5" ry="1" fill="#fff" opacity=".8"/>',
        mouthW(33, 99, 6),
        '<path d="M18 104q18 8 34-2" stroke="#c0392b" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
        blush(22, 46, 94)
      ].join(''); },
      scene: { back: '<ellipse cx="60" cy="100" rx="54" ry="20" fill="#8f6b4a"/><ellipse cx="60" cy="94" rx="54" ry="20" fill="#b28a68"/><ellipse cx="60" cy="96" rx="42" ry="13" fill="#e9dccb"/>' +
                     '<path d="M30 96q10-4 20 0 M66 98q10-4 22 0" stroke="#d8c7b0" stroke-width="2" fill="none" opacity=".8"/>',
               front: '<path d="M6 98q0 26 54 26t54-26q0 16-54 18T6 98z" fill="#b28a68"/><path d="M12 102q10 14 48 14t48-14" stroke="#8f6b4a" stroke-width="2" fill="none" opacity=".5"/>' +
                      '<path d="M22 116q4-6 10-4 M86 116q-4-6-10-4" stroke="#c9a888" stroke-width="2" fill="none" opacity=".7"/>',
               at: { x: 0, y: -2, scale: 0.9 } } },
    // ----- raccoon -----
    raccoon: { label: 'Raccoon', bedName: 'dumpster',
      awake: function () { return defs('rac', '#a6a6af', '#787882', '#e4e4ea', '#c6c6ce') + [
        '<g class="tail" style="transform-origin:88px 98px"><path d="M88 98q28-4 24-36" stroke="#8c8c94" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M88 98q28-4 24-36" stroke="#3a3a44" stroke-width="12" fill="none" stroke-linecap="butt" stroke-dasharray="7 9" stroke-dashoffset="-6"/></g>',
        feet('#3a3a44', '#1d1d24'),
        '<ellipse cx="60" cy="90" rx="33" ry="26" fill="url(#racb)"/>',
        '<ellipse cx="60" cy="98" rx="18" ry="15" fill="url(#racy)"/>',
        '<g class="ear l" style="transform-origin:36px 40px"><path d="M30 48 20 18 52 32Z" fill="url(#racb)"/><path d="M33 44 27 26 45 35Z" fill="#dcdce2"/></g>',
        '<g class="ear r" style="transform-origin:84px 40px"><path d="M90 48 100 18 68 32Z" fill="url(#racb)"/><path d="M87 44 93 26 75 35Z" fill="#dcdce2"/></g>',
        '<circle cx="60" cy="56" r="31" fill="url(#racb)"/>',
        '<path d="M30 56q10-14 30-14t30 14q-6 16-30 16T30 56z" fill="#eeeef2"/>',
        '<path d="M31 54q10-9 24-6q-8 4-12 16q-8-2-12-10z M89 54q-10-9-24-6q8 4 12 16q8-2 12-10z" fill="#3a3a44"/>',
        '<path d="M40 40q6-4 12-2 M80 40q-6-4-12-2" stroke="#eeeef2" stroke-width="3" stroke-linecap="round"/>',
        eyes(46, 74, 55, 4.2, '#1d1d24', '#f6f6f8'),
        '<ellipse cx="60" cy="67" rx="5.5" ry="4" fill="#1d1d24"/><ellipse cx="58.5" cy="66" rx="1.6" ry="1" fill="#fff" opacity=".8"/>',
        mouthW(60, 71, 7), yawn(60, 70),
        blush(40, 80, 65),
        '<g class="paw l"><ellipse cx="52" cy="104" rx="8" ry="5.5" fill="#3a3a44"/><path d="M48 103v4 M52 102v5 M56 103v4" stroke="#1d1d24" stroke-width="1.4" stroke-linecap="round"/></g>',
        '<g class="paw r"><ellipse cx="68" cy="104" rx="8" ry="5.5" fill="#3a3a44"/><path d="M64 103v4 M68 102v5 M72 103v4" stroke="#1d1d24" stroke-width="1.4" stroke-linecap="round"/></g>'
      ].join(''); },
      sleep: function () { return defs('rac', '#a6a6af', '#787882', '#e4e4ea', '#c6c6ce') + [
        '<g class="tail" style="transform-origin:90px 86px"><path d="M90 86q16-8 10-28" stroke="#8c8c94" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M90 86q16-8 10-28" stroke="#3a3a44" stroke-width="11" fill="none" stroke-dasharray="6 8" stroke-dashoffset="-4"/></g>',
        '<ellipse cx="62" cy="96" rx="38" ry="22" fill="url(#racb)"/>',
        '<ellipse cx="44" cy="82" rx="10" ry="6" fill="#3a3a44"/><ellipse cx="64" cy="80" rx="10" ry="6" fill="#3a3a44"/>',
        '<path d="M40 81v4 M44 80v5 M48 81v4 M60 79v4 M64 78v5 M68 79v4" stroke="#1d1d24" stroke-width="1.4" stroke-linecap="round"/>',
        '<g class="ear l" style="transform-origin:34px 60px"><path d="M30 66 24 44 48 56Z" fill="url(#racb)"/><path d="M32 62 29 50 43 57Z" fill="#dcdce2"/></g>',
        '<g class="ear r" style="transform-origin:70px 58px"><path d="M74 64 82 42 58 54Z" fill="url(#racb)"/><path d="M72 60 76 48 62 55Z" fill="#dcdce2"/></g>',
        '<circle cx="54" cy="74" r="23" fill="url(#racb)"/>',
        '<path d="M32 74q8-10 22-10t22 10q-5 12-22 12T32 74z" fill="#eeeef2"/>',
        '<path d="M33 72q8-7 18-5q-6 3-9 12q-6-2-9-7z M75 72q-8-7-18-5q6 3 9 12q6-2 9-7z" fill="#3a3a44"/>',
        sleepEyes(44, 64, 73, 3.8),
        '<ellipse cx="54" cy="82" rx="4.5" ry="3.2" fill="#1d1d24"/>',
        mouthW(54, 85, 5),
        blush(40, 68, 80)
      ].join(''); },
      scene: { back: '<rect x="12" y="52" width="96" height="62" rx="5" fill="#3f7a4a"/><path d="M8 50h104l-8-12H16z" fill="#4f8f5c"/>' +
                     '<path d="M8 50h104l-6-12H14z" fill="#4f8f5c" transform="rotate(-30 8 50)"/><path d="M6 50l2-2" stroke="#2f5e3a" stroke-width="3" stroke-linecap="round"/>' +
                     '<path d="M24 60h72" stroke="#2f5e3a" stroke-width="2" opacity=".5"/>',
               front: '<rect x="12" y="78" width="96" height="36" rx="5" fill="#3f7a4a"/><path d="M22 90h76 M22 100h76" stroke="#2f5e3a" stroke-width="3" stroke-linecap="round"/>' +
                      '<path d="M30 84l8 10" stroke="#5aa06a" stroke-width="2" stroke-linecap="round" opacity=".7"/><rect x="18" y="110" width="16" height="10" rx="3" fill="#2a2a30"/><rect x="86" y="110" width="16" height="10" rx="3" fill="#2a2a30"/>',
               at: { x: 0, y: 12, scale: 0.9 } } },
    // ----- squirrel -----
    squirrel: { label: 'Squirrel', bedName: 'tree hollow',
      awake: function () { return defs('sq', '#cf7a3e', '#a2552a', '#f8e6cc', '#e9ceab') + [
        '<g class="tail" style="transform-origin:84px 98px"><path d="M84 98q36-6 26-50q-6-22-26-16" stroke="#cf7a3e" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M86 96q32-6 22-48" stroke="#e8a06a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/></g>',
        feet('#c06a30', '#8a4620'),
        '<ellipse cx="58" cy="92" rx="29" ry="24" fill="url(#sqb)"/>',
        '<ellipse cx="58" cy="99" rx="16" ry="13" fill="url(#sqy)"/>',
        '<g class="ear l" style="transform-origin:38px 34px"><path d="M34 44q-5-20 6-25q7 4 9 20z" fill="url(#sqb)"/><path d="M37 41q-2-13 4-16q3 3 4 14z" fill="#f4b3a3"/><path d="M38 20l-1-6 M42 20v-6" stroke="#cf7a3e" stroke-width="2" stroke-linecap="round"/></g>',
        '<g class="ear r" style="transform-origin:78px 34px"><path d="M82 44q5-20-6-25q-7 4-9 20z" fill="url(#sqb)"/><path d="M79 41q2-13-4-16q-3 3-4 14z" fill="#f4b3a3"/><path d="M78 20l1-6 M74 20v-6" stroke="#cf7a3e" stroke-width="2" stroke-linecap="round"/></g>',
        '<circle cx="58" cy="57" r="30" fill="url(#sqb)"/>',
        '<ellipse cx="58" cy="69" rx="16" ry="12" fill="url(#sqy)"/>',
        eyes(45, 71, 54, 6, INK),
        '<ellipse cx="58" cy="64" rx="4" ry="3" fill="#2b2320"/>',
        mouthW(58, 68, 7), '<rect class="teeth" x="54" y="70" width="4" height="7" rx="1.2" fill="#fff"/><rect class="teeth" x="58.4" y="70" width="4" height="7" rx="1.2" fill="#fff"/>', yawn(58, 68),
        whiskers(58, 66, 10),
        blush(39, 77, 64),
        '<ellipse cx="58" cy="100" rx="8" ry="10" fill="#b07a3e"/><path d="M48 96q10-8 20 0q-2-6-10-7t-10 7z" fill="#6b4a2a"/><path d="M58 88v-5" stroke="#6b4a2a" stroke-width="2" stroke-linecap="round"/>',
        '<g class="paw l"><ellipse cx="49" cy="100" rx="7" ry="5" fill="#cf7a3e"/></g><g class="paw r"><ellipse cx="67" cy="100" rx="7" ry="5" fill="#cf7a3e"/></g>'
      ].join(''); },
      sleep: function () { return defs('sq', '#cf7a3e', '#a2552a', '#f8e6cc', '#e9ceab') + [
        '<ellipse cx="62" cy="98" rx="36" ry="20" fill="url(#sqb)"/>',
        '<g class="ear l" style="transform-origin:30px 72px"><path d="M28 80q-5-16 4-20q6 4 8 16z" fill="url(#sqb)"/><path d="M30 77q-2-10 3-13q3 3 3 11z" fill="#f4b3a3"/></g>',
        '<g class="ear r" style="transform-origin:58px 68px"><path d="M60 76q6-16-3-20q-6 4-8 16z" fill="url(#sqb)"/><path d="M58 73q3-10-2-13q-3 3-4 11z" fill="#f4b3a3"/></g>',
        '<circle cx="44" cy="88" r="22" fill="url(#sqb)"/>',
        '<ellipse cx="42" cy="96" rx="12" ry="9" fill="url(#sqy)"/>',
        sleepEyes(35, 53, 87, 4.2),
        '<ellipse cx="42" cy="93" rx="3.2" ry="2.4" fill="#2b2320"/>',
        mouthW(42, 96, 5), '<rect x="39" y="97.5" width="3" height="4.5" rx="1" fill="#fff"/><rect x="42.4" y="97.5" width="3" height="4.5" rx="1" fill="#fff"/>',
        blush(30, 54, 94),
        '<ellipse cx="60" cy="108" rx="7" ry="4.5" fill="#cf7a3e"/>',
        '<g class="tail" style="transform-origin:96px 104px"><path d="M96 104q8-30-20-38q-24-6-44 10" stroke="#cf7a3e" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M94 102q6-26-18-33q-20-4-38 10" stroke="#e8a06a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/></g>'
      ].join(''); },
      scene: { back: '<rect x="14" y="0" width="92" height="124" rx="10" fill="#8a5a3c"/><path d="M26 6v112 M94 10v108 M40 20q6 30 0 60 M80 30q-6 20 0 50" stroke="#6f4630" stroke-width="3" fill="none" opacity=".6"/>' +
                     '<ellipse cx="60" cy="74" rx="34" ry="32" fill="#2e1b11"/><ellipse cx="60" cy="74" rx="30" ry="28" fill="#3b2418"/>',
               front: '<path d="M26 74q0 40 34 40t34-40q0 50-34 50T26 74z" fill="#8a5a3c"/><path d="M30 84q4 12 12 20" stroke="#6f4630" stroke-width="2" fill="none" opacity=".6"/>',
               at: { x: 0, y: 8, scale: 0.84 } } },
    // ----- bat -----
    bat: { label: 'Bat', bedName: 'tree branch',
      awake: function () { return defs('bat', '#76649e', '#4a3c66', '#ab9bca', '#8a7aa8') + [
        '<g class="wing l" style="transform-origin:36px 74px"><path d="M36 72q-30-8-35 30q9-12 17-5q6-10 14-6q5-8 8-13z" fill="url(#batb)"/><path d="M36 72q-16 6-30 26 M36 72q-8 12-12 25" stroke="#3a2d52" stroke-width="1.5" fill="none" opacity=".6"/></g>',
        '<g class="wing r" style="transform-origin:84px 74px"><path d="M84 72q30-8 35 30q-9-12-17-5q-6-10-14-6q-5-8-8-13z" fill="url(#batb)"/><path d="M84 72q16 6 30 26 M84 72q8 12 12 25" stroke="#3a2d52" stroke-width="1.5" fill="none" opacity=".6"/></g>',
        '<g class="foot l"><path d="M50 110l-3 6 M50 110l0 7 M50 110l3 6" stroke="#3a2d52" stroke-width="2.5" stroke-linecap="round"/></g><g class="foot r"><path d="M70 110l-3 6 M70 110l0 7 M70 110l3 6" stroke="#3a2d52" stroke-width="2.5" stroke-linecap="round"/></g>',
        '<ellipse cx="60" cy="92" rx="25" ry="22" fill="url(#batb)"/>',
        '<ellipse cx="60" cy="98" rx="14" ry="12" fill="url(#baty)"/>',
        '<g class="ear l" style="transform-origin:38px 40px"><path d="M34 48 22 6 54 32Z" fill="url(#batb)"/><path d="M36 43 29 18 48 34Z" fill="#e8a0b0"/></g>',
        '<g class="ear r" style="transform-origin:82px 40px"><path d="M86 48 98 6 66 32Z" fill="url(#batb)"/><path d="M84 43 91 18 72 34Z" fill="#e8a0b0"/></g>',
        '<circle cx="60" cy="58" r="29" fill="url(#batb)"/>',
        '<path d="M48 32l4-6 4 6 4-6 4 6 4-6 4 6" stroke="#4a3c66" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>',
        eyes(48, 72, 56, 7, INK),
        '<ellipse cx="60" cy="66" rx="4" ry="3" fill="#e8a0b0"/>',
        mouthW(60, 70, 8), '<path class="teeth" d="M54 72l2 5 2-5 M62 72l2 5 2-5" fill="#fff"/>', yawn(60, 70),
        blush(43, 77, 66)
      ].join(''); },
      sleep: function () { return defs('bat', '#76649e', '#4a3c66', '#ab9bca', '#8a7aa8') + [
        '<path d="M52 18l-4 6 M52 18l1 7 M52 18l5 5 M68 18l4 6 M68 18l-1 7 M68 18l-5 5" stroke="#3a2d52" stroke-width="2.6" stroke-linecap="round"/>',
        '<path d="M50 20q-2 14 10 20q12-6 10-20z" fill="#4a3c66"/>',
        '<ellipse cx="60" cy="66" rx="23" ry="34" fill="url(#batb)"/>',
        '<g class="wing l" style="transform-origin:40px 44px"><path d="M40 40q-8 30 2 52q10 10 20 6V40z" fill="#4a3c66"/><path d="M44 48q-4 22 4 42 M52 44q-2 24 4 50" stroke="#3a2d52" stroke-width="1.5" fill="none" opacity=".7"/></g>',
        '<g class="wing r" style="transform-origin:80px 44px"><path d="M80 40q8 30-2 52q-10 10-20 6V40z" fill="#4a3c66"/><path d="M76 48q4 22-4 42 M68 44q2 24-4 50" stroke="#3a2d52" stroke-width="1.5" fill="none" opacity=".7"/></g>',
        '<g class="ear l" style="transform-origin:40px 108px"><path d="M36 100 26 122 54 110Z" fill="url(#batb)"/><path d="M38 104 32 117 48 110Z" fill="#e8a0b0"/></g>',
        '<g class="ear r" style="transform-origin:80px 108px"><path d="M84 100 94 122 66 110Z" fill="url(#batb)"/><path d="M82 104 88 117 72 110Z" fill="#e8a0b0"/></g>',
        '<circle cx="60" cy="96" r="24" fill="url(#batb)"/>',
        sleepEyes(50, 70, 98, 5, true),
        '<ellipse cx="60" cy="88" rx="3.6" ry="2.6" fill="#e8a0b0"/>',
        '<path d="M60 84q-4-4-8-1 M60 84q4-4 8-1" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>',
        blush(46, 74, 92)
      ].join(''); },
      scene: { back: '<path d="M0 10q30-8 60 0t60 0v14q-30 8-60 0T0 24z" fill="#6f4630"/><path d="M6 14q20 2 40 0" stroke="#8a5a3c" stroke-width="2" opacity=".6"/>' +
                     '<path d="M30 20q10 14 6 30 M86 18q-8 12-2 26" stroke="#6f4630" stroke-width="5" stroke-linecap="round" fill="none"/>' +
                     '<path d="M12 28q-8 6-2 16 M106 26q8 6 2 14" stroke="#3f7a4a" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="12" cy="46" r="8" fill="#4f8f5c"/><circle cx="108" cy="42" r="8" fill="#4f8f5c"/><circle cx="34" cy="52" r="6" fill="#4f8f5c"/>',
               front: '', at: { x: 0, y: 2, scale: 0.86 } } },
    // ----- sea otter -----
    otter: { label: 'Sea otter', bedName: 'kelp bed',
      awake: function () { return defs('ot', '#8e6644', '#5e4028', '#ecd0ad', '#cfae86') + [
        '<g class="tail" style="transform-origin:86px 102px"><path d="M86 102q22 2 28-16" stroke="#5e4028" stroke-width="11" fill="none" stroke-linecap="round"/></g>',
        '<ellipse cx="46" cy="113" rx="12" ry="6" fill="#4a3220"/><ellipse cx="74" cy="113" rx="12" ry="6" fill="#4a3220"/><path d="M40 112v4 M46 111v5 M52 112v4 M68 112v4 M74 111v5 M80 112v4" stroke="#2b1c12" stroke-width="1.6" stroke-linecap="round"/>',
        '<ellipse cx="60" cy="92" rx="31" ry="26" fill="url(#otb)"/>',
        '<ellipse cx="60" cy="99" rx="18" ry="17" fill="url(#oty)"/>',
        '<circle cx="33" cy="40" r="7" fill="#8e6644"/><circle cx="33" cy="40" r="3.5" fill="#cfae86"/><circle cx="87" cy="40" r="7" fill="#8e6644"/><circle cx="87" cy="40" r="3.5" fill="#cfae86"/>',
        '<circle cx="60" cy="56" r="30" fill="url(#otb)"/>',
        '<path d="M32 60q8-20 28-20t28 20q-4 20-28 22T32 60z" fill="url(#oty)"/>',
        eyes(47, 73, 55, 5.5, INK),
        '<ellipse cx="60" cy="64" rx="7" ry="5" fill="#2b2320"/><ellipse cx="58" cy="62.5" rx="2" ry="1.3" fill="#fff" opacity=".8"/>',
        mouthW(60, 69, 8), yawn(60, 68),
        whiskers(60, 66, 14),
        blush(40, 80, 65),
        '<path d="M60 92l3 7h7l-5.5 4.5 2 7-6.5-4-6.5 4 2-7-5.5-4.5h7z" fill="#f0995a"/><circle cx="60" cy="101" r="1.5" fill="#fbd0a8"/>',
        '<g class="paw l"><ellipse cx="48" cy="100" rx="8" ry="6" fill="#4a3220"/></g><g class="paw r"><ellipse cx="72" cy="100" rx="8" ry="6" fill="#4a3220"/></g>'
      ].join(''); },
      sleep: function () { return defs('ot', '#8e6644', '#5e4028', '#ecd0ad', '#cfae86') + [
        '<path d="M106 96q10-6 8-18" stroke="#5e4028" stroke-width="10" fill="none" stroke-linecap="round"/>',
        '<ellipse cx="64" cy="94" rx="44" ry="19" fill="url(#otb)"/>',
        '<ellipse cx="68" cy="92" rx="30" ry="11" fill="url(#oty)"/>',
        '<ellipse cx="56" cy="86" rx="8" ry="5.5" fill="#4a3220"/><ellipse cx="72" cy="85" rx="8" ry="5.5" fill="#4a3220"/>',
        '<path d="M52 85v4 M56 84v5 M60 85v4 M68 84v4 M72 83v5 M76 84v4" stroke="#2b1c12" stroke-width="1.3" stroke-linecap="round"/>',
        '<path d="M36 100q20-10 40-2q10 4 24 0" stroke="#3f7a4a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>',
        '<circle cx="12" cy="76" r="6" fill="#8e6644"/><circle cx="12" cy="76" r="3" fill="#cfae86"/>',
        '<circle cx="26" cy="86" r="22" fill="url(#otb)"/>',
        '<path d="M8 88q6-16 20-16t18 16q-4 14-18 14T8 88z" fill="url(#oty)"/>',
        sleepEyes(17, 35, 84, 4.4),
        '<ellipse cx="26" cy="92" rx="5.5" ry="4" fill="#2b2320"/>',
        mouthW(26, 96, 6),
        whiskers(26, 93, 10),
        blush(14, 38, 90)
      ].join(''); },
      scene: { back: '<path d="M22 118q-8-36 4-70q8 26 2 70z M98 118q8-36-4-70q-8 26-2 70z" fill="#3f7a4a"/><path d="M18 100q4-24 14-36 M102 100q-4-24-14-36" stroke="#4f8f5c" stroke-width="4" fill="none" stroke-linecap="round"/>' +
                     '<circle cx="34" cy="60" r="4" fill="#5aa06a"/><circle cx="90" cy="54" r="4" fill="#5aa06a"/>',
               front: '<path d="M0 98q15-8 30 0t30 0 30 0 30 0v26H0z" fill="#5ea2c9" opacity=".9"/><path d="M4 102q13-6 26 0t26 0 26 0 26 0" stroke="#dff1fb" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>' +
                      '<path d="M40 104q-8 10-2 18 M84 104q8 10 2 18" stroke="#3f7a4a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>',
               at: { x: 0, y: 6, scale: 0.9 } } }
  };
  function svg(species, kind, cls) {
    return '<svg class="critter ' + kind + ' ' + (cls || '') + '" viewBox="0 0 120 124" aria-hidden="true">' + SPECIES[species][kind]() + '</svg>';
  }

  // ---------- styles ----------
  var css = [
    '#cpMascot{position:fixed;left:14px;bottom:14px;z-index:9998;font-family:Inter,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;touch-action:none}',
    '#cpMascot *{box-sizing:border-box}',
    '#cpMascot .stage{position:relative;width:120px;height:134px;pointer-events:none}',
    // sleeping spot: to the right of the critter, or to the left when there is no room
    '#cpMascot .spot{position:absolute;left:124px;bottom:0;width:120px;height:124px;opacity:0;transform:translateY(8px);transition:opacity .6s,transform .6s}',
    '#cpMascot.flipX .spot{left:-124px}',
    '#cpMascot .spot>div{position:absolute;inset:0}#cpMascot .spot .front{z-index:3;pointer-events:none}',
    '#cpMascot .spot svg{position:absolute;left:0;bottom:0;width:120px;height:124px}',
    '#cpMascot.asleep .spot,#cpMascot.walking .spot,#cpMascot.hop .spot,#cpMascot.waking .spot,#cpMascot.yawn .spot{opacity:1;transform:none}',
    '#cpMascot .walker{position:absolute;left:0;bottom:0;width:120px;height:124px;z-index:2;pointer-events:auto;cursor:grab;background:none;border:0;padding:0;margin:0;outline:none;',
    'transition:transform 1.9s cubic-bezier(.42,.02,.58,.98)}',
    '#cpMascot.dragging .walker{cursor:grabbing;transition:none}',
    '#cpMascot .walker:focus-visible .critter.awake{filter:drop-shadow(0 0 0 3px #c75b12)}',
    '#cpMascot .pose{position:absolute;inset:0;transform-origin:50% 100%;transition:transform .7s ease}',
    '#cpMascot .critter{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 6px 6px rgba(22,19,15,.18));transform-origin:50% 100%;transition:opacity .45s}',
    '#cpMascot .critter.sleep{opacity:0}#cpMascot.asleep .critter.sleep{opacity:1}#cpMascot.asleep .critter.awake{opacity:0}',
    '#cpMascot .lid,#cpMascot .yawn{display:none}',
    '#cpMascot .critter.sleep .lid{display:inline}',
    '#cpMascot.yawn .critter.awake .eye,#cpMascot.yawn .critter.awake .mouth,#cpMascot.yawn .critter.awake .tongue,#cpMascot.yawn .critter.awake .teeth{display:none}',
    '#cpMascot.yawn .critter.awake .lid,#cpMascot.yawn .critter.awake .yawn{display:inline}',
    // idle life: breathing, blinking, tail swish, ear twitch
    '#cpMascot .eye,#cpMascot .tail,#cpMascot .ear,#cpMascot .wing,#cpMascot .foot,#cpMascot .paw{transform-box:view-box}',
    '#cpMascot .eye{transform-box:fill-box;transform-origin:center}',
    '#cpMascot .walker.idle .critter.awake{animation:cpBreathe 3.4s ease-in-out infinite}',
    '#cpMascot .walker.idle .critter.awake .eye{animation:cpBlink 5.2s infinite}',
    '#cpMascot .walker.idle .critter.awake .tail{animation:cpTail 2.6s ease-in-out infinite}',
    '#cpMascot .walker.idle .critter.awake .ear.l{animation:cpEar 7s ease-in-out infinite}',
    '#cpMascot .walker.idle .critter.awake .ear.r{animation:cpEar 9s ease-in-out infinite 3s}',
    '#cpMascot .walker.idle .critter.awake .wing{animation:cpWingIdle 3.4s ease-in-out infinite}',
    '#cpMascot .walker.idle:hover .critter.awake{animation:cpHappy .7s ease-in-out}',
    '#cpMascot .walker.idle:hover .critter.awake .tail{animation:cpTail .5s ease-in-out infinite}',
    // walking
    '#cpMascot.walking .critter.awake{animation:cpWaddle .42s ease-in-out infinite}',
    '#cpMascot.walking .critter.awake .foot.l,#cpMascot.walking .critter.awake .paw.l{animation:cpStepL .42s ease-in-out infinite}',
    '#cpMascot.walking .critter.awake .foot.r,#cpMascot.walking .critter.awake .paw.r{animation:cpStepR .42s ease-in-out infinite}',
    '#cpMascot.walking .critter.awake .tail{animation:cpTail .84s ease-in-out infinite}',
    '#cpMascot.walking .critter.awake .wing{animation:cpFlap .42s ease-in-out infinite}',
    '#cpMascot.hop .pose{animation:cpHop .7s cubic-bezier(.3,.6,.4,1)}',
    '#cpMascot.yawn .critter.awake{animation:cpYawn 1.1s ease-in-out}',
    // asleep
    '#cpMascot.asleep .critter.sleep{animation:cpSleepBreathe 4s ease-in-out infinite;filter:drop-shadow(0 3px 4px rgba(22,19,15,.14))}',
    '#cpMascot.asleep .critter.sleep .ear.l{animation:cpEar 11s ease-in-out infinite 4s}',
    '#cpMascot.asleep .critter.sleep .tail{animation:cpTailTip 6s ease-in-out infinite}',
    '#cpMascot.waking .critter.sleep{animation:cpStir .8s ease-in-out}',
    '#cpMascot.stretch .critter.awake{animation:cpStretch 1.2s ease-in-out}',
    '#cpMascot.dragging .critter.awake{animation:cpCarried .9s ease-in-out infinite;filter:drop-shadow(0 16px 14px rgba(22,19,15,.22))}',
    '#cpMascot.dragging .critter.awake .foot,#cpMascot.dragging .critter.awake .paw{animation:cpDangle .9s ease-in-out infinite}',
    '#cpMascot.dragging .critter.sleep{animation:cpCarried .9s ease-in-out infinite}',
    '#cpMascot .zzz{position:absolute;left:78px;top:4px;font:700 15px Fraunces,Georgia,serif;color:#6b6457;opacity:0;pointer-events:none}',
    '#cpMascot.flipX .zzz{left:auto;right:84px}',
    '#cpMascot.asleep .zzz{animation:cpZ 2.8s ease-out infinite}#cpMascot.asleep .zzz.z2{animation-delay:1.4s;font-size:12px}',
    '#cpMascot .tag{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);z-index:4;font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:1px;text-transform:uppercase;',
    'background:#fff;color:#16130f;border:1px solid #d8d2c4;border-radius:999px;padding:4px 9px;box-shadow:0 2px 10px rgba(22,19,15,.1);transition:opacity .4s;pointer-events:none;white-space:nowrap}',
    '#cpMascot.asleep .tag,#cpMascot.walking .tag,#cpMascot.hop .tag,#cpMascot.waking .tag,#cpMascot.yawn .tag,#cpMascot.stretch .tag,#cpMascot.dragging .tag{opacity:0}',
    '#cpMascot .hint{position:absolute;left:50%;top:-18px;transform:translateX(-50%);font-size:8pt;color:#b8b0a0;white-space:nowrap;opacity:0;transition:opacity .3s;pointer-events:none}',
    '#cpMascot .walker.idle:hover~.hint{opacity:1}#cpMascot.open .hint,#cpMascot.dragging .hint{opacity:0!important}',
    // speech bubble
    '#cpMascot .bubble{position:absolute;left:112px;bottom:92px;width:220px;background:#fbfaf6;border:1px solid #d8d2c4;border-radius:12px;padding:10px 12px;',
    'box-shadow:0 8px 24px rgba(22,19,15,.16);font-size:9.5pt;line-height:1.4;color:#16130f;pointer-events:auto;display:none;animation:cpPop .3s ease-out;z-index:5}',
    '#cpMascot .bubble:after{content:"";position:absolute;left:-7px;bottom:14px;width:12px;height:12px;background:#fbfaf6;border-left:1px solid #d8d2c4;border-bottom:1px solid #d8d2c4;transform:rotate(45deg)}',
    '#cpMascot.flipX .bubble{left:auto;right:112px}',
    '#cpMascot.flipX .bubble:after{left:auto;right:-7px;border-left:0;border-bottom:0;border-right:1px solid #d8d2c4;border-top:1px solid #d8d2c4}',
    '#cpMascot .bubble.show{display:block}',
    '#cpMascot .bubble .row{display:flex;gap:6px;margin-top:8px}',
    '#cpMascot button.b{font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:1px;text-transform:uppercase;padding:8px 11px;border-radius:8px;',
    'border:1px solid #16130f;background:#16130f;color:#fff;cursor:pointer;min-height:34px}',
    '#cpMascot button.b.alt{background:#fff;color:#16130f;border-color:#d8d2c4}',
    '#cpMascot button.b.danger{background:#fff;color:#b5442a;border-color:rgba(181,68,42,.4)}',
    '#cpMascot button.b:disabled{opacity:.5;cursor:default}',
    // panel: above the critter by default, mirrored/below when near an edge
    '#cpMascot .panel{position:absolute;left:0;bottom:142px;width:340px;max-width:calc(100vw - 28px);height:480px;max-height:calc(100vh - 170px);background:#fbfaf6;',
    'border:1px solid #d8d2c4;border-radius:12px;box-shadow:0 10px 32px rgba(22,19,15,.18);display:none;flex-direction:column;overflow:hidden;pointer-events:auto;z-index:6}',
    '#cpMascot.panelRight .panel{left:auto;right:0}',
    '#cpMascot.panelBelow .panel{bottom:auto;top:142px;max-height:calc(100vh - 30px)}',
    '#cpMascot.open .panel{display:flex}',
    '#cpMascot .hd{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #e8e2d6;background:#fff}',
    '#cpMascot .hd h4{margin:0;flex:1;font:600 12pt Fraunces,Georgia,serif;color:#16130f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#cpMascot .hd small{display:block;font:400 8pt Inter,system-ui,sans-serif;color:#6b6457}',
    '#cpMascot .ic{width:30px;height:30px;border-radius:8px;border:1px solid #d8d2c4;background:#fff;cursor:pointer;font-size:14px;line-height:1;display:flex;align-items:center;justify-content:center;color:#16130f}',
    '#cpMascot .ic:hover{background:#f3eee4}',
    '#cpMascot .body{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}',
    '#cpMascot .msg{max-width:88%;padding:8px 11px;border-radius:12px;font-size:9.5pt;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}',
    '#cpMascot .msg.a{align-self:flex-start;background:#fff;border:1px solid #e8e2d6;color:#16130f;border-bottom-left-radius:4px}',
    '#cpMascot .msg.u{align-self:flex-end;background:#16130f;color:#fff;border-bottom-right-radius:4px}',
    '#cpMascot .msg.err{align-self:center;background:transparent;color:#b5442a;font-size:9pt}',
    '#cpMascot .msg.think span{display:inline-block;width:6px;height:6px;border-radius:50%;background:#b8b0a0;margin:0 1px;animation:cpDots 1.2s infinite}',
    '#cpMascot .msg.think span:nth-child(2){animation-delay:.2s}#cpMascot .msg.think span:nth-child(3){animation-delay:.4s}',
    '#cpMascot .chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}',
    '#cpMascot .chip{font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:.5px;text-transform:uppercase;padding:6px 10px;border-radius:999px;border:1px solid #d8d2c4;background:#fff;color:#16130f;cursor:pointer}',
    '#cpMascot .chip:hover{border-color:#c75b12;color:#c75b12}',
    '#cpMascot .ft{display:flex;gap:6px;padding:10px 12px;border-top:1px solid #e8e2d6;background:#fff}',
    '#cpMascot .ft textarea{flex:1;resize:none;font:inherit;font-size:16px;line-height:1.3;padding:8px 10px;border:1px solid #d8d2c4;border-radius:8px;background:#fff;height:40px;max-height:96px}',
    '#cpMascot p{margin:0 0 10px;font-size:9.5pt;line-height:1.45;color:#6b6457}',
    '#cpMascot .setup{padding:14px 12px;overflow-y:auto}',
    '#cpMascot .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 12px}',
    '#cpMascot .pick{border:2px solid #e8e2d6;border-radius:12px;background:#fff;padding:6px 4px 4px;cursor:pointer;text-align:center;font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:.5px;text-transform:uppercase;color:#16130f}',
    '#cpMascot .pick svg{position:static;width:64px;height:66px;display:block;margin:0 auto 2px;filter:none}',
    '#cpMascot .pick .lid,#cpMascot .pick .yawn{display:none}',
    '#cpMascot .pick.on{border-color:#c75b12;background:#fff7f0}',
    '#cpMascot .pick:hover svg{animation:cpHappy .7s ease-in-out}',
    '#cpMascot input.name{width:100%;font-size:16px;padding:10px;margin:0 0 10px;border:1px solid #d8d2c4;border-radius:8px;background:#fff}',
    '#cpMascot .note{display:flex;gap:8px;align-items:flex-start;font-size:9.5pt;line-height:1.4;color:#16130f;padding:8px 10px;background:#fff;border:1px solid #e8e2d6;border-radius:8px}',
    '#cpMascot .note span{flex:1}#cpMascot .note a{color:#b8b0a0;cursor:pointer;text-decoration:none;font-size:12pt;line-height:1}',
    '#cpMascot a.lnk{color:#c75b12;font-size:9pt;cursor:pointer}',
    '#cpMascot .meter{font-size:8pt;color:#b8b0a0;text-align:right;padding:0 12px 6px}',
    '@keyframes cpBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.015,1.03)}}',
    '@keyframes cpBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.06)}}',
    '@keyframes cpTail{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}}',
    '@keyframes cpTailTip{0%,80%,100%{transform:rotate(0)}88%{transform:rotate(-5deg)}94%{transform:rotate(4deg)}}',
    '@keyframes cpEar{0%,90%,100%{transform:rotate(0)}93%{transform:rotate(-9deg)}96%{transform:rotate(5deg)}}',
    '@keyframes cpWingIdle{0%,100%{transform:rotate(0)}50%{transform:rotate(4deg)}}',
    '@keyframes cpFlap{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}',
    '@keyframes cpHappy{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-12px) rotate(-4deg)}60%{transform:translateY(0) rotate(3deg)}80%{transform:translateY(-4px)}}',
    '@keyframes cpWaddle{0%,100%{transform:translateY(0) rotate(-3.5deg)}50%{transform:translateY(-5px) rotate(3.5deg)}}',
    '@keyframes cpStepL{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px) translateX(2px)}}',
    '@keyframes cpStepR{0%,100%{transform:translateY(-5px) translateX(-2px)}50%{transform:translateY(0)}}',
    '@keyframes cpHop{0%{transform:translateY(0) scale(1)}20%{transform:translateY(4px) scale(1.08,.9)}60%{transform:translateY(-30px) scale(.95,1.08)}100%{transform:translateY(0) scale(1)}}',
    '@keyframes cpYawn{0%,100%{transform:scale(1)}30%{transform:scale(1.04,.96) translateY(2px)}60%{transform:scale(.97,1.06) translateY(-4px)}}',
    '@keyframes cpSleepBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,1.045)}}',
    '@keyframes cpStir{0%,100%{transform:translateX(0) rotate(0)}30%{transform:translateX(-3px) rotate(-2deg)}60%{transform:translateX(3px) rotate(2deg) scale(1.02)}}',
    '@keyframes cpStretch{0%{transform:scale(1,.9)}30%{transform:scale(.9,1.16) translateY(-4px)}55%{transform:scale(1.08,.94)}75%{transform:scale(.98,1.03)}100%{transform:scale(1)}}',
    '@keyframes cpCarried{0%,100%{transform:rotate(-5deg) scale(1.04)}50%{transform:rotate(5deg) scale(1.04)}}',
    '@keyframes cpDangle{0%,100%{transform:translateY(5px) rotate(6deg)}50%{transform:translateY(7px) rotate(-6deg)}}',
    '@keyframes cpZ{0%{opacity:0;transform:translate(0,8px) scale(.6)}30%{opacity:.9}100%{opacity:0;transform:translate(14px,-30px) scale(1.25)}}',
    '@keyframes cpPop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '@keyframes cpDots{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-4px);opacity:1}}',
    '@media (max-width:600px){#cpMascot .stage{transform:scale(.85);transform-origin:left bottom}#cpMascot .panel{bottom:124px}#cpMascot.panelBelow .panel{top:124px}}',
    '@media (prefers-reduced-motion:reduce){#cpMascot .critter,#cpMascot .eye,#cpMascot .tail,#cpMascot .ear,#cpMascot .wing,#cpMascot .foot,#cpMascot .paw,#cpMascot .pose{animation:none!important}#cpMascot .walker{transition:none}}'
  ].join('');

  // ---------- state ----------
  var root, stage, walker, pose, spotBack, spotFront, tag, hint, bubble, panel;
  // Profile and sleep state are kept per signed-in account (key suffix = email),
  // so two people sharing a device each get their own buddy. Signed out, the
  // plain key is used. The server copy wins whenever the user is signed in.
  function who() { var a = jget(K_AUTH, null); return a && a.email ? ':' + String(a.email).toLowerCase() : ''; }
  var curUser = who();
  function kProfile() { return K_PROFILE + curUser; }
  function kSleep() { return K_SLEEP + curUser; }
  function loadLocalProfile() {
    var p = jget(kProfile(), null);
    // One-time migration: a buddy set up before per-user storage existed.
    if (!p && curUser && !ls.getItem(K_PROFILE + ':migrated')) {
      p = jget(K_PROFILE, null);
      if (p) { jset(kProfile(), p); ls.removeItem(K_PROFILE); }
      ls.setItem(K_PROFILE + ':migrated', '1');
    }
    return p;
  }
  var profile = loadLocalProfile();            // {name, species}
  var asleep = ls.getItem(kSleep()) === '1';
  var view = 'chat';                           // chat | setup | memory
  var server = null;                           // {memory, chat, usage} from GET /mascot
  var local = [];                              // chat shown when server not loaded yet
  var busy = false, animating = false, loaded = false, timers = [];
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (a) { e.setAttribute(a, attrs[a]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function auth() { return jget(K_AUTH, null); }
  function name() { return profile && profile.name || 'Buddy'; }
  function sp() { return SPECIES[profile && profile.species] ? profile.species : 'cat'; }

  // ---------- API (same token as sync.js) ----------
  function accessToken() {
    var a = auth();
    if (!a) return Promise.reject(new Error('Not signed in'));
    if (a.access && a.exp > Date.now()) return Promise.resolve(a.access);
    return fetch('https://cognito-idp.' + CFG.region + '.amazonaws.com/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-amz-json-1.1', 'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth' },
      body: JSON.stringify({ AuthFlow: 'REFRESH_TOKEN_AUTH', ClientId: CFG.clientId, AuthParameters: { REFRESH_TOKEN: a.refresh } })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.AuthenticationResult) throw new Error('Session expired. Sign in again via Sync.');
      var res = j.AuthenticationResult;
      jset(K_AUTH, { email: a.email, access: res.AccessToken, exp: Date.now() + ((res.ExpiresIn || 3600) - 60) * 1000, refresh: a.refresh });
      return res.AccessToken;
    });
  }
  function api(method, path, body) {
    return accessToken().then(function (t) {
      return fetch(CFG.api + path, {
        method: method,
        headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || ('Request failed (' + r.status + ')')); e.status = r.status; throw e; }
        return j;
      });
    });
  }
  function loadServer() {
    if (!auth()) return Promise.resolve(null);
    return api('GET', '/mascot').then(function (j) {
      server = j; loaded = true;
      if (j.profile && j.profile.name) {
        // The account's own buddy always wins over whatever this device had.
        if (!profile || profile.name !== j.profile.name || profile.species !== j.profile.species) {
          profile = j.profile; jset(kProfile(), profile); paintCritter();
        }
      } else if (profile) {
        // Account has no buddy yet: adopt the one set up on this device.
        api('PUT', '/mascot', { profile: profile }).catch(function () {});
      }
      return j;
    }, function () { return null; });
  }

  // ---------- study context sent with each message ----------
  function read(k, d) { return jget(k, d); }
  function context(extra) {
    var S = window.CertPrepStudy, ctx = { page: location.pathname.split('/').pop() || 'index.html' };
    if (!S) return ctx;
    var cert = S.certForPath();
    if (cert) ctx.cert = { id: cert, name: S.CERTS[cert].name, code: S.CERTS[cert].code };
    var last = read(K_LAST, null);
    if (last && Date.now() - last.t < 6 * 3600 * 1000) ctx.lastQuestion = last;
    // Quiz pages declare the bank with `const`, so look it up by name, not on window.
    var bank = null;
    try { bank = typeof quizQuestions !== 'undefined' && Array.isArray(quizQuestions) ? quizQuestions : null; } catch (e) { }
    var qtext = {};
    if (bank && cert) bank.forEach(function (q) { qtext[S.keyFor(cert, q)] = q.q; });
    var stats = {};
    Object.keys(S.CERTS).forEach(function (id) {
      var C = S.CERTS[id], h = read(C.history, {}) || {}, ev = read(C.events, []) || [];
      var keys = Object.keys(h);
      if (!keys.length && !ev.length) return;
      var secs = {}, doms = {}, tot = { c: 0, w: 0 };
      // Every section/domain of the exam, so unseen areas show up as 0 answered.
      Object.keys(C.sections).forEach(function (sid) { secs[C.sections[sid]] = { c: 0, w: 0, bank: 0 }; });
      Object.keys(C.domains).forEach(function (did) { doms[C.domains[did]] = { c: 0, w: 0, bank: 0 }; });
      var bankTotal = 0, bankKnown = false;
      if (bank && cert === id) {
        bankKnown = true;
        bank.forEach(function (q) {
          bankTotal++;
          var sn = C.sections[q.section] || q.section, dn = C.domains[q.domain] || q.domain;
          if (sn) { secs[sn] = secs[sn] || { c: 0, w: 0, bank: 0 }; secs[sn].bank++; }
          if (dn) { doms[dn] = doms[dn] || { c: 0, w: 0, bank: 0 }; doms[dn].bank++; }
        });
      }
      keys.forEach(function (k) {
        var v = h[k] || {}, s = C.sections[v.section] || v.section || '?';
        secs[s] = secs[s] || { c: 0, w: 0, bank: 0 }; secs[s].c += v.correct || 0; secs[s].w += v.wrong || 0;
        tot.c += v.correct || 0; tot.w += v.wrong || 0;
      });
      (Array.isArray(ev) ? ev : []).forEach(function (e) {
        var d = C.domains[e.domain] || e.domain || '?';
        doms[d] = doms[d] || { c: 0, w: 0, bank: 0 }; doms[d][e.ok ? 'c' : 'w']++;
      });
      // AIP/ABS append the newest mistake, SAA/SAP prepend it.
      var newestLast = id === 'aip' || id === 'abs';
      var rmKey = id === 'aip' ? 'quizRecentMistakes' : id === 'abs' ? 'absQuizRecentMistakes' : id + 'RecentMistakes';
      var rm = read(rmKey, []) || [];
      rm = (Array.isArray(rm) ? rm : []);
      rm = (newestLast ? rm.slice(-8).reverse() : rm.slice(0, 8))
        .map(function (k) { return qtext[k] || (C.keyStyle === 'related' ? String(k).replace('||', ': ') : null); })
        .filter(Boolean).map(function (s) { return String(s).substring(0, 140); });
      var recent7 = (Array.isArray(ev) ? ev : []).filter(function (e) { return e && e.t > Date.now() - 7 * 86400000; });
      var row = function (m) {
        return function (n) {
          var r = { name: n, correct: m[n].c, wrong: m[n].w, distinctQuestionsSeen: undefined };
          if (bankKnown) r.questionsInBank = m[n].bank;
          return r;
        };
      };
      var seenBySection = {};
      keys.forEach(function (k) { var sn = C.sections[(h[k] || {}).section] || (h[k] || {}).section; seenBySection[sn] = (seenBySection[sn] || 0) + 1; });
      stats[id] = {
        cert: C.name, answered: tot.c + tot.w, distinctQuestionsSeen: keys.length,
        questionsInBank: bankKnown ? bankTotal : undefined,
        accuracy: tot.c + tot.w ? Math.round(100 * tot.c / (tot.c + tot.w)) : null,
        mastered: Object.keys(S.masteredSet(id)).length, last7days: recent7.length,
        sections: Object.keys(secs).map(row(secs)).map(function (r) { r.distinctQuestionsSeen = seenBySection[r.name] || 0; return r; }),
        domains: Object.keys(doms).map(row(doms)).map(function (r) { delete r.distinctQuestionsSeen; return r; }),
        recentMistakes: rm
      };
    });
    ctx.stats = stats;
    var st = S.streakInfo();
    ctx.streak = { consecutiveDays: st.streak, bestDays: st.best, answeredToday: st.today, dailyGoalQuestions: st.goal };
    ctx.completedCerts = read('certprepCompleted', {});
    ctx.localTime = new Date().toString().substring(0, 21);
    return Object.assign(ctx, extra || {});
  }

  // ---------- position (drag anywhere) ----------
  var STAGE_W = 120, STAGE_H = 134, SPOT_W = 124;
  function pos() {
    var p = jget(K_POS, null);
    return p && isFinite(p.left) && isFinite(p.bottom) ? p : { left: 14, bottom: 14 };
  }
  function clampPos(p) {
    var maxL = Math.max(0, window.innerWidth - STAGE_W - 6), maxB = Math.max(0, window.innerHeight - STAGE_H - 6);
    return { left: Math.min(Math.max(0, p.left), maxL), bottom: Math.min(Math.max(0, p.bottom), maxB) };
  }
  function applyPos(p) {
    root.style.left = p.left + 'px'; root.style.bottom = p.bottom + 'px';
    // Where is there room? Bed and bubble go right unless the right edge is close;
    // the panel opens above unless the critter sits in the top part of the window.
    var roomRight = window.innerWidth - (p.left + STAGE_W);
    root.classList.toggle('flipX', roomRight < SPOT_W + 10);
    root.classList.toggle('panelRight', p.left + 340 > window.innerWidth - 10);
    root.classList.toggle('panelBelow', window.innerHeight - p.bottom - STAGE_H < 400 && p.bottom + STAGE_H > window.innerHeight / 2);
  }
  function savePos(p) { jset(K_POS, p); }
  function initDrag() {
    var start = null, dragging = false, moved = false;
    walker.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      var r = root.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, left: r.left, bottom: window.innerHeight - r.bottom };
      moved = false; dragging = false;
      walker.setPointerCapture(e.pointerId);
    });
    walker.addEventListener('pointermove', function (e) {
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!dragging && Math.abs(dx) + Math.abs(dy) < 7) return;
      if (!dragging) { dragging = true; root.classList.add('dragging'); closePanel(); hideBubble(); }
      moved = true;
      applyPos(clampPos({ left: start.left + dx, bottom: start.bottom - dy }));
    });
    function end(e) {
      if (!start) return;
      try { walker.releasePointerCapture(e.pointerId); } catch (x) { }
      var wasDrag = dragging;
      start = null; dragging = false;
      if (wasDrag) {
        root.classList.remove('dragging');
        var r = root.getBoundingClientRect();
        var p = clampPos({ left: r.left, bottom: window.innerHeight - r.bottom });
        applyPos(p); savePos(p);
        if (!asleep && !animating) { root.classList.add('stretch'); later(function () { root.classList.remove('stretch'); }, 1200); }
      } else if (!moved && e.type === 'pointerup') {
        onTap();
      }
    }
    walker.addEventListener('pointerup', end);
    walker.addEventListener('pointercancel', end);
    walker.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(); } });
    window.addEventListener('resize', function () { var p = clampPos(pos()); applyPos(p); });
  }
  function onTap() {
    if (animating) return;
    if (asleep) wakeUp();
    else if (root.classList.contains('open')) closePanel();
    else openPanel();
  }

  // ---------- critter + sleep/wake ----------
  function paintCritter() {
    var s = sp(), scene = SPECIES[s].scene;
    pose.innerHTML = svg(s, 'awake') + svg(s, 'sleep');
    spotBack.innerHTML = '<svg viewBox="0 0 120 124" aria-hidden="true">' + scene.back + '</svg>';
    spotFront.innerHTML = '<svg viewBox="0 0 120 124" aria-hidden="true">' + scene.front + '</svg>';
    tag.textContent = name();
    walker.setAttribute('aria-label', asleep ? name() + ' is asleep. Click to wake up.' : 'Talk to ' + name() + ' (drag to move)');
  }
  function bedTransform() {
    var at = SPECIES[sp()].scene.at, dir = root.classList.contains('flipX') ? -1 : 1;
    return 'translate(' + (dir * SPOT_W + at.x) + 'px,' + (-at.y) + 'px)';
  }
  function poseTransform(inBed) { return inBed ? 'scale(' + SPECIES[sp()].scene.at.scale + ')' : 'none'; }
  function setClasses() {
    root.classList.toggle('asleep', asleep);
    walker.classList.toggle('idle', !asleep && !animating);
  }
  function placeInstant() {
    walker.style.transition = 'none'; pose.style.transition = 'none';
    walker.style.transform = asleep ? bedTransform() : 'none';
    pose.style.transform = poseTransform(asleep);
    void walker.offsetWidth;
    walker.style.transition = ''; pose.style.transition = '';
    setClasses();
  }
  // Bedtime: yawn, waddle over, hop in, curl up.
  function goToBed() {
    if (asleep || animating) return;
    closePanel(); hideBubble();
    animating = true; walker.classList.remove('idle');
    root.classList.add('yawn');
    later(function () {
      root.classList.remove('yawn'); root.classList.add('walking');
      walker.style.transform = bedTransform();
      later(function () {
        root.classList.remove('walking'); root.classList.add('hop');
        later(function () {              // mid-air: switch to the curled-up drawing
          asleep = true; ls.setItem(kSleep(), '1');
          pose.style.transform = poseTransform(true);
          root.classList.add('asleep');
        }, 330);
        later(function () {
          root.classList.remove('hop'); animating = false; setClasses(); paintCritter();
        }, 720);
      }, 1950);
    }, 1100);
  }
  // Wake: stir, open eyes, stretch, hop out, waddle back.
  function wakeUp() {
    if (!asleep || animating) return;
    animating = true;
    root.classList.add('waking');
    later(function () {
      root.classList.remove('waking');
      asleep = false; ls.setItem(kSleep(), '0');
      root.classList.remove('asleep');
      pose.style.transform = poseTransform(false);
      root.classList.add('stretch');
      later(function () {
        root.classList.remove('stretch'); root.classList.add('hop');
        later(function () {
          root.classList.remove('hop'); root.classList.add('walking');
          walker.style.transform = 'none';
          later(function () {
            root.classList.remove('walking'); animating = false; setClasses(); paintCritter();
            say(wakeLine());
          }, 1950);
        }, 700);
      }, 1200);
    }, 850);
  }
  function wakeLine() {
    var l = ['*stretch* Okay, I\'m up! What are we studying?', 'Mmh... oh, hi! Ready when you are.', 'That was a good nap. Let\'s get back to it!', '*yawn* Did I miss anything? Let\'s go.'];
    return l[Math.floor(Math.random() * l.length)];
  }

  // ---------- speech bubble (proactive prompts) ----------
  var bubbleTimer;
  function say(text, buttons, sticky) {
    if (asleep) return;
    bubble.innerHTML = '';
    bubble.appendChild(el('div', {}, text));
    if (buttons && buttons.length) {
      var row = el('div', { class: 'row' });
      buttons.forEach(function (b) {
        var btn = el('button', { class: 'b' + (b.alt ? ' alt' : ''), type: 'button' }, b.label);
        btn.addEventListener('click', function () { hideBubble(); b.fn(); });
        row.appendChild(btn);
      });
      bubble.appendChild(row);
    }
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    if (!sticky) bubbleTimer = setTimeout(hideBubble, buttons ? 25000 : 7000);
  }
  function hideBubble() { bubble.classList.remove('show'); clearTimeout(bubbleTimer); }
  function cheer() {
    if (asleep || animating) return;
    root.classList.add('cheer'); walker.classList.remove('idle');
    pose.style.animation = 'cpHappy .7s ease-in-out';
    later(function () { pose.style.animation = ''; root.classList.remove('cheer'); setClasses(); }, 750);
  }

  window.addEventListener('certprep:answer', function (ev) {
    var d = ev.detail;
    if (!d || !profile) return;
    if (d.ok) {
      if (Math.random() < 0.25) { cheer(); say(['Nice one!', 'Yes! That\'s the one.', 'You\'ve got this.', 'Correct. Smooth.'][Math.floor(Math.random() * 4)]); }
      return;
    }
    if (root.classList.contains('open')) return; // already chatting; the chip covers it
    say('Hmm, not that one. Want me to explain why?', [
      { label: 'Explain', fn: function () { openPanel(); send('Explain the question I just got wrong. Why is the correct answer right, and what should I look for next time?'); } },
      { label: 'No thanks', alt: true, fn: function () {} }
    ]);
  });

  // ---------- panel ----------
  function openPanel() {
    if (asleep) { wakeUp(); return; }
    hideBubble();
    root.classList.add('open');
    if (!profile) view = 'setup';
    render();
    if (auth() && !loaded) loadServer().then(render);
  }
  function closePanel() { root.classList.remove('open'); }

  function fmt(text) {
    // minimal markdown: **bold**, *italic* and `code`
    var frag = document.createDocumentFragment();
    String(text).split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/).forEach(function (part) {
      if (/^\*\*[^*]+\*\*$/.test(part)) frag.appendChild(el('b', {}, part.slice(2, -2)));
      else if (/^\*[^*]+\*$/.test(part)) frag.appendChild(el('i', {}, part.slice(1, -1)));
      else if (/^`[^`]+`$/.test(part)) frag.appendChild(el('code', {}, part.slice(1, -1)));
      else frag.appendChild(document.createTextNode(part));
    });
    return frag;
  }
  function chatLog() { return server ? server.chat : local; }

  function render() {
    panel.innerHTML = '';
    var hd = el('div', { class: 'hd' });
    var h = el('h4', {}, profile ? name() : 'Your study buddy');
    if (profile) h.appendChild(el('small', {}, SPECIES[sp()].label + (auth() ? '' : DEMO ? ' · demo' : ' · sign in to chat')));
    hd.appendChild(h);
    if (profile && view !== 'setup') {
      hd.appendChild(icon('🧠', 'What ' + name() + ' knows about you', function () { view = view === 'memory' ? 'chat' : 'memory'; render(); }));
      hd.appendChild(icon('⚙', 'Change name or animal', function () { view = 'setup'; render(); }));
      hd.appendChild(icon('🌙', 'Send ' + name() + ' to bed', goToBed));
    }
    hd.appendChild(icon('×', 'Close', closePanel));
    panel.appendChild(hd);
    if (view === 'setup') renderSetup();
    else if (view === 'memory') renderMemory();
    else renderChat();
  }
  function icon(ch, title, fn) {
    var b = el('button', { class: 'ic', type: 'button', title: title, 'aria-label': title }, ch);
    b.addEventListener('click', fn);
    return b;
  }
  function renderSetup() {
    var box = el('div', { class: 'setup' });
    box.appendChild(el('p', {}, profile ? 'Change the name or pick another animal.' : 'Pick an animal and give it a name. It will cheer you on, explain tricky questions and remember what you struggle with.'));
    var chosen = sp();
    var grid = el('div', { class: 'grid' });
    Object.keys(SPECIES).forEach(function (s) {
      var p = el('button', { class: 'pick' + (s === chosen ? ' on' : ''), type: 'button' });
      p.innerHTML = svg(s, 'awake') + SPECIES[s].label;
      p.addEventListener('click', function () {
        chosen = s;
        grid.querySelectorAll('.pick').forEach(function (x) { x.classList.remove('on'); });
        p.classList.add('on');
      });
      grid.appendChild(p);
    });
    box.appendChild(grid);
    var inp = el('input', { class: 'name', type: 'text', maxlength: '24', placeholder: 'Name (e.g. Mochi)', value: profile ? profile.name : '' });
    box.appendChild(inp);
    var err = el('p', { style: 'color:#b5442a;min-height:1em' }, '');
    box.appendChild(err);
    var save = el('button', { class: 'b', type: 'button' }, profile ? 'Save' : 'Meet my buddy');
    save.addEventListener('click', function () {
      var n = inp.value.trim();
      if (!/^[\w .'\-]{1,24}$/.test(n)) { err.textContent = 'Letters, numbers, spaces, 1-24 characters.'; return; }
      var fresh = !profile;
      profile = { name: n, species: chosen }; jset(kProfile(), profile);
      paintCritter();
      if (auth()) api('PUT', '/mascot', { profile: profile }).then(function (j) { server = j; loaded = true; render(); }).catch(function () {});
      view = 'chat'; render();
      if (fresh) say('Hi! I\'m ' + n + '. Click me whenever you want help.');
    });
    box.appendChild(save);
    if (profile) {
      box.appendChild(el('span', {}, ' '));
      var back = el('button', { class: 'b alt', type: 'button' }, 'Back');
      back.addEventListener('click', function () { view = 'chat'; render(); });
      box.appendChild(back);
    }
    panel.appendChild(box);
  }
  function renderMemory() {
    var box = el('div', { class: 'setup' });
    box.appendChild(el('p', {}, name() + ' keeps short notes about you after each chat, to give better advice. They are private to your account. Remove any you don\'t like.'));
    var mem = server ? server.memory : [];
    if (!auth()) box.appendChild(el('p', {}, DEMO ? 'In the full version, the notes ' + name() + ' takes after each chat appear here.' : 'Sign in via the Sync chip to let ' + name() + ' remember you.'));
    else if (!mem.length) box.appendChild(el('p', {}, 'Nothing yet. Chat a bit and notes will appear here.'));
    mem.forEach(function (m, i) {
      var n = el('div', { class: 'note' });
      n.appendChild(el('span', {}, m));
      var x = el('a', { title: 'Forget this' }, '×');
      x.addEventListener('click', function () {
        var next = mem.slice(); next.splice(i, 1);
        api('PUT', '/mascot', { memory: next }).then(function (j) { server = j; render(); }).catch(function (e) { addMsg('err', e.message); });
      });
      n.appendChild(x);
      box.appendChild(n); box.appendChild(el('div', { style: 'height:6px' }));
    });
    if (auth() && (mem.length || (server && server.chat.length))) {
      var wipe = el('button', { class: 'b danger', type: 'button', style: 'margin-top:8px' }, 'Forget everything');
      wipe.addEventListener('click', function () {
        if (!confirm(name() + ' will forget all notes and the chat history. Continue?')) return;
        api('PUT', '/mascot', { memory: [], chat: [] }).then(function (j) { server = j; render(); }).catch(function (e) { addMsg('err', e.message); });
      });
      box.appendChild(wipe);
    }
    box.appendChild(el('span', {}, ' '));
    var back = el('button', { class: 'b alt', type: 'button', style: 'margin-top:8px' }, 'Back');
    back.addEventListener('click', function () { view = 'chat'; render(); });
    box.appendChild(back);
    panel.appendChild(box);
  }
  var bodyEl;
  function renderChat() {
    bodyEl = el('div', { class: 'body' });
    var log = chatLog();
    if (!auth()) {
      addMsg('a', DEMO ? 'Hi, I\'m ' + name() + '! This is the demo, so I can\'t chat yet. Send a message to see what I do in the full version.' : 'Hi, I\'m ' + name() + '! To chat with me, sign in with the Sync chip (bottom right). That\'s also how I remember what you struggle with across devices.', true);
    } else if (!log.length) {
      addMsg('a', 'Hi, I\'m ' + name() + '! Ask me anything about AWS or the exams, or let me look at your progress and tell you what to focus on.', true);
    }
    log.forEach(function (m) { addMsg(m.r === 'u' ? 'u' : 'a', m.t, true); });
    panel.appendChild(bodyEl);
    if (auth() || DEMO) {
      var chips = el('div', { class: 'chips' });
      var last = read(K_LAST, null);
      [
        { l: 'What should I focus on?', m: 'Look at my stats and tell me what to focus on next. Be specific: which sections or topics, and why.' },
        last && !last.ok ? { l: 'Explain my last mistake', m: 'Explain the last question I got wrong and what to look for next time.' } : null,
        { l: 'Quiz me', m: 'Ask me one exam-style question on my weakest topic. Wait for my answer before explaining.' },
        { l: 'How am I doing?', m: 'Give me an honest, short progress check based on my stats and streak.' }
      ].filter(Boolean).forEach(function (c) {
        var b = el('button', { class: 'chip', type: 'button' }, c.l);
        b.addEventListener('click', function () { send(c.m); });
        chips.appendChild(b);
      });
      panel.appendChild(chips);
      if (server && server.usage) panel.appendChild(el('div', { class: 'meter' }, server.usage.used + ' / ' + server.usage.cap + ' messages today'));
      var ft = el('div', { class: 'ft' });
      var ta = el('textarea', { placeholder: 'Ask ' + name() + '…', rows: '1', 'aria-label': 'Message' });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (ta.value.trim()) { send(ta.value.trim()); ta.value = ''; } }
      });
      var go = el('button', { class: 'b', type: 'button' }, 'Send');
      go.addEventListener('click', function () { if (ta.value.trim()) { send(ta.value.trim()); ta.value = ''; } });
      ft.appendChild(ta); ft.appendChild(go);
      panel.appendChild(ft);
      setTimeout(function () { if (window.innerWidth > 700) ta.focus(); }, 50);
    }
    scrollDown();
  }
  function addMsg(kind, text, quiet) {
    if (!bodyEl) return null;
    var m = el('div', { class: 'msg ' + kind });
    if (kind === 'think') m.innerHTML = '<span></span><span></span><span></span>';
    else m.appendChild(fmt(text));
    bodyEl.appendChild(m);
    if (!quiet) scrollDown();
    return m;
  }
  function scrollDown() { if (bodyEl) bodyEl.scrollTop = bodyEl.scrollHeight + 1000; }

  function send(message) {
    if (DEMO) {
      // Demo: no backend. Show the message and a note about what the full version does.
      if (!root.classList.contains('open')) openPanel();
      if (view !== 'chat') { view = 'chat'; render(); }
      addMsg('u', message);
      addMsg('a', 'I can only answer in the full version.');
      if (window.CertPrepDemo) window.CertPrepDemo.note('buddy', panel);
      return;
    }
    if (busy || !auth()) return;
    busy = true;
    if (!root.classList.contains('open')) openPanel();
    if (view !== 'chat') { view = 'chat'; render(); }
    addMsg('u', message);
    var think = addMsg('think', '');
    api('POST', '/mascot/chat', { message: message, context: context() }).then(function (j) {
      if (think) think.remove();
      if (!server) server = { memory: [], chat: [], usage: {} };
      server.chat = server.chat.concat([{ r: 'u', t: message, ts: Date.now() }, { r: 'a', t: j.reply, ts: Date.now() }]).slice(-30);
      server.memory = j.memory || server.memory; server.usage = j.usage || server.usage;
      addMsg('a', j.reply);
      var meter = panel.querySelector('.meter');
      if (meter && j.usage) meter.textContent = j.usage.used + ' / ' + j.usage.cap + ' messages today';
    }, function (e) {
      if (think) think.remove();
      var msg = e.status === 429 ? name() + ' needs a break: daily message limit reached. Try again tomorrow.'
              : e.status === 409 ? 'Set a name and animal first (⚙).'
              : e.message === 'Not signed in' ? 'Sign in via the Sync chip to chat.'
              : 'Hmm, something went wrong: ' + e.message;
      addMsg('err', msg);
    }).then(function () { busy = false; });
  }

  // ---------- mount ----------
  function start() {
    var style = el('style'); style.textContent = css; document.head.appendChild(style);
    root = el('div', { id: 'cpMascot' });
    stage = el('div', { class: 'stage' });
    var spot = el('div', { class: 'spot' });
    spotBack = el('div', { class: 'back' }); spotFront = el('div', { class: 'front' });
    spot.appendChild(spotBack); spot.appendChild(spotFront);
    walker = el('button', { class: 'walker', type: 'button' });
    pose = el('div', { class: 'pose' });
    walker.appendChild(pose);
    walker.appendChild(el('span', { class: 'zzz' }, 'z'));
    walker.appendChild(el('span', { class: 'zzz z2' }, 'z'));
    tag = el('span', { class: 'tag' });
    hint = el('span', { class: 'hint' }, 'click to chat · drag to move');
    bubble = el('div', { class: 'bubble', role: 'status' });
    panel = el('div', { class: 'panel' });
    stage.appendChild(spot); stage.appendChild(walker); stage.appendChild(hint); stage.appendChild(tag); stage.appendChild(bubble);
    root.appendChild(stage); root.appendChild(panel);
    document.body.appendChild(root);
    applyPos(clampPos(pos()));
    paintCritter();
    placeInstant();
    initDrag();
    if (!profile && !ls.getItem(K_SEEN)) {
      ls.setItem(K_SEEN, '1');
      later(function () { say('Psst. Want a study buddy? Click me to pick one.', null, true); }, 1500);
    }
    if (auth()) loadServer().then(function () { if (root.classList.contains('open')) render(); });
    // Sign-in / sign-out / account switch via the Sync chip: swap to that user's buddy.
    setInterval(function () {
      var u = who();
      if (u === curUser) return;
      curUser = u; server = null; loaded = false; local = [];
      profile = loadLocalProfile();
      asleep = ls.getItem(kSleep()) === '1';
      hideBubble(); animating = false; timers.forEach(clearTimeout); timers = [];
      ['walking', 'hop', 'waking', 'yawn', 'stretch'].forEach(function (c) { root.classList.remove(c); });
      paintCritter(); placeInstant();
      view = profile ? 'chat' : 'setup';
      if (root.classList.contains('open')) render();
      if (auth()) loadServer().then(function () { if (root.classList.contains('open')) render(); });
    }, 1500);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) closePanel(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.CertPrepMascot = { open: openPanel, sleep: goToBed, wake: wakeUp, say: say, _context: context };
})();
