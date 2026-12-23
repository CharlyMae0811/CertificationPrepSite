// Animated SVG building blocks for the SAA deck. Every component returns an SVG string.
// Elements that should appear step by step carry class="reveal" data-at="N"; the engine
// toggles .on as the presenter advances, which also starts the .a-* micro-animations.
// Palette: ink, paper, accent (orange), blue, olive, plum, green, gold, teal.
(function () {
  'use strict';
  const INK = '#16130f', PAPER = '#f4f1ea', ACC = '#c75b12', LINE = '#d8d2c4', MUTED = '#8a8275';
  const BLUE = '#4a6a8a', OLIVE = '#7a7a3d', PLUM = '#8a4a6a', GREEN = '#3d7a4a', GOLD = '#b08d2a', TEAL = '#557a7a';
  const HUES = [ACC, BLUE, OLIVE, PLUM, GREEN, GOLD, TEAL];
  const F = "font-family='Inter, sans-serif'", M = "font-family='JetBrains Mono, monospace'", S = "font-family='Fraunces, serif'";
  const esc = (s) => String(s).replace(/&(?!(amp|lt|gt|quot|#\d+|[a-z]+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${ARROWS}${body}</svg>`;
  const t = (x, y, txt, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${F} ${extra}>${esc(txt)}</text>`;
  const m = (x, y, txt, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${M} letter-spacing="1" ${extra}>${esc(txt)}</text>`;
  const s = (x, y, txt, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${S} ${extra}>${esc(txt)}</text>`;
  const rev = (at, inner, extra = '') => at == null ? `<g ${extra}>${inner}</g>` : `<g class="reveal" data-at="${at}" ${extra}>${inner}</g>`;
  const ARROWS = `<defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker>
    <marker id="arA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${ACC}"/></marker>
    <marker id="arM" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${MUTED}"/></marker>
  </defs>`;

  // wrap text into lines of ~n chars
  function wrap(txt, n) {
    const words = String(txt).split(' '), lines = []; let cur = '';
    words.forEach((w) => { if ((cur + ' ' + w).trim().length > n && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
    if (cur) lines.push(cur);
    return lines;
  }
  const lines = (x, y, txt, n, size, fill, extra = '', lh) => wrap(txt, n).map((l, i) => t(x, y + i * (lh || size * 1.3), l, size, fill, extra)).join('');

  // ---------------------------------------------------------------- icons (24x24 stroke glyphs)
  const G = {
    server: 'M3 5h18v6H3zM3 13h18v6H3zM6 8h.01M6 16h.01',
    bucket: 'M4 5h16l-2 15H6zM4 5c0 1.5 3.6 2.5 8 2.5S20 6.5 20 5',
    db: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
    lambda: 'M5 20l6-16h2l6 16h-2.5l-4.5-12L8 20z',
    queue: 'M3 8h18v8H3zM7 8v8M11 8v8M15 8v8',
    globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    lock: 'M6 11V8a6 6 0 0112 0v3M4 11h16v10H4z',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
    cloud: 'M7 18a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0117 18z',
    disk: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 10a2 2 0 100 4 2 2 0 000-4z',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',
    net: 'M12 4v4M12 16v4M4 12h4M16 12h4M12 8a4 4 0 100 8 4 4 0 000-8z',
    bolt: 'M13 2L5 14h6l-1 8 8-12h-6z',
    clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 3',
    coin: 'M12 3a9 9 0 100 18 9 9 0 000-18zM9 10c0-1 1.5-2 3-2s3 1 3 2-1.5 2-3 2-3 1-3 2 1.5 2 3 2 3-1 3-2M12 6v2M12 16v2',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',
    chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
    box: 'M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10',
    key: 'M15 3a6 6 0 100 12 6 6 0 000-12zM10.5 13.5L3 21M6 18l2 2M9 15l2 2',
    mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
    tape: 'M3 8h18v10H3zM8 13a2 2 0 100 .1M16 13a2 2 0 100 .1M8 15h8',
    truck: 'M2 7h12v9H2zM14 10h5l3 3v3h-8zM6 19a2 2 0 100-.1M18 19a2 2 0 100-.1',
    gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
    flag: 'M5 21V4M5 4h12l-2 4 2 4H5',
    star: 'M12 3l2.7 6 6.3.6-4.8 4.3 1.5 6.3L12 17l-5.7 3.2 1.5-6.3L3 9.6 9.3 9z',
    check: 'M4 12l5 5L20 7',
    x: 'M6 6l12 12M18 6L6 18',
    map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
    camera: 'M3 8h4l2-3h6l2 3h4v12H3zM12 11a3 3 0 100 6 3 3 0 000-6z',
    stream: 'M3 7c3 0 3 3 6 3s3-3 6-3 3 3 6 3M3 13c3 0 3 3 6 3s3-3 6-3 3 3 6 3M3 19c3 0 3 3 6 3s3-3 6-3 3 3 6 3',
  };
  const icon = (name, x, y, size, color) => `<g transform="translate(${x} ${y}) scale(${size / 24})"><path d="${G[name] || G.box}" fill="none" stroke="${color || INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  // ---------------------------------------------------------------- components
  // mindmap: center label, branches radiate; branch i appears at step (start+i)
  function mindmap(o) {
    const W = o.w || 900, H = o.h || 520, cx = W / 2, cy = H / 2, R = o.r || 185, start = o.start == null ? 1 : o.start;
    const n = o.branches.length;
    const out = [];
    o.branches.forEach((b, i) => {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + (o.rot || 0);
      const bx = cx + Math.cos(a) * R, by = cy + Math.sin(a) * R;
      const hue = b.hue || HUES[i % HUES.length];
      const right = Math.cos(a) >= -0.05;
      const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : right ? 'start' : 'end';
      const lx = bx + (anchor === 'middle' ? 0 : right ? 22 : -22);
      const top = anchor === 'middle' && Math.sin(a) < 0;
      const nItems = (b.items || []).length;
      // vertical branches: stack label (and items) clear of the dot
      const ly = anchor !== 'middle' ? by + 3 : top ? by - 26 - nItems * 16 : by + 34;
      const iy = anchor !== 'middle' ? by + 20 : top ? by - 10 - nItems * 16 : by + 54;
      const icy = anchor !== 'middle' ? by - 32 : top ? ly - 34 : ly - 32;
      const items = (b.items || []).map((it, k) => t(lx, iy + k * 16, it, 12.5, '#4a453b', `text-anchor="${anchor}"`)).join('');
      out.push(rev(start + i,
        `<path class="a-draw" style="--len:400" d="M${cx} ${cy} Q${(cx + bx) / 2 + (by - cy) * 0.15} ${(cy + by) / 2 - (bx - cx) * 0.15} ${bx} ${by}" fill="none" stroke="${hue}" stroke-width="2.5"/>` +
        `<circle cx="${bx}" cy="${by}" r="${o.dot || 8}" fill="${hue}"/>` +
        (b.icon ? icon(b.icon, lx + (anchor === 'end' ? -22 : anchor === 'middle' ? -11 : 0), icy, 22, hue) : '') +
        s(lx, ly, b.label, 18, hue, `text-anchor="${anchor}" font-weight="600"`) + items));
    });
    const center = `<circle cx="${cx}" cy="${cy}" r="${o.cr || 58}" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>` +
      wrap(o.center, 12).map((l, i, arr) => s(cx, cy + 6 + (i - (arr.length - 1) / 2) * 20, l, 18, INK, 'text-anchor="middle" font-weight="600"')).join('');
    return svg(W, H, out.join('') + center);
  }

  // bars: horizontal bars, animated width; row i at step start+i (or all at once when o.once)
  function bars(o) {
    const W = o.w || 900, rowH = o.rowH || 54, labelW = o.labelW || 300, H = o.items.length * rowH + 20, max = o.max || Math.max(...o.items.map((i) => i.value));
    const barW = W - labelW - 110;
    return svg(W, H, o.items.map((it, i) => {
      const y = 10 + i * rowH, w = Math.max(6, (it.value / max) * barW), hue = it.hue || HUES[i % HUES.length];
      return rev(o.once ? (o.start || 1) : (o.start || 1) + i,
        t(labelW - 16, y + rowH / 2 + 5, it.label, 16, INK, 'text-anchor="end" font-weight="500"') +
        `<rect x="${labelW}" y="${y + rowH / 2 - 13}" width="${barW}" height="26" rx="13" fill="${LINE}" opacity=".5"/>` +
        `<rect class="a-grow" style="--d:${o.once ? i * 0.12 : 0}s" x="${labelW}" y="${y + rowH / 2 - 13}" width="${w}" height="26" rx="13" fill="${hue}"/>` +
        m(labelW + w + 12, y + rowH / 2 + 5, it.text || (it.value + (o.unit || '')), 13, hue) +
        (it.sub ? t(labelW - 16, y + rowH / 2 + 22, it.sub, 11.5, MUTED, 'text-anchor="end"') : ''));
    }).join(''));
  }

  // ladder: staircase from bottom-left (cheap/slow) to top-right; step i at start+i
  function ladder(o) {
    const W = o.w || 900, H = o.h || 460, n = o.steps.length, pad = 70, sw = (W - pad * 2) / n, sh = (H - 120) / n;
    const body = o.steps.map((st, i) => {
      const x = pad + i * sw, y = H - 70 - (i + 1) * sh, hue = st.hue || HUES[i % HUES.length];
      return rev((o.start || 1) + i,
        `<rect class="a-fade" x="${x + 4}" y="${y}" width="${sw - 8}" height="${(i + 1) * sh}" rx="8" fill="${hue}" fill-opacity=".18"/>` +
        `<rect x="${x + 4}" y="${y}" width="${sw - 8}" height="6" rx="3" fill="${hue}"/>` +
        (st.icon ? icon(st.icon, x + sw / 2 - 14, y - 60 - wrap(st.label, 16).length * 18 - 14, 28, hue) : '') +
        wrap(st.label, 16).map((l, k, arr) => s(x + sw / 2, y - 24 - (arr.length - 1 - k) * 18, l, 16, hue, 'text-anchor="middle" font-weight="600"')).join('') +
        wrap(st.sub || '', 20).map((l, k) => t(x + sw / 2, y + 26 + k * 15, l, 12, '#4a453b', 'text-anchor="middle"')).join(''));
    }).join('');
    const axis = `<path d="M${pad} ${H - 60} L${W - pad} ${H - 60}" stroke="${INK}" stroke-width="1.5" marker-end="url(#ar)"/>` +
      m(pad, H - 40, o.xLabel || '', 11, MUTED) + m(W - pad, H - 40, o.xRight || '', 11, MUTED, 'text-anchor="end"') +
      (o.yLabel ? `<path d="M${pad - 20} ${H - 60} L${pad - 20} ${70}" stroke="${INK}" stroke-width="1.5" marker-end="url(#ar)"/>` + m(pad - 14, 60, o.yLabel, 11, MUTED) : '');
    return svg(W, H, axis + body);
  }

  // faceoff: two (or three) columns; row k appears at start+k. cols: [{title, hue, icon, items:[...]}]
  function faceoff(o) {
    const cols = o.cols, nC = cols.length, W = o.w || 900, colW = (W - 40 * (nC - 1)) / nC, rows = Math.max(...cols.map((c) => c.items.length));
    const rowH = o.rowH || 58, H = 90 + rows * rowH;
    let body = '';
    cols.forEach((c, ci) => {
      const x = ci * (colW + 40), hue = c.hue || HUES[ci];
      body += `<rect x="${x}" y="0" width="${colW}" height="${H}" rx="14" fill="${hue}" opacity=".07"/>` +
        (c.icon ? icon(c.icon, x + 18, 18, 30, hue) : '') +
        s(x + (c.icon ? 60 : 20), 42, c.title, 24, hue, 'font-weight="600"') +
        (c.sub ? t(x + (c.icon ? 60 : 20), 64, c.sub, 12.5, MUTED) : '');
      c.items.forEach((it, k) => {
        const y = 90 + k * rowH;
        body += rev((o.start || 1) + k,
          `<line x1="${x + 20}" y1="${y}" x2="${x + colW - 20}" y2="${y}" stroke="${LINE}"/>` +
          (o.labels && o.labels[k] && ci === 0 ? m(x + 20, y + 16, o.labels[k], 9.5, MUTED) : '') +
          lines(x + 20, y + (o.labels ? 34 : 24), it, Math.floor(colW / 8.2), 14.5, '#2b2620', '', 17));
      });
    });
    if (o.vs) body += `<circle cx="${W / 2}" cy="40" r="20" fill="${INK}"/>` + s(W / 2, 46, 'vs', 15, PAPER, 'text-anchor="middle" font-style="italic"');
    return svg(W, H, body);
  }

  // arch: boxes + arrows architecture diagram. boxes: {id,x,y,w,h,label,sub,hue,icon,at,dash}; arrows: {from,to,label,at,hue,fromSide,toSide}
  function arch(o) {
    const W = o.w || 900, H = o.h || 480, byId = {};
    o.boxes.forEach((b) => (byId[b.id] = b));
    const side = (b, which) => {
      switch (which) {
        case 'top': return [b.x + b.w / 2, b.y];
        case 'bottom': return [b.x + b.w / 2, b.y + b.h];
        case 'left': return [b.x, b.y + b.h / 2];
        default: return [b.x + b.w, b.y + b.h / 2];
      }
    };
    const auto = (a, b) => {
      if (Math.abs(a.x + a.w / 2 - (b.x + b.w / 2)) > Math.abs(a.y + a.h / 2 - (b.y + b.h / 2)))
        return a.x < b.x ? ['right', 'left'] : ['left', 'right'];
      return a.y < b.y ? ['bottom', 'top'] : ['top', 'bottom'];
    };
    const boxes = o.boxes.map((b) => {
      const hue = b.hue || INK, fill = b.fill || (b.group ? 'none' : PAPER);
      const inner = `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.group ? 14 : 10}" fill="${fill}" stroke="${hue}" stroke-width="${b.group ? 1.5 : 2}" ${b.dash || b.group ? 'stroke-dasharray="6 5"' : ''}/>` +
        (b.icon ? icon(b.icon, b.group ? b.x + 12 : b.x + b.w / 2 - 13, b.group ? b.y + 10 : b.y + 10, 26, hue) : '') +
        (b.group
          ? m(b.x + (b.icon ? 44 : 14), b.y + 28, b.label, 11, hue)
          : (() => {
              const L = wrap(b.label, Math.floor(b.w / 8)), S = b.sub ? wrap(b.sub, Math.floor(b.w / 6.5)) : [];
              const total = L.length * 16 + S.length * 14, top = b.icon ? b.y + 42 : b.y + b.h / 2 - total / 2 + 6;
              return L.map((l, k) => t(b.x + b.w / 2, top + 12 + k * 16, l, 14, INK, 'text-anchor="middle" font-weight="600"')).join('') +
                S.map((l, k) => t(b.x + b.w / 2, top + 12 + L.length * 16 + 2 + k * 14, l, 11.5, MUTED, 'text-anchor="middle"')).join('');
            })());
      return rev(b.at, inner);
    }).join('');
    const arrows = (o.arrows || []).map((a) => {
      const A = byId[a.from], B = byId[a.to]; if (!A || !B) return '';
      const [fs, ts] = a.fromSide ? [a.fromSide, a.toSide] : auto(A, B);
      const [x1, y1] = side(A, fs), [x2, y2] = side(B, ts);
      const hue = a.hue || INK, mk = hue === ACC ? 'arA' : hue === MUTED ? 'arM' : 'ar';
      const len = Math.hypot(x2 - x1, y2 - y1) + 20;
      return rev(a.at,
        `<path class="a-draw" style="--len:${Math.round(len)}" d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${hue}" stroke-width="2" ${a.dash ? 'stroke-dasharray="5 5"' : ''} marker-end="url(#${mk})"/>` +
        (a.label ? `<rect x="${(x1 + x2) / 2 - a.label.length * 3.4 - 6}" y="${(y1 + y2) / 2 - 18}" width="${a.label.length * 6.8 + 12}" height="18" rx="4" fill="${PAPER}"/>` + m(((x1 + x2) / 2), (y1 + y2) / 2 - 5, a.label, 10, hue, 'text-anchor="middle"') : ''));
    }).join('');
    return svg(W, H, boxes + arrows + (o.extra || ''));
  }

  // flow: left-to-right pipeline of nodes {label, sub, icon, hue}; node i at start+i
  function flow(o) {
    const n = o.nodes.length, W = o.w || 900, bw = o.bw || 150, gap = (W - n * bw) / (n - 1), H = o.h || 200, y = 40;
    return svg(W, H, o.nodes.map((nd, i) => {
      const x = i * (bw + gap), hue = nd.hue || HUES[i % HUES.length];
      return rev((o.start || 1) + i,
        (i > 0 ? `<path class="a-draw" style="--len:${Math.round(gap)}" d="M${x - gap + 4} ${y + 45} L${x - 6} ${y + 45}" stroke="${MUTED}" stroke-width="2" marker-end="url(#arM)"/>` : '') +
        `<rect x="${x}" y="${y}" width="${bw}" height="90" rx="12" fill="${PAPER}" stroke="${hue}" stroke-width="2"/>` +
        (nd.icon ? icon(nd.icon, x + bw / 2 - 13, y + 10, 26, hue) : '') +
        wrap(nd.label, 16).map((l, k) => t(x + bw / 2, y + (nd.icon ? 58 : 40) + k * 16, l, 14, INK, 'text-anchor="middle" font-weight="600"')).join('') +
        (nd.sub ? lines(x + bw / 2, y + 112, nd.sub, 24, 12, '#4a453b', 'text-anchor="middle"', 15) : ''));
    }).join(''));
  }

  // spectrum: items along one horizontal axis. items: {label, pos 0..1, hue, icon, sub, at}
  function spectrum(o) {
    const W = o.w || 900, H = o.h || 300, pad = 60, y = H / 2;
    const axis = `<path d="M${pad} ${y} L${W - pad} ${y}" stroke="${INK}" stroke-width="2" marker-end="url(#ar)" marker-start="url(#ar)"/>` +
      m(pad, H - 6, o.left || '', 11, MUTED) + m(W - pad, H - 6, o.right || '', 11, MUTED, 'text-anchor="end"');
    const items = o.items.map((it, i) => {
      const x = pad + it.pos * (W - pad * 2), hue = it.hue || HUES[i % HUES.length], up = it.up != null ? it.up : i % 2 === 0;
      const subL = it.sub ? wrap(it.sub, 22) : [];
      // stack outward from the axis: stem, label, sub lines, icon at the far end
      let body = `<line x1="${x}" y1="${y}" x2="${x}" y2="${up ? y - 28 : y + 28}" stroke="${hue}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="${hue}"/>`;
      if (up) {
        const ly = y - 40 - subL.length * 14;
        body += s(x, ly, it.label, 15, hue, 'text-anchor="middle" font-weight="600"') +
          subL.map((l, k) => t(x, ly + 18 + k * 14, l, 11.5, '#4a453b', 'text-anchor="middle"')).join('') +
          (it.icon ? icon(it.icon, x - 12, ly - 46, 24, hue) : '');
      } else {
        const ly = y + 52;
        body += s(x, ly, it.label, 15, hue, 'text-anchor="middle" font-weight="600"') +
          subL.map((l, k) => t(x, ly + 18 + k * 14, l, 11.5, '#4a453b', 'text-anchor="middle"')).join('') +
          (it.icon ? icon(it.icon, x - 12, ly + 18 + subL.length * 14 + 4, 24, hue) : '');
      }
      return rev(it.at == null ? (o.start || 1) + i : it.at, body);
    }).join('');
    return svg(W, H, axis + items);
  }

  // cards: grid of decision cards {title, sub, icon, hue, tag}; card i at start+i
  function cards(o) {
    const n = o.items.length, cols = o.cols || Math.min(n, 4), rows = Math.ceil(n / cols), W = o.w || 900, gap = 18;
    const cw = (W - gap * (cols - 1)) / cols;
    const tl = (it) => wrap(it.title, Math.floor(cw / 11)).length, sl = (it) => it.sub ? wrap(it.sub, Math.floor(cw / 7.6)).length : 0;
    const ch = o.ch || Math.max(...o.items.map((it) => 62 + tl(it) * 22 + sl(it) * 17 + 14));
    const H = rows * ch + (rows - 1) * gap;
    return svg(W, H, o.items.map((it, i) => {
      const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (ch + gap), hue = it.hue || HUES[i % HUES.length];
      return rev((o.start || 1) + i,
        `<rect class="a-fade" x="${x}" y="${y}" width="${cw}" height="${ch}" rx="14" fill="${PAPER}" stroke="${hue}" stroke-width="2"/>` +
        `<rect x="${x}" y="${y}" width="${cw}" height="6" rx="3" fill="${hue}"/>` +
        (it.icon ? icon(it.icon, x + 16, y + 20, 28, hue) : '') +
        (it.tag ? m(x + cw - 14, y + 30, it.tag, 10, hue, 'text-anchor="end"') : '') +
        wrap(it.title, Math.floor(cw / 11)).map((l, k) => s(x + 16, y + 74 + k * 22, l, 21, INK, 'font-weight="600"')).join('') +
        (it.sub ? lines(x + 16, y + 100 + (tl(it) - 1) * 22, it.sub, Math.floor(cw / 7.6), 14, '#4a453b', '', 17) : ''));
    }).join(''));
  }

  // steps: numbered vertical checklist with icons; step i at start+i
  function checklist(o) {
    const W = o.w || 900, rowH = o.rowH || 62, H = o.items.length * rowH + 10;
    return svg(W, H, o.items.map((it, i) => {
      const y = i * rowH + 8, hue = it.hue || HUES[i % HUES.length];
      return rev((o.start || 1) + i,
        `<circle class="a-fade" cx="26" cy="${y + 24}" r="20" fill="${hue}"/>` + s(26, y + 30, String(it.no || i + 1), 17, PAPER, 'text-anchor="middle" font-weight="600"') +
        s(66, y + 22, it.title, 19, INK, 'font-weight="600"') +
        (it.sub ? lines(66, y + 42, it.sub, Math.floor((W - 80) / 7), 13, '#4a453b', '', 15) : ''));
    }).join(''));
  }

  // compass / donut: domain weights as a ring
  function donut(o) {
    const W = o.w || 720, H = o.h || 420, R = Math.min(150, H / 2 - 10), r = R * 0.62, cx = R + 20, cy = H / 2, total = o.items.reduce((a, b) => a + b.value, 0);
    let a0 = -Math.PI / 2, body = '';
    o.items.forEach((it, i) => {
      const a1 = a0 + (it.value / total) * Math.PI * 2, hue = it.hue || HUES[i];
      const p = (a, rr) => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
      const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R), [x2, y2] = p(a1, r), [x3, y3] = p(a0, r);
      const large = a1 - a0 > Math.PI ? 1 : 0;
      body += rev((o.start || 1) + i,
        `<path class="a-fade" d="M${x0} ${y0} A${R} ${R} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 ${large} 0 ${x3} ${y3} Z" fill="${hue}"/>` +
        `<rect x="${cx + R + 50}" y="${cy - 90 + i * 48}" width="14" height="14" rx="3" fill="${hue}"/>` +
        s(cx + R + 72, cy - 78 + i * 48, it.value + '%', 20, hue, 'font-weight="600"') +
        t(cx + R + 72, cy - 60 + i * 48, it.label, 12.5, '#4a453b'));
      a0 = a1;
    });
    body += s(cx, cy + 8, o.center || '', 22, INK, 'text-anchor="middle" font-weight="600"');
    return svg(W, H, body);
  }

  window.V = { svg, t, m, s, rev, icon, wrap, lines, mindmap, bars, ladder, faceoff, arch, flow, spectrum, cards, checklist, donut,
    C: { INK, PAPER, ACC, LINE, MUTED, BLUE, OLIVE, PLUM, GREEN, GOLD, TEAL, HUES } };
})();
