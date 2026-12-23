// ============================================================================
// sync.js: optional cross-device progress sync for Cert Prep.
//
// - Sign in with an invited email (Amazon Cognito). Nobody can self-register.
// - Progress is merged per device, so answers made on two devices are never
//   lost or counted twice:
//     * answer counters (…QuizHistory): each device uploads only its own counts,
//       the totals are the sum over devices
//     * logs (…QuizEvents, …MockExamHistory): union of all devices' records
//     * everything else (bookmarks, recent mistakes, review sessions, settings):
//       the most recently changed value wins
// - Works only on http(s) pages (the website, the local study server, the
//   Android app). Pages opened as file:// keep working without sync.
//
// NOTE: identical copies live in the root folder and in each project folder
// (Firefox forbids file:// pages from loading ../sync.js). Keep them in sync.
// ============================================================================
(function () {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;

  var CFG = {
    region: 'us-east-1',
    clientId: '',
    api: ''
  };
  // Demo: no backend is configured, so nothing is sent anywhere. The panel looks and
  // behaves like the real one up to the point where it would call AWS; there it shows
  // a note about what the full version does (demo.js). To turn sync on, deploy
  // backend/sync-stack.yaml and put its outputs into CFG above.
  var DEMO = !CFG.clientId || !CFG.api;
  function demoStop(key) {
    if (window.CertPrepDemo) window.CertPrepDemo.note(key, document.querySelector('#cpSync .panel'));
    var e = new Error(''); e.demo = true;
    return Promise.reject(e);
  }
  function demoOff() { return Promise.reject(new Error('Not available in the demo.')); }
  var IDP = 'https://cognito-idp.' + CFG.region + '.amazonaws.com/';
  var K_AUTH = 'cpSyncAuth', K_DEV = 'cpSyncDevice', K_BASE = 'cpSyncBase',
      K_META = 'cpSyncMeta', K_LAST = 'cpSyncLast';
  var PERIOD = 60 * 1000;
  var KEYS = [
    'quizHistory', 'quizEvents', 'mockExamHistory', 'quizSessions', 'quizBookmarks',
    'quizRecentMistakes', 'quizSourceToggles'
  ];
  ['saa', 'sap', 'dea', 'mla', 'gai'].forEach(function (p) {
    ['QuizHistory', 'QuizEvents', 'MockExamHistory', 'QuizSessions', 'QuizBookmarks',
     'RecentMistakes', 'SourceToggles'].forEach(function (s) { KEYS.push(p + s); });
  });
  ['QuizHistory', 'QuizEvents', 'MockExamHistory', 'QuizSessions', 'QuizBookmarks',
   'QuizRecentMistakes', 'QuizSourceToggles', 'OptExplanations'].forEach(function (s) { KEYS.push('abs' + s); });
  // which certifications the user has passed (main page): { aif: '2026-11-10', ... }
  KEYS.push('certprepCompleted');

  var ls;
  try { ls = window.localStorage; ls.getItem(K_DEV); } catch (e) { return; }

  function kindOf(k) {
    if (/(Events|MockExamHistory|mockExamHistory)$/.test(k)) return 'log';
    if (/History$/.test(k)) return 'counter';
    if (/Bookmarks$/.test(k)) return 'set';
    return 'lww';
  }

  // ---------- small helpers ----------
  function now() { return Date.now(); }
  function jget(k, d) {
    try { var v = ls.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function jset(k, v) { ls.setItem(k, JSON.stringify(v)); }
  // JSON with sorted object keys, so equal data always compares equal.
  function canonical(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
    return '{' + Object.keys(v).sort().map(function (k) {
      return JSON.stringify(k) + ':' + canonical(v[k]);
    }).join(',') + '}';
  }
  function hash(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }
  function deviceId() {
    var d = ls.getItem(K_DEV);
    if (!d) {
      d = 'd-' + (window.crypto && crypto.randomUUID ? crypto.randomUUID()
                  : String(Math.random()).slice(2) + '-' + now());
      ls.setItem(K_DEV, d);
    }
    return d;
  }

  // ---------- Cognito (direct API calls, no SDK) ----------
  function idp(target, body) {
    if (DEMO) return demoOff();
    return fetch(IDP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Target': 'AWSCognitoIdentityProviderService.' + target
      },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) {
          var e = new Error(j.message || 'Request failed');
          e.code = String(j.__type || '').split('#').pop();
          throw e;
        }
        return j;
      });
    });
  }
  function auth() { return jget(K_AUTH, null); }
  function saveTokens(email, res, keepRefresh) {
    var a = {
      email: email,
      access: res.AccessToken,
      exp: now() + ((res.ExpiresIn || 3600) - 60) * 1000,
      refresh: res.RefreshToken || keepRefresh
    };
    jset(K_AUTH, a);
    return a;
  }

  function signIn(email, password) {
    if (DEMO) return demoStop('signin');
    return idp('InitiateAuth', {
      AuthFlow: 'USER_PASSWORD_AUTH', ClientId: CFG.clientId,
      AuthParameters: { USERNAME: email, PASSWORD: password }
    }).then(function (j) {
      if (j.ChallengeName === 'NEW_PASSWORD_REQUIRED') {
        var user = (j.ChallengeParameters && j.ChallengeParameters.USER_ID_FOR_SRP) || email;
        return { challenge: j.Session, user: user };
      }
      if (!j.AuthenticationResult) throw new Error('Unexpected sign-in step: ' + (j.ChallengeName || 'none'));
      saveTokens(email, j.AuthenticationResult);
      return { ok: true };
    });
  }
  function setNewPassword(email, user, session, pw) {
    return idp('RespondToAuthChallenge', {
      ChallengeName: 'NEW_PASSWORD_REQUIRED', ClientId: CFG.clientId, Session: session,
      ChallengeResponses: { USERNAME: user, NEW_PASSWORD: pw }
    }).then(function (j) { saveTokens(email, j.AuthenticationResult); return { ok: true }; });
  }
  function forgotPassword(email) {
    if (DEMO) return demoStop('forgot');
    return idp('ForgotPassword', { ClientId: CFG.clientId, Username: email });
  }
  function confirmForgot(email, code, pw) {
    return idp('ConfirmForgotPassword', {
      ClientId: CFG.clientId, Username: email, ConfirmationCode: code, Password: pw
    });
  }
  function signOut() {
    var a = auth();
    ls.removeItem(K_AUTH);
    if (a && a.refresh) idp('RevokeToken', { ClientId: CFG.clientId, Token: a.refresh }).catch(function () {});
  }
  function accessToken() {
    var a = auth();
    if (!a) return Promise.reject(new Error('Not signed in'));
    if (a.access && a.exp > now()) return Promise.resolve(a.access);
    return idp('InitiateAuth', {
      AuthFlow: 'REFRESH_TOKEN_AUTH', ClientId: CFG.clientId,
      AuthParameters: { REFRESH_TOKEN: a.refresh }
    }).then(function (j) {
      return saveTokens(a.email, j.AuthenticationResult, a.refresh).access;
    }, function (e) {
      if (e.code === 'NotAuthorizedException') ls.removeItem(K_AUTH); // revoked or expired
      throw e;
    });
  }
  function api(method, path, body) {
    if (DEMO) return demoOff();
    return accessToken().then(function (t) {
      return fetch(CFG.api + path, {
        method: method,
        headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
      });
    }).then(function (r) {
      if (!r.ok) throw new Error('Sync failed (' + r.status + ')');
      return r.json();
    });
  }

  // ---------- merge rules ----------
  // Counters: numeric fields add up across devices; other fields are copied.
  function sumCounters(list) {
    var out = {};
    list.forEach(function (m) {
      Object.keys(m || {}).forEach(function (q) {
        var v = m[q] || {}, o = out[q] || (out[q] = {});
        Object.keys(v).forEach(function (f) {
          if (typeof v[f] === 'number') o[f] = (o[f] || 0) + v[f];
          else if (!(f in o)) o[f] = v[f];
        });
      });
    });
    return out;
  }
  // This device's own share = local totals minus what came from other devices.
  function ownCounters(local, base) {
    var out = {};
    Object.keys(local || {}).forEach(function (q) {
      var v = local[q] || {}, b = (base || {})[q] || {}, o = {}, any = false;
      Object.keys(v).forEach(function (f) {
        if (typeof v[f] === 'number') {
          o[f] = Math.max(0, v[f] - (b[f] || 0));
          if (o[f]) any = true;
        } else o[f] = v[f];
      });
      if (any) out[q] = o;
    });
    return out;
  }
  function recId(r) { return canonical(r); }
  function recTime(r) { return (r && (r.t || Date.parse(r.date || r.started || ''))) || 0; }

  // Builds this device's upload and the merged local values.
  function merge(devices, dev) {
    var base = jget(K_BASE, {}), meta = jget(K_META, {});
    var others = Object.keys(devices || {}).filter(function (d) { return d !== dev; })
                       .map(function (d) { return devices[d] || {}; });
    var mine = { v: 1, updated: now(), counters: {}, logs: {}, lww: {} };
    var newBase = {}, writes = {};

    KEYS.forEach(function (k) {
      var kind = kindOf(k), local = jget(k, null), next;

      if (kind === 'counter') {
        var own = ownCounters(local, base[k]);
        var oth = sumCounters(others.map(function (o) { return (o.counters || {})[k]; }));
        mine.counters[k] = own;
        newBase[k] = oth;
        next = sumCounters([own, oth]);
        if (!Object.keys(next).length && local == null) next = null;

      } else if (kind === 'log') {
        var baseIds = {}, ownIds = {}, seen = {}, othL = [];
        (base[k] || []).forEach(function (r) { baseIds[recId(r)] = 1; });
        var ownL = (Array.isArray(local) ? local : []).filter(function (r) { return !baseIds[recId(r)]; });
        ownL.forEach(function (r) { ownIds[recId(r)] = 1; });
        others.forEach(function (o) {
          ((o.logs || {})[k] || []).forEach(function (r) {
            var i = recId(r);
            if (!seen[i]) { seen[i] = 1; othL.push(r); }
          });
        });
        mine.logs[k] = ownL;
        newBase[k] = othL;
        next = ownL.concat(othL.filter(function (r) { return !ownIds[recId(r)]; }))
                   .sort(function (a, b) { return recTime(a) - recTime(b); });
        if (!next.length && local == null) next = null;

      } else if (kind === 'set') {
        // Each device records when it added or removed an item; an item is in
        // the merged set if its latest add is newer than its latest removal.
        var sm = meta[k] || null, L = Array.isArray(local) ? local : [];
        var st = (sm && sm.state) || { add: {}, rem: {} }, t0 = now();
        if (!sm) {
          L.forEach(function (x) { st.add[x] = Math.max(st.add[x] || 0, 1); });
        } else {
          var P = sm.list || [];
          L.forEach(function (x) { if (P.indexOf(x) < 0) st.add[x] = t0; });
          P.forEach(function (x) { if (L.indexOf(x) < 0) st.rem[x] = t0; });
        }
        var A = {}, R = {};
        [st].concat(others.map(function (o) { return (o.sets || {})[k]; })).forEach(function (s) {
          if (!s) return;
          Object.keys(s.add || {}).forEach(function (x) { A[x] = Math.max(A[x] || 0, s.add[x]); });
          Object.keys(s.rem || {}).forEach(function (x) { R[x] = Math.max(R[x] || 0, s.rem[x]); });
        });
        var keep = function (x) { return A[x] > (R[x] || 0); };
        next = L.filter(keep);
        Object.keys(A).filter(function (x) { return keep(x) && next.indexOf(x) < 0; })
          .sort(function (a, b) { return A[a] - A[b]; }).forEach(function (x) { next.push(x); });
        mine.sets = mine.sets || {};
        mine.sets[k] = st;
        meta[k] = { list: next, state: st };
        if (!next.length && local == null) next = null;

      } else {
        var m = meta[k], h = hash(canonical(local));
        // A device syncing for the first time yields to data that is already synced.
        var mineE = m ? { t: m.h === h ? m.t : now(), v: local } : { t: local == null ? 0 : 1, v: local };
        var best = mineE;
        others.forEach(function (o) {
          var e = (o.lww || {})[k];
          if (e && e.t > best.t) best = e;
        });
        // First sync with a list on both sides (e.g. bookmarks): keep both.
        if (!m && best !== mineE && Array.isArray(local) && Array.isArray(best.v)) {
          var u = best.v.slice();
          local.forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); });
          best = mineE = { t: now(), v: u };
        }
        if (best.t > 0) mine.lww[k] = { t: best.t, v: best.v };
        meta[k] = { h: hash(canonical(best.v)), t: best.t };
        next = best.v;
      }

      if (canonical(next) !== canonical(local)) writes[k] = next;
    });
    return { mine: mine, base: newBase, meta: meta, writes: writes };
  }

  function apply(result) {
    Object.keys(result.writes).forEach(function (k) {
      var v = result.writes[k];
      if (v === null || v === undefined) ls.removeItem(k);
      else jset(k, v);
    });
    jset(K_BASE, result.base);
    jset(K_META, result.meta);
  }

  // ---------- sync loop ----------
  var busy = false, state = 'idle', lastError = '';
  function syncNow() {
    if (busy || !auth()) { render(); return Promise.resolve(false); }
    busy = true; setState('syncing');
    var dev = deviceId(), changed = false;
    return api('GET', '/sync').then(function (res) {
      var result = merge(res.devices, dev);
      changed = Object.keys(result.writes).length > 0;
      apply(result);
      return api('PUT', '/sync/' + encodeURIComponent(dev), result.mine);
    }).then(function () {
      ls.setItem(K_LAST, String(now()));
      busy = false; lastError = ''; setState('ok');
      return changed;
    }, function (e) {
      busy = false;
      lastError = (e && e.message) || 'Sync failed';
      setState(auth() ? 'error' : 'idle');
      return false;
    });
  }

  function deleteSyncedData() {
    return api('DELETE', '/sync').then(function () {
      ls.removeItem(K_BASE); ls.removeItem(K_META); ls.removeItem(K_LAST);
    });
  }

  // Reload once after the first sync on a page if it brought in new data and
  // the user hasn't started doing anything yet, so the page shows it.
  var interacted = false;
  ['pointerdown', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { interacted = true; }, { capture: true, passive: true });
  });
  function firstSync() {
    startTimers();
    syncNow().then(function (changed) {
      lastHash = snapshotHash();
      if (!changed) return;
      var flag = 'cpSyncReloaded:' + location.pathname;
      var last = parseInt(sessionStorage.getItem(flag) || '0', 10);
      if (!interacted && now() - last > 15000) {
        sessionStorage.setItem(flag, String(now()));
        location.reload();
      } else {
        toast('Progress synced. Reload the page to see the latest.');
      }
    });
  }

  // ---------- UI: a small "Sync" chip (bottom right) with a sign-in panel ----------
  var css = [
    '#cpSync{position:fixed;right:14px;bottom:14px;z-index:9999;font-family:Inter,system-ui,sans-serif;}',
    '#cpSync .chip{font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:1px;text-transform:uppercase;',
    'background:#fff;color:#16130f;border:1px solid #d8d2c4;border-radius:999px;padding:8px 12px;cursor:pointer;',
    'box-shadow:0 2px 12px rgba(22,19,15,.08);display:flex;align-items:center;gap:7px;min-height:36px;}',
    '#cpSync .dot{width:7px;height:7px;border-radius:50%;background:#b8b0a0;}',
    '#cpSync .dot.ok{background:#3d7a4a}#cpSync .dot.syncing{background:#c75b12}#cpSync .dot.error{background:#b5442a}',
    '#cpSync .panel{position:absolute;right:0;bottom:46px;width:300px;max-width:calc(100vw - 28px);background:#fbfaf6;',
    'border:1px solid #d8d2c4;border-radius:10px;padding:16px;box-shadow:0 8px 28px rgba(22,19,15,.16);display:none;}',
    '#cpSync.open .panel{display:block}',
    '#cpSync h4{margin:0 0 4px;font:600 12pt Fraunces,Georgia,serif;color:#16130f}',
    '#cpSync p{margin:0 0 10px;font-size:9pt;line-height:1.45;color:#6b6457}',
    '#cpSync input{width:100%;box-sizing:border-box;font-size:16px;padding:10px;margin:0 0 8px;border:1px solid #d8d2c4;border-radius:8px;background:#fff}',
    '#cpSync button.b{font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:1px;text-transform:uppercase;padding:10px 12px;',
    'border-radius:8px;border:1px solid #16130f;background:#16130f;color:#fff;cursor:pointer;margin:2px 6px 2px 0;min-height:40px}',
    '#cpSync button.b.alt{background:#fff;color:#16130f;border-color:#d8d2c4}',
    '#cpSync button.b.danger{background:#fff;color:#b5442a;border-color:rgba(181,68,42,.4)}',
    '#cpSync .err{color:#b5442a;font-size:9pt;margin:4px 0 8px;min-height:1em}',
    '#cpSync .err:not(:empty){background:rgba(181,68,42,.08);border:1px solid rgba(181,68,42,.35);border-radius:8px;padding:8px 10px;font-weight:500}',
    '#cpSync ul.rules{list-style:none;margin:0 0 8px;padding:0;font-size:9pt;color:#6b6457}',
    '#cpSync ul.rules li:before{content:"\\25CB  ";color:#b8b0a0}#cpSync ul.rules li.ok{color:#3d7a4a}#cpSync ul.rules li.ok:before{content:"\\2713  "}',
    '#cpSync ul.rules li.bad{color:#b5442a}#cpSync ul.rules li.bad:before{content:"\\2717  "}',
    '#cpSync a{color:#c75b12;font-size:9pt;cursor:pointer}',
    '#cpSyncToast{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:10000;background:#16130f;color:#fff;',
    'font:500 9pt Inter,system-ui,sans-serif;padding:10px 14px;border-radius:8px;max-width:90vw;display:none}'
  ].join('');
  var root, view = 'main', pending = null;

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (a) { e.setAttribute(a, attrs[a]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function toast(msg) {
    var t = document.getElementById('cpSyncToast');
    if (!t) { t = el('div', { id: 'cpSyncToast' }); document.body.appendChild(t); }
    t.textContent = msg; t.style.display = 'block';
    clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = 'none'; }, 4000);
  }
  function setState(s) { state = s; render(); }
  function ago(ts) {
    if (!ts) return 'never';
    var m = Math.round((now() - ts) / 60000);
    return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : Math.round(m / 60) + ' h ago';
  }

  // Password rules (mirror the Cognito pool policy: 10+ chars, a lowercase letter, a digit).
  var PW_RULES = [
    { id: 'len', label: 'At least 10 characters', test: function (pw) { return pw.length >= 10; } },
    { id: 'lower', label: 'A lowercase letter', test: function (pw) { return /[a-z]/.test(pw); } },
    { id: 'digit', label: 'A number', test: function (pw) { return /[0-9]/.test(pw); } }
  ];
  function pwProblem(pw, pw2) {
    var failed = PW_RULES.filter(function (r) { return !r.test(pw); }).map(function (r) { return r.label.toLowerCase(); });
    if (failed.length) return 'Password not accepted yet. Still missing: ' + failed.join(', ') + '.';
    if (pw2 != null && pw !== pw2) return 'The two passwords do not match.';
    return null;
  }
  // Live checklist under a new-password field; ticks each rule as it is met.
  function pwChecklist(f, pwName, pw2Name) {
    var list = el('ul', { class: 'rules' });
    var items = PW_RULES.map(function (r) { var li = el('li', {}, r.label); li._rule = r; list.appendChild(li); return li; });
    var match = null;
    if (pw2Name) { match = el('li', {}, 'Both passwords match'); list.appendChild(match); }
    f.insertBefore(list, f.querySelector('.err'));
    function update() {
      var pw = f.elements[pwName].value;
      items.forEach(function (li) { li.className = pw ? (li._rule.test(pw) ? 'ok' : 'bad') : ''; });
      if (match) {
        var pw2 = f.elements[pw2Name].value;
        match.className = (pw || pw2) ? (pw && pw === pw2 ? 'ok' : 'bad') : '';
      }
    }
    f.addEventListener('input', update);
    update();
  }
  function form(fields, submitLabel, onSubmit, extra) {
    var f = el('form', DEMO ? { novalidate: '' } : {}), err = el('div', { class: 'err', role: 'alert' });
    fields.forEach(function (x) { f.appendChild(el('input', x)); });
    f.appendChild(err);
    var go = el('button', { class: 'b', type: 'submit' }, submitLabel);
    f.appendChild(go);
    (extra || []).forEach(function (x) { f.appendChild(x); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var vals = {};
      fields.forEach(function (x) {
        var v = f.elements[x.name].value;
        vals[x.name] = x.type === 'password' ? v : v.trim(); // passwords are used exactly as typed
      });
      err.textContent = ''; go.disabled = true;
      Promise.resolve().then(function () { return onSubmit(vals); }).catch(function (e) {
        err.textContent = friendly(e);
      }).then(function () { go.disabled = false; });
    });
    return f;
  }
  function friendly(e) {
    if (e && e.demo) return '';
    var c = e && e.code;
    var m = (e && e.message) || '';
    if (c === 'NotAuthorizedException' && /session/i.test(m)) return 'Took too long: this step expires after a few minutes. Go back and sign in with the temporary password again, then set your new password right away.';
    if (c === 'NotAuthorizedException' && /password cannot be reset/i.test(m)) return 'Your account has no password yet. Sign in with the temporary password from your invite email (ask for a new invite if it is older than 7 days).';
    if (c === 'NotAuthorizedException') return 'Email or password is wrong. First sign-in? Use the temporary password from your newest invite email.';
    if (c === 'InvalidPasswordException') return 'Password not accepted: it needs at least 10 characters, a lowercase letter and a number. Your account is not set up until this succeeds.';
    if (c === 'CodeMismatchException') return 'That code is wrong.';
    if (c === 'ExpiredCodeException') return 'That code expired. Request a new one.';
    if (c === 'LimitExceededException' || c === 'TooManyRequestsException') return 'Too many attempts. Wait a few minutes.';
    if (c === 'PasswordResetRequiredException') return 'Reset your password with "Forgot password".';
    return (e && e.message) || 'Something went wrong.';
  }
  function button(label, cls, fn) {
    var b = el('button', { class: 'b ' + (cls || ''), type: 'button' }, label);
    b.addEventListener('click', fn);
    return b;
  }
  // ---------- access requests ----------
  function isAdmin() {
    var a = auth();
    if (!a || !a.access) return false;
    try {
      var p = a.access.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      var groups = JSON.parse(atob(p + '==='.slice((p.length + 3) % 4)))['cognito:groups'] || [];
      return groups.indexOf('admins') >= 0;
    } catch (e) { return false; }
  }
  function requestAccess(v) {
    if (DEMO) return demoStop('request');
    return fetch(CFG.api + '/access-requests', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: v.name, email: v.email, note: v.note })
    }).then(function (r) {
      return r.json().then(function (j) {
        if (r.status === 429) throw new Error('Too many requests. Try again in a minute.');
        if (!r.ok) throw new Error(j.error || 'Request failed');
        return j;
      });
    });
  }
  var reviewList = null;
  function loadRequests() {
    reviewList = null; render();
    return api('GET', '/admin/access-requests').then(function (j) {
      reviewList = j.requests || []; render();
    }, function (e) { reviewList = []; toast(friendly(e)); render(); });
  }
  function decide(email, decision) {
    return api('POST', '/admin/access-requests', { email: email, decision: decision }).then(function () {
      toast(decision === 'approve' ? 'Approved. ' + email + ' gets an invite email.' : 'Request denied.');
      return loadRequests();
    }, function (e) { toast(friendly(e)); });
  }
  var wantsReview = /[?&]approve\b/.test(location.search);

  function link(label, fn) {
    var a = el('a', { role: 'button', tabindex: '0' }, label);
    a.addEventListener('click', fn);
    return a;
  }

  function render() {
    if (!root) return;
    var a = auth();
    var chip = root.querySelector('.chip');
    chip.querySelector('.dot').className = 'dot ' + (a ? state : '');
    chip.querySelector('.lbl').textContent = !a ? 'Sync' : state === 'syncing' ? 'Syncing' :
      state === 'error' ? 'Sync error' : 'Synced';
    var p = root.querySelector('.panel');
    p.textContent = '';
    if (!a) view = (view === 'main' || view === 'review') ? 'signin' : view;
    else if (wantsReview && isAdmin()) { wantsReview = false; view = 'review'; loadRequests(); return; }
    else if (view !== 'confirmDelete' && view !== 'review') view = 'main';

    if (view === 'main') {
      p.appendChild(el('h4', {}, 'Progress sync'));
      p.appendChild(el('p', {}, 'Signed in as ' + a.email + '. Last sync: ' +
        ago(parseInt(ls.getItem(K_LAST) || '0', 10)) + '.'));
      if (state === 'error') p.appendChild(el('div', { class: 'err' }, lastError));
      p.appendChild(button('Sync now', '', function () { syncNow(); }));
      p.appendChild(button('Sign out', 'alt', function () { signOut(); view = 'signin'; render(); }));
      p.appendChild(el('p', { style: 'margin-top:10px' },
        'Progress on this device stays here after signing out.'));
      p.appendChild(link('Delete my synced data', function () { view = 'confirmDelete'; render(); }));
      if (isAdmin()) {
        p.appendChild(el('br'));
        p.appendChild(link('Review access requests', function () { view = 'review'; loadRequests(); }));
      }
    } else if (view === 'review') {
      p.appendChild(el('h4', {}, 'Access requests'));
      if (reviewList === null) p.appendChild(el('p', {}, 'Loading…'));
      else if (!reviewList.length) p.appendChild(el('p', {}, 'No open requests.'));
      (reviewList || []).forEach(function (q) {
        var box = el('div', { style: 'border-top:1px solid #e6e0d3;padding:8px 0' });
        box.appendChild(el('p', { style: 'margin:0;color:#16130f' }, q.name + ' · ' + q.email));
        if (q.note) box.appendChild(el('p', { style: 'margin:2px 0 4px' }, q.note));
        box.appendChild(button('Approve', '', function () { decide(q.email, 'approve'); }));
        box.appendChild(button('Deny', 'danger', function () { decide(q.email, 'deny'); }));
        p.appendChild(box);
      });
      p.appendChild(link('Back', function () { view = 'main'; render(); }));
    } else if (view === 'confirmDelete') {
      p.appendChild(el('h4', {}, 'Delete synced data?'));
      p.appendChild(el('p', {}, 'Removes your progress from the sync server for all devices. ' +
        'Progress already on each device is not touched.'));
      p.appendChild(button('Delete', 'danger', function () {
        deleteSyncedData().then(function () { toast('Synced data deleted.'); }, function (e) { toast(friendly(e)); })
          .then(function () { view = 'main'; render(); });
      }));
      p.appendChild(button('Cancel', 'alt', function () { view = 'main'; render(); }));

    } else if (view === 'signin') {
      p.appendChild(el('h4', {}, 'Sign in to sync'));
      p.appendChild(el('p', {}, 'Keeps quiz history, bookmarks and exam scores in step across your phone and computer. Invite only.'));
      p.appendChild(form([
        { name: 'email', type: 'email', placeholder: 'Email', autocomplete: 'username', required: '' },
        { name: 'password', type: 'password', placeholder: 'Password', autocomplete: 'current-password', required: '' }
      ], 'Sign in', function (v) {
        return signIn(v.email, v.password).then(function (r) {
          if (r.challenge) { pending = { email: v.email, user: r.user, session: r.challenge }; view = 'newpw'; render(); }
          else { view = 'main'; render(); firstSync(); }
        });
      }, [link('Forgot password', function () { view = 'forgot'; render(); }), el('span', {}, ' · '),
          link('Request access', function () { view = 'request'; render(); })]));
    } else if (view === 'request') {
      p.appendChild(el('h4', {}, 'Request an account'));
      p.appendChild(el('p', {}, 'Use your work email. If approved, you get an email with a temporary password.'));
      p.appendChild(form([
        { name: 'name', type: 'text', placeholder: 'Your name', autocomplete: 'name', maxlength: '80', required: '' },
        { name: 'email', type: 'email', placeholder: 'you@example.com', autocomplete: 'email', required: '' },
        { name: 'note', type: 'text', placeholder: 'Team or note (optional)', maxlength: '300' }
      ], 'Send request', function (v) {
        return requestAccess(v).then(function () {
          view = 'requested'; render();
        });
      }, [link('Back', function () { view = 'signin'; render(); })]));
    } else if (view === 'requested') {
      p.appendChild(el('h4', {}, 'Request sent'));
      p.appendChild(el('p', {}, 'You will get an email with a temporary password if it is approved.'));
      p.appendChild(link('Back to sign in', function () { view = 'signin'; render(); }));
    } else if (view === 'newpw') {
      p.appendChild(el('h4', {}, 'Choose your password'));
      p.appendChild(el('p', {}, 'Your account is only ready once this is saved. Do it now: this step expires after a few minutes.'));
      var npf = form([
        { name: 'pw', type: 'password', placeholder: 'New password', autocomplete: 'new-password', required: '' },
        { name: 'pw2', type: 'password', placeholder: 'Repeat new password', autocomplete: 'new-password', required: '' }
      ], 'Save', function (v) {
        var bad = pwProblem(v.pw, v.pw2);
        if (bad) throw new Error(bad);
        return setNewPassword(pending.email, pending.user, pending.session, v.pw).then(function () {
          pending = null; view = 'main'; render(); firstSync(); toast('Password saved. You are signed in.');
        });
      }, [link('Back to sign in', function () { pending = null; view = 'signin'; render(); })]);
      pwChecklist(npf, 'pw', 'pw2');
      p.appendChild(npf);
    } else if (view === 'forgot') {
      p.appendChild(el('h4', {}, 'Reset password'));
      p.appendChild(el('p', {}, 'We email you a code if this address has an account.'));
      p.appendChild(form([{ name: 'email', type: 'email', placeholder: 'Email', autocomplete: 'username', required: '' }],
        'Send code', function (v) {
          return forgotPassword(v.email).then(function () { pending = { email: v.email }; view = 'reset'; render(); });
        }, [link('Back', function () { view = 'signin'; render(); })]));
    } else if (view === 'reset') {
      p.appendChild(el('h4', {}, 'Enter the code'));
      var rpf = form([
        { name: 'code', type: 'text', placeholder: 'Code from the email', autocomplete: 'one-time-code', inputmode: 'numeric', required: '' },
        { name: 'pw', type: 'password', placeholder: 'New password', autocomplete: 'new-password', required: '' }
      ], 'Set password', function (v) {
        var bad = pwProblem(v.pw);
        if (bad) throw new Error(bad);
        return confirmForgot(pending.email, v.code, v.pw).then(function () {
          view = 'signin'; render(); toast('Password changed. Sign in with the new one.');
        });
      }, [link('Back', function () { view = 'signin'; render(); })]);
      pwChecklist(rpf, 'pw');
      p.appendChild(rpf);
    }
  }

  // ---------- start ----------
  function snapshotHash() {
    return hash(KEYS.map(function (k) { return k + '=' + (ls.getItem(k) || ''); }).join('\n'));
  }
  function start() {
    var style = el('style'); style.textContent = css; document.head.appendChild(style);
    root = el('div', { id: 'cpSync' });
    var chip = el('button', { class: 'chip', type: 'button', 'aria-label': 'Progress sync' });
    chip.appendChild(el('span', { class: 'dot' }));
    chip.appendChild(el('span', { class: 'lbl' }, 'Sync'));
    chip.addEventListener('click', function () { root.classList.toggle('open'); render(); });
    root.appendChild(chip);
    root.appendChild(el('div', { class: 'panel' }));
    document.body.appendChild(root);
    // Open the sign-in panel when arriving from the invite link (?signin), and
    // once on each device that has never been signed in.
    if (wantsReview) root.classList.add('open');
    if (!auth() && (/[?&]signin\b/.test(location.search) || !ls.getItem('cpSyncPrompted'))) {
      ls.setItem('cpSyncPrompted', '1');
      root.classList.add('open');
    }
    render();

    if (auth()) firstSync();
  }
  // Periodic sync: every minute if anything changed, and when the page is hidden.
  var timersOn = false, lastHash = null;
  function startTimers() {
    if (timersOn) return;
    timersOn = true;
    lastHash = snapshotHash();
    setInterval(function () {
      var h = snapshotHash();
      if (auth() && h !== lastHash) { lastHash = h; syncNow(); }
    }, PERIOD);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden' && auth() && snapshotHash() !== lastHash) {
        lastHash = snapshotHash(); syncNow();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  window.CertPrepSync = { syncNow: syncNow, _merge: merge, _keys: KEYS };
})();
