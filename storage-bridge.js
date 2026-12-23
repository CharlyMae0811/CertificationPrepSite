// ============================================================================
// storage-bridge.js — makes quiz history / progress / bookmarks work on
// file:// URLs in EVERY browser, including Firefox.
//
// The problem: Firefox gives each local file (file://...quiz.html vs
// file://...history.html) its own isolated localStorage, so answers recorded
// on the quiz page were invisible to the history page. Firefox also clears
// window.name on cross-origin navigation and blocks loading scripts from a
// parent directory, so this file is duplicated into each project folder and
// the state travels in the URL fragment instead:
//
//   1. A localStorage-compatible shim keeps the full study state in memory
//      and mirrors it into the page's own native localStorage (when
//      available) so it persists across browser restarts.
//   2. Every click on an internal link appends the current state to the
//      link's URL fragment (#cpstate=...). The next page reads it, adopts
//      it if it is newer than its own mirror (timestamp wins), then strips
//      the fragment from the address bar.
//
// On http(s) with working localStorage (e.g. via Start Study Server.command)
// this script does nothing — native shared storage is used as before.
//
// NOTE: identical copies live in the root folder and in each project folder
// (Firefox forbids file:// pages from loading ../storage-bridge.js).
// Keep them in sync.
// ============================================================================
(function () {
  'use strict';

  var TS_KEY = '__bridge_ts__';
  var HASH_MARK = '#cpstate=';

  // Probe native localStorage (throws in some private-browsing modes).
  var native = null;
  try {
    var probe = '__storage_test__';
    window.localStorage.setItem(probe, probe);
    window.localStorage.removeItem(probe);
    native = window.localStorage;
  } catch (e) { /* blocked — shim below still makes everything work in-page */ }

  // On a real server with working storage, native localStorage is already
  // shared between pages. Nothing to do.
  if (native && location.protocol !== 'file:') return;

  var own = Object.prototype.hasOwnProperty;

  // ---- Load this page's mirrored snapshot -------------------------------
  var mem = {};
  var ts = 0;
  var hadMirror = false;
  if (native) {
    for (var i = 0; i < native.length; i++) {
      var k = native.key(i);
      mem[k] = native.getItem(k);
    }
    if (own.call(mem, TS_KEY)) {
      ts = parseInt(mem[TS_KEY], 10) || 0;
      hadMirror = true;
      delete mem[TS_KEY];
    }
  }

  // ---- Adopt the snapshot carried in the URL fragment, if newer ---------
  try {
    var h = location.hash || '';
    if (h.indexOf(HASH_MARK) === 0) {
      var payload = JSON.parse(decodeURIComponent(h.slice(HASH_MARK.length)));
      if (payload && typeof payload.ts === 'number' && payload.data && payload.ts >= ts) {
        if (!hadMirror) {
          // First bridge run on this page: keep any pre-bridge local data
          // the carried snapshot does not know about.
          for (var lk in mem) {
            if (own.call(mem, lk) && !own.call(payload.data, lk)) {
              payload.data[lk] = mem[lk];
            }
          }
        }
        mem = payload.data;
        ts = payload.ts;
      }
      // Clean the address bar / history entry.
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (e2) {}
    }
  } catch (e3) { /* corrupt payload — fall back to this page's mirror */ }

  // ---- Persistence --------------------------------------------------------
  function writeMirror() {
    if (!native) return;
    try {
      native.clear();
      for (var k in mem) {
        if (own.call(mem, k)) native.setItem(k, mem[k]);
      }
      native.setItem(TS_KEY, String(ts));
    } catch (e) { /* quota or blocked mid-session — links still carry state */ }
  }

  function persist() {
    ts = Date.now();
    writeMirror();
  }

  // Mirror immediately so the adopted state survives a browser restart even
  // if the user leaves this page without any further writes.
  writeMirror();

  // ---- localStorage-compatible shim --------------------------------------
  var shim = {
    getItem: function (k) { return own.call(mem, k) ? mem[k] : null; },
    setItem: function (k, v) { mem[String(k)] = String(v); persist(); },
    removeItem: function (k) { delete mem[String(k)]; persist(); },
    clear: function () { mem = {}; persist(); },
    key: function (i) {
      var keys = Object.keys(mem);
      return i >= 0 && i < keys.length ? keys[i] : null;
    }
  };
  Object.defineProperty(shim, 'length', {
    get: function () { return Object.keys(mem).length; }
  });

  try {
    Object.defineProperty(window, 'localStorage', { value: shim, configurable: true });
  } catch (e4) { /* cannot override — native (page-isolated) storage keeps working */ }

  // ---- Carry state on internal link clicks --------------------------------
  // Capture phase + auxclick so normal, middle and cmd/ctrl clicks are all
  // rewritten before the browser follows the link (new tabs included).
  function attachState(ev) {
    var el = ev.target;
    var a = el && el.closest ? el.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|javascript:|#)/i.test(href)) return;
    try {
      a.href = href.split('#')[0] + HASH_MARK +
        encodeURIComponent(JSON.stringify({ ts: ts, data: mem }));
    } catch (e) { /* oversized/unserializable — navigate without state */ }
  }
  document.addEventListener('click', attachState, true);
  document.addEventListener('auxclick', attachState, true);
})();
