// multi-select.js: turns a filter <select> into a checkbox dropdown so you can pick
// any combination (e.g. D1 + D3, or everything except drag & drop).
// Same file in every certification folder; keep the copies identical.
//
//   MultiSelect.enhance('domainFilter', onChange)  replaces the select on screen
//   MultiSelect.allows('domainFilter', 'd2')        true if d2 is ticked
//
// The <select> stays in the page (hidden) and is the source of the choices:
//   value="all"                  -> becomes the "All" button and the "nothing excluded" label
//   data-members="s1,s2,..."     -> becomes a shortcut button that ticks exactly those values
//   every other option           -> one checkbox
// Selections are remembered per page in localStorage.
(function () {
  'use strict';
  var reg = {};

  function storeKey(id) {
    return 'multiSel:' + location.pathname.split('/').slice(-2).join('/') + ':' + id;
  }
  function load(id) {
    try { var v = JSON.parse(localStorage.getItem(storeKey(id))); return Array.isArray(v) ? v : null; }
    catch (e) { return null; }
  }
  function save(id, set) {
    try { localStorage.setItem(storeKey(id), JSON.stringify(Array.from(set))); } catch (e) { /* ignore */ }
  }

  var css =
    '.msel{position:relative;display:inline-block;}' +
    '.msel-btn{font-family:"JetBrains Mono",monospace;font-size:8pt;font-weight:500;letter-spacing:.5px;color:var(--ink,#16130f);' +
      'padding:8px 28px 8px 12px;border-radius:8px;border:1px solid var(--line,#d8d2c4);background:#fff;cursor:pointer;position:relative;white-space:nowrap;}' +
    '.msel-btn:after{content:"\\25BE";position:absolute;right:10px;top:50%;transform:translateY(-50%);color:var(--muted,#8a8275);}' +
    '.msel-btn:hover,.msel.open .msel-btn{border-color:var(--accent,#c75b12);}' +
    '.msel-btn.partial{color:var(--accent,#c75b12);border-color:var(--accent,#c75b12);background:rgba(199,91,18,.06);}' +
    '.msel-panel{display:none;position:absolute;z-index:50;top:calc(100% + 4px);left:0;min-width:240px;max-height:360px;overflow:auto;' +
      'background:#fff;border:1px solid var(--line,#d8d2c4);border-radius:8px;box-shadow:0 6px 24px rgba(22,19,15,.12);padding:8px;text-align:left;}' +
    '.msel.open .msel-panel{display:block;}' +
    '.msel-quick{display:flex;flex-wrap:wrap;gap:4px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--line,#d8d2c4);}' +
    '.msel-quick button{font-family:"JetBrains Mono",monospace;font-size:7pt;text-transform:uppercase;letter-spacing:.5px;color:var(--ink,#16130f);' +
      'background:var(--paper,#f4f1ea);border:1px solid var(--line,#d8d2c4);border-radius:5px;padding:4px 7px;cursor:pointer;}' +
    '.msel-quick button:hover{border-color:var(--accent,#c75b12);color:var(--accent,#c75b12);}' +
    '.msel-item{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:5px;cursor:pointer;font-family:Inter,sans-serif;font-size:9pt;color:var(--ink,#16130f);}' +
    '.msel-item:hover{background:rgba(199,91,18,.06);}' +
    '.msel-item input{accent-color:var(--accent,#c75b12);margin:0;cursor:pointer;}';

  function injectCss() {
    if (document.getElementById('msel-css')) return;
    var s = document.createElement('style'); s.id = 'msel-css'; s.textContent = css;
    document.head.appendChild(s);
  }

  function enhance(id, onChange) {
    var sel = document.getElementById(id);
    if (!sel || reg[id]) return;
    injectCss();
    var opts = Array.prototype.slice.call(sel.options);
    var allOpt = opts.filter(function (o) { return o.value === 'all'; })[0];
    var groups = opts.filter(function (o) { return o.dataset.members; })
      .map(function (o) { return { label: o.textContent, members: o.dataset.members.split(',') }; });
    var items = opts.filter(function (o) { return o.value !== 'all' && !o.dataset.members; })
      .map(function (o) { return { value: o.value, label: o.textContent }; });
    var known = items.map(function (i) { return i.value; });

    var saved = load(id);
    var chosen = new Set(saved ? saved.filter(function (v) { return known.indexOf(v) >= 0; }) : known);
    // an option preselected in the HTML (other than "all") narrows the default
    if (!saved && sel.value && sel.value !== 'all' && known.indexOf(sel.value) >= 0) chosen = new Set([sel.value]);

    var wrap = document.createElement('span'); wrap.className = 'msel'; wrap.id = id + 'Multi';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'msel-btn';
    var panel = document.createElement('div'); panel.className = 'msel-panel';
    wrap.appendChild(btn); wrap.appendChild(panel);
    sel.style.display = 'none';
    sel.parentNode.insertBefore(wrap, sel.nextSibling);

    var quick = document.createElement('div'); quick.className = 'msel-quick';
    function qb(label, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.onclick = function (e) { e.stopPropagation(); fn(); commit(); };
      quick.appendChild(b);
    }
    qb('All', function () { chosen = new Set(known); });
    qb('None', function () { chosen = new Set(); });
    groups.forEach(function (g) { qb(g.label.replace(/^All\s+/i, '') + ' only', function () { chosen = new Set(g.members.filter(function (m) { return known.indexOf(m) >= 0; })); }); });
    panel.appendChild(quick);

    var boxes = items.map(function (it) {
      var row = document.createElement('label'); row.className = 'msel-item';
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = it.value;
      cb.onchange = function () { if (cb.checked) chosen.add(it.value); else chosen.delete(it.value); commit(); };
      var t = document.createElement('span'); t.textContent = it.label;
      row.appendChild(cb); row.appendChild(t); panel.appendChild(row);
      return cb;
    });

    function label() {
      var n = chosen.size, total = known.length;
      if (n === total) return allOpt ? allOpt.textContent : 'All';
      if (n === 0) return 'None selected';
      if (n === 1) return items.filter(function (i) { return chosen.has(i.value); })[0].label;
      if (n === total - 1) return 'All except ' + items.filter(function (i) { return !chosen.has(i.value); })[0].label;
      return n + ' of ' + total + ' ' + (sel.dataset.noun || 'selected');
    }
    function paint() {
      boxes.forEach(function (cb) { cb.checked = chosen.has(cb.value); });
      btn.textContent = label();
      btn.title = label();
      btn.classList.toggle('partial', chosen.size !== known.length);
    }
    function commit() { save(id, chosen); paint(); if (typeof onChange === 'function') onChange(); }

    btn.onclick = function (e) {
      e.stopPropagation();
      var willOpen = !wrap.classList.contains('open');
      closeAll();
      if (willOpen) { wrap.classList.add('open'); raise(wrap, true); }
    };
    panel.onclick = function (e) { e.stopPropagation(); };

    reg[id] = { wrap: wrap, known: known, get chosen() { return chosen; } };
    paint();
  }

  // Pages give every top-level block the same z-index, so the block after the filter
  // bar (e.g. the quiz card) would paint over an open panel. Lift the bar while open.
  function raise(wrap, on) {
    var host = wrap;
    while (host.parentElement && host.parentElement !== document.body) host = host.parentElement;
    if (host === wrap) return;
    host.style.zIndex = on ? '60' : '';
  }
  function closeAll() {
    Object.keys(reg).forEach(function (k) { reg[k].wrap.classList.remove('open'); raise(reg[k].wrap, false); });
  }
  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  // true when `value` should be shown. Values the list doesn't know (e.g. a question
  // without a domain) are shown only while nothing is excluded.
  function allows(id, value) {
    var r = reg[id];
    if (!r) {
      var sel = document.getElementById(id);
      return !sel || sel.value === 'all' || sel.value === value;
    }
    if (r.chosen.size === r.known.length) return true;
    return r.chosen.has(value);
  }

  window.MultiSelect = { enhance: enhance, allows: allows };
})();
