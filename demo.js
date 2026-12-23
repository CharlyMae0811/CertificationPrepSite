// demo.js: marks this copy as a demo and explains its placeholders.
//
// - A thin banner at the top of every page.
// - Small pop-up notes that say what the full version does, for features that
//   need the AWS backend or content that is not part of the demo.
//     * Links and buttons carry data-demo-note="<key>" (set by the demo build).
//     * sync.js and mascot.js call CertPrepDemo.note(key, anchorElement).
//     * The "AWS Practice" question-source chip is caught by id.
//
// The same file sits in the root folder and in each certification folder.
(function () {
  'use strict';
  if (window.top !== window) return; // not inside the hidden stats frame

  // key: [title, what the full version does]
  var NOTES = {
    signin: ['Sign in',
      'This signs you in with Amazon Cognito. Accounts are invite-only. Once you are signed in, your quiz ' +
      'history, bookmarks and mock exam scores are merged across your devices through an API on Amazon API ' +
      'Gateway and AWS Lambda, and stored in Amazon DynamoDB.'],
    forgot: ['Reset password',
      'Amazon Cognito emails a code to this address. The next step asks for the code and lets you set a new password.'],
    request: ['Request access',
      'This sends your request to the site owner: an AWS Lambda function stores it in Amazon DynamoDB and ' +
      'notifies the owner through Amazon SNS. After approval, Amazon Cognito emails you an invite with a ' +
      'temporary password.'],
    buddy: ['Study buddy chat',
      'Your message goes to an AWS Lambda function that calls a model on Amazon Bedrock, together with your ' +
      'study statistics and the last question you got wrong. The buddy explains mistakes, recommends what to ' +
      'study next and keeps short notes about you in Amazon DynamoDB. Chat needs a signed-in account.'],
    apk: ['Android app',
      'This downloads the Android app (APK): the whole site bundled for offline use, with a self-updater and ' +
      'two home-screen widgets (daily streak and a progress ring per certification). The source code is in ' +
      'the android-app folder.'],
    source: ['Question sources',
      'Each chip switches one question source on or off, for example official practice questions or sets ' +
      'you imported yourself. The demo contains AI-generated questions only, so there is nothing to switch here.']
  };
  // The "AWS Practice" chip stays as a placeholder. Chips for other imported sets are hidden.
  var SOURCE_CHIPS = '#src-aws';

  var CSS =
    '#cpDemoBanner{position:fixed;top:0;left:0;right:0;z-index:9998;background:#16130f;color:#f4f1ea;text-align:center;' +
    'font:500 9pt Inter,system-ui,sans-serif;padding:8px 64px;line-height:1.4}' +
    '#cpDemoBanner b{color:#e8a04a;letter-spacing:1px}' +
    'body{margin-top:var(--cp-demo-h,36px)!important}' +
    '.burger-nav{top:calc(16px + var(--cp-demo-h,36px))!important}' +
    '.timer-bar,.controls{top:var(--cp-demo-h,36px)!important}' +
    '#src-dojo,#src-udemy,#src-ccp,#src-oep,#src-devto,#src-github{display:none!important}' +
    '[data-demo-note]{cursor:pointer}' +
    '#cpDemoNote{position:fixed;z-index:10010;width:320px;max-width:calc(100vw - 20px);box-sizing:border-box;' +
    'background:#fbfaf6;color:#3a342c;border:1px solid #16130f;border-left:4px solid #c75b12;border-radius:10px;' +
    'padding:12px 34px 12px 14px;box-shadow:0 10px 30px rgba(22,19,15,.22);font-family:Inter,system-ui,sans-serif;' +
    'animation:cpDemoIn .16s ease-out}' +
    '#cpDemoNote .lbl{font:500 7pt "JetBrains Mono",ui-monospace,monospace;letter-spacing:1.5px;text-transform:uppercase;' +
    'color:#c75b12;margin:0 0 4px}' +
    '#cpDemoNote h5{margin:0 0 4px;font:600 11.5pt Fraunces,Georgia,serif;color:#16130f}' +
    '#cpDemoNote p{margin:0;font-size:9pt;line-height:1.5}' +
    '#cpDemoNote button{position:absolute;top:4px;right:6px;border:0;background:none;color:#8a8275;font-size:14pt;' +
    'line-height:1;padding:6px;cursor:pointer}' +
    '@keyframes cpDemoIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){#cpDemoNote{animation:none}}' +
    '@media print{#cpDemoBanner,#cpDemoNote{display:none}body{margin-top:0!important}}';

  var banner = null, box = null, timer = null;

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (a) { e.setAttribute(a, attrs[a]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function bannerHeight() { return banner ? banner.offsetHeight : 0; }
  function fitBanner() {
    document.documentElement.style.setProperty('--cp-demo-h', bannerHeight() + 'px');
  }

  function hide() {
    clearTimeout(timer);
    if (box) { box.remove(); box = null; }
  }

  // Puts the note next to the element that was clicked: above it if there is
  // room, otherwise below, left or right. Without an anchor: bottom centre.
  function place(anchor) {
    var m = 10, vw = window.innerWidth, vh = window.innerHeight;
    var bw = box.offsetWidth, bh = box.offsetHeight, minTop = bannerHeight() + m;
    var left = (vw - bw) / 2, top = vh - bh - 72;
    var r = anchor && anchor.getBoundingClientRect ? anchor.getBoundingClientRect() : null;
    if (r && (r.width || r.height)) {
      var cx = r.left + r.width / 2 - bw / 2, cy = r.top + r.height / 2 - bh / 2;
      if (r.top - bh - m >= minTop) { top = r.top - bh - m; left = cx; }
      else if (r.bottom + bh + m <= vh - m) { top = r.bottom + m; left = cx; }
      else if (r.left - bw - m >= m) { left = r.left - bw - m; top = cy; }
      else if (r.right + bw + m <= vw - m) { left = r.right + m; top = cy; }
    }
    box.style.left = Math.max(m, Math.min(left, vw - bw - m)) + 'px';
    box.style.top = Math.max(minTop, Math.min(top, vh - bh - m)) + 'px';
  }

  // key: an entry of NOTES. anchor: the element the note belongs to (optional).
  function note(key, anchor) {
    var n = NOTES[key];
    if (!n || !document.body) return;
    hide();
    box = el('div', { id: 'cpDemoNote', role: 'status' });
    box.appendChild(el('div', { class: 'lbl' }, 'Demo \u00b7 in the full version'));
    box.appendChild(el('h5', {}, n[0]));
    box.appendChild(el('p', {}, n[1]));
    var x = el('button', { type: 'button', 'aria-label': 'Close' }, '\u00d7');
    x.addEventListener('click', hide);
    box.appendChild(x);
    document.body.appendChild(box);
    place(anchor);
    timer = setTimeout(hide, 14000);
  }

  function start() {
    var style = el('style'); style.textContent = CSS; document.head.appendChild(style);
    banner = el('div', { id: 'cpDemoBanner', role: 'note' });
    banner.appendChild(el('b', {}, 'DEMO'));
    banner.appendChild(document.createTextNode(' \u00b7 AI-generated practice questions only. Features that need the AWS ' +
      'backend are placeholders: click one to see what the full version does.'));
    document.body.insertBefore(banner, document.body.firstChild);
    fitBanner();
    window.addEventListener('resize', fitBanner);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBanner);
  }

  // Capture phase, so a placeholder never runs the handler or follows the link behind it.
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var target = t.closest('[data-demo-note]'), key = target && target.getAttribute('data-demo-note');
    if (!target) { target = t.closest(SOURCE_CHIPS); key = target && 'source'; }
    if (!target) {
      if (box && !box.contains(t)) hide();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    note(key, target);
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });

  window.CertPrepDemo = { note: note, hide: hide };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
