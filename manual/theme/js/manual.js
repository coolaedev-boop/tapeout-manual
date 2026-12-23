// The same page runs as a website and inside the game's Learn screen. In the game it is told where to go and tells the
// game what the player asked for. The game's build guide lists the messages.
{
const $ = s => document.querySelector(s), root = new URL(document.body.dataset.root + '/', location.href);
const native = window.webkit?.messageHandlers?.tapeout, framed = window.name === 'tapeout', game = !!native || framed;
const tell = m => { if (native) native.postMessage(JSON.stringify(m)); else if (framed) parent.postMessage({ tapeout: m }, '*'); };
document.documentElement.classList.toggle('game', game);
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } } };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), set = { still: calm.matches, look: 'pcb' };
calm.addEventListener('change', e => { set.still = set.requested || e.matches; });
// The two moves of this page, learn-turn and find in docs/ui-motion.md. Nothing waits for them.
const move = (el, from, to, ms) => { if (!set.still) el.animate([from, to], { duration: ms, easing: 'cubic-bezier(.12,.7,.3,1)' }); };

/* ---- live boards ---- */
let views = [];
const step = v => { v.live = Tape.step(v.net, v.live, v.tick++); v.hist.push({ live: v.live }); if (v.hist.length > 90) v.hist.shift(); };
const aim = v => { Object.assign(Paint, { g: v.cv.getContext('2d'), doc: v.doc, net: v.net, live: v.live, glow: v.glow, tick: v.tick, hist: v.hist, cur: v.hist.length - 1, pal: LOOKS[set.look], vivid: true, values: true, sel: new Set(), typing: null, bare: false, px: 1 }); Paint.prep(v.net.top); };
function draw(v) {
  const W = v.cv.clientWidth, H = v.cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!W || !H) return;
  if (v.cv.width !== Math.round(W * d) || v.cv.height !== Math.round(H * d)) { v.cv.width = Math.round(W * d); v.cv.height = Math.round(H * d); }
  aim(v); const m = v.doc.mods.main; v.view = Paint.fit(m, W, H, Math.min(26, W / 14), 1.25); Paint.board(m, v.net.top, v.view, W, H, d);
}
function flip(v, p, a) {
  if (p.k === 'switch') p.on = !p.on;
  else if (p.k === 'dip') { const [x, y, w] = Paint.box(p), n = Math.round((w - 16) / 22), i = Math.floor((a.y - y - 8) / 22) * n + n - 1 - Math.floor((a.x - x - 8) / 22); if (i >= 0 && i < p.w) p.b = p.b.slice(0, i) + (p.b[i] === '1' ? 0 : 1) + p.b.slice(i + 1); }
}
function play(cv) {
  const doc = BOARDS[cv.dataset.board](), v = { cv, doc, tick: 0, acc: 0 }, m = doc.mods.main; v.net = Tape.compile(doc, 'main'); v.live = Tape.settle(v.net, new Uint8Array(v.net.n), 60).live; v.glow = Float32Array.from(v.live); v.hist = [{ live: v.live }]; for (let i = 0; i < 6; i++) step(v);
  cv.style.height = cv.dataset.h + 'px'; views.push(v); see.observe(cv); size.observe(cv); const use = m.pads.filter(p => p.k === 'switch' || p.k === 'dip');
  cv.setAttribute('role', 'img'); if (!use.length) return;
  const at = e => { const b = cv.getBoundingClientRect(), f = v.view; return { x: (e.clientX - b.left) / f.z + f.x, y: (e.clientY - b.top) / f.z + f.y }; };
  const hit = a => use.find(q => { const [x, y, w, h] = Paint.box(q); return a.x > x - 6 && a.x < x + w + 6 && a.y > y - 6 && a.y < y + h + 6; });
  cv.addEventListener('pointermove', e => { cv.style.cursor = hit(at(e)) ? 'pointer' : ''; });
  cv.addEventListener('pointerdown', e => { const a = at(e), p = hit(a); if (p) flip(v, p, a); });
  // Switches also work from the keyboard: 1 flips the first, 2 the second.
  const sw = use.filter(p => p.k === 'switch'); if (sw.length) { cv.tabIndex = 0; cv.setAttribute('role', 'application'); cv.setAttribute('aria-label', cv.getAttribute('aria-label') + ' Press ' + sw.map((p, i) => `${i + 1} for ${p.l}`).join(', ') + '.'); cv.addEventListener('keydown', e => { const p = sw[+e.key - 1]; if (p) { flip(v, p); e.stopPropagation(); } }); }
}
const see = new IntersectionObserver(l => l.forEach(e => { const v = views.find(v => v.cv === e.target); if (v) v.on = e.isIntersecting; }), { rootMargin: '80px' });
const size = new ResizeObserver(l => l.forEach(e => { const v = views.find(v => v.cv === e.target); if (v) draw(v); }));
let last = 0; const loop = t => { const dt = Math.min(100, t - last); if (dt > 24) { last = t; if (!set.still) Paint.phase += dt * .05; const k = 1 - Math.exp(-dt / 90);
  for (const v of views) if (v.on) { v.acc += dt / 1000 * (v.doc.speed || 20); while (v.acc > 1) { v.acc--; step(v); } for (let i = 0; i < v.live.length; i++) v.glow[i] += (v.live[i] - v.glow[i]) * k; draw(v); } } requestAnimationFrame(loop); };

/* ---- transistor drawings ---- */
function cmos(el) {
  const two = el.dataset.cmos === 'nand', on = [0, 1];
  const wire = (d, v) => `<path d="${d}" fill="none" stroke="${v === 1 ? '#44F5BB' : v === 0 ? '#4A6FB5' : '#5D6980'}" stroke-width="${v === 1 ? 6 : 4}" stroke-linejoin="round" stroke-linecap="round" ${v < 0 ? 'stroke-dasharray="8 8"' : ''}/>`;
  const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" fill="#C3CBD2" font-family="Jost" font-size="17" ${o}>${s}</text>`;
  const fet = (x, y, name, shut) => `<g><rect x="${x - 34}" y="${y - 32}" width="68" height="64" rx="4" fill="#1F2430" stroke="${shut ? '#2EC4C4' : '#36415A'}" stroke-width="2"/><path d="M${x} ${y - 32}v14M${x} ${y + 32}v-14M${x} ${y + 18}L${shut ? x : x + 20} ${shut ? y - 18 : y - 12}" stroke="${shut ? '#2EC4C4' : '#8A96AC'}" stroke-width="5" stroke-linecap="round" fill="none"/>${T(x + 44, y + 6, name + (shut ? ', joined' : ', open'))}</g>`;
  const sw = (i, x, y) => `<g role="button" tabindex="0" data-i="${i}" aria-label="Input ${'AB'[i]} is ${on[i]}"><rect x="${x}" y="${y - 22}" width="88" height="44" rx="5" fill="#1F2430" stroke="#5D6980"/><rect x="${x + 50}" y="${y - 16}" width="26" height="32" rx="4" fill="#0C1013"/><rect x="${x + 53}" y="${on[i] ? y - 14 : y - 1}" width="20" height="15" rx="3" fill="${on[i] ? '#44F5BB' : '#8A96AC'}"/><text x="${x + 24}" y="${y + 7}" text-anchor="middle" fill="#EEF1F3" font-family="Jost" font-weight="600" font-size="19">${'AB'[i]}</text></g>`;
  const rail = (y, t, c) => `<path d="M170 ${y}H${two ? 660 : 480}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>${T(170, y - 14, t)}`, lamp = (x, y, v) => `<circle cx="${x}" cy="${y}" r="20" fill="${v ? '#44F5BB' : '#123A2F'}" stroke="#5D6980" stroke-width="3"/>${T(x, y + 46, `Y is ${v}`, 'text-anchor="middle"')}`;
  const paint = () => { const [a, b] = on; let s; if (!two) { const y = +!a; s = `<svg viewBox="0 0 640 400">${rail(44, 'Supply, 1', '#D9824B')}${rail(364, 'Ground, 0', '#5D6980')}${wire('M340 48V88', 1)}${wire('M340 152V256', y)}${wire('M340 320V360', 0)}${wire('M340 204H540', y)}${wire('M98 204H250V120H306M250 204V288H306', a)}${fet(340, 120, 'PMOS', !a)}${fet(340, 288, 'NMOS', !!a)}${sw(0, 10, 204)}${lamp(560, 204, y)}</svg>`; }
    else { const y = +!(a && b), mid = b ? 0 : a ? y : -1; s = `<svg viewBox="0 0 820 520">${rail(44, 'Supply, 1', '#D9824B')}${rail(484, 'Ground, 0', '#5D6980')}${wire('M340 48V88M560 48V88', 1)}${wire('M340 152V204M560 152V204H340M340 204V232M560 204H720', y)}${wire('M340 296V368', mid)}${wire('M340 432V480', 0)}${wire('M98 180H250V120H306M250 180V264H306', a)}${wire('M98 400H200V340H498V120H526M200 400H306', b)}${fet(340, 120, 'PMOS', !a)}${fet(560, 120, 'PMOS', !b)}${fet(340, 264, 'NMOS', !!a)}${fet(340, 400, 'NMOS', !!b)}${sw(0, 10, 180)}${sw(1, 10, 400)}${lamp(742, 204, y)}</svg>`; }
    const f = el.contains(document.activeElement) ? document.activeElement.dataset.i : null; el.innerHTML = s; el.querySelectorAll('g[role]').forEach(g => { const go = () => { on[g.dataset.i] ^= 1; paint(); }; g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); if (f === g.dataset.i) g.focus(); }); };
  if (!two) on[0] = 0; paint();
}

/* ---- pages: links load in place, so the contents list and search stay put ---- */
const key = url => new URL(url, location.href).href.split(/[?#]/)[0].slice(root.href.length) || 'index.html';
const slug = k => 'p-' + k.replace(/\.html$/, '').replace(/\//g, '-'), pages = [...document.querySelectorAll('#tree a')];
for (const a of document.querySelectorAll('#nav a, .brand')) a.href = new URL(a.getAttribute('href'), location.href).href;
let here = key(location.href), seen = new Set(store.get('tapeout-manual-read') || []); const trail = [];
const dots = () => pages.forEach(a => a.classList.toggle('read', seen.has(a.dataset.url)));
function show(hash) {
  const t = hash && document.getElementById(decodeURIComponent(hash)); if (t) { t.scrollIntoView(); $('#main').scrollLeft = 0; } else $('#main').scrollTop = 0;
}
function wake() { // a page has just arrived
  views.forEach(v => { see.unobserve(v.cv); size.unobserve(v.cv); }); views = [];
  document.querySelectorAll('canvas[data-board]').forEach(c => { try { play(c); } catch (e) { console.error(c.dataset.board, e); } }); document.querySelectorAll('.cmos').forEach(cmos); document.querySelectorAll('.try').forEach(b => { b.hidden = !game; });
  pages.forEach(a => { const on = a.dataset.url === here; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const on = $('#tree a[aria-current]'), t = $('#tree'); if (on && (on.offsetTop < t.scrollTop + t.offsetTop || on.offsetTop > t.scrollTop + t.offsetTop + t.clientHeight - 60)) t.scrollTop = on.offsetTop - t.offsetTop - t.clientHeight / 2;
  if (pages.some(a => a.dataset.url === here)) { seen.add(here); dots(); store.set('tapeout-manual-read', [...seen]); tell({ type: 'page', page: here, title: $('article h1')?.textContent || '', read: [...seen], back: trail.length > 0 }); }
  $('#now').textContent = $('article h1')?.textContent || ''; $('#back').hidden = !game || !trail.length; spy();
}
async function go(url, how) {
  const to = new URL(url, location.href), k = key(to), hash = to.hash.slice(1); $('#open').setAttribute('aria-expanded', 'false'); document.body.classList.remove('contents');
  if (k !== here) {
    let doc; try { const r = await fetch(new URL(k, root)); if (!r.ok) throw 0; doc = new DOMParser().parseFromString(await r.text(), 'text/html'); if (!doc.querySelector('#view')) throw 0; } catch { location.href = to.href; return; }
    if (how !== 'back') trail.push([here, $('#main').scrollTop]); here = k;
    // Links inside a page are written from where that page lives.
    const from = new URL(k, root); doc.querySelectorAll('#view a[href], #view img[src]').forEach(e => { const n = e.tagName === 'IMG' ? 'src' : 'href'; e.setAttribute(n, new URL(e.getAttribute(n), from).href); });
    $('#view').replaceChildren(...doc.querySelector('#view').childNodes); $('#toc').replaceChildren(...doc.querySelector('#toc').childNodes); document.title = doc.title; wake(); $('#main').focus({ preventScroll: true });
    const side = how === 'back' ? -1 : 1; move($('#view'), { transform: `translateX(${70 * side}px)` }, { transform: 'none' }, 170); move($('#toc'), { transform: `translateX(${30 * side}px)` }, { transform: 'none' }, 170);
  }
  if (how !== 'pop' && !game) try { if (window === top) history.pushState(null, '', to.href); else history.replaceState(null, '', '#' + slug(k)); } catch { /* the frame keeps its address */ }
  show(hash);
}
function back() { const p = trail.pop(); if (p) go(new URL(p[0], root), 'back').then(() => { $('#main').scrollTop = p[1]; tell({ type: 'back', back: trail.length > 0 }); }); }
addEventListener('popstate', () => { if (window === top) go(location.href, 'pop'); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-try]'); if (b) return tell({ type: 'try', board: b.dataset.try, doc: framed ? BOARDS[b.dataset.try]() : undefined });
  const a = e.target.closest('a[href]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; const u = new URL(a.href);
  if (!u.href.startsWith(root.href)) { if (game) { e.preventDefault(); tell({ type: 'link', url: u.href }); } return; }
  if (!/(\.html|\/)$/.test(u.pathname)) return; e.preventDefault(); if (a.getAttribute('href')[0] === '#') return show(a.getAttribute('href').slice(1)); go(u.href);
});
$('#back').onclick = back;
$('#open').onclick = () => { const on = document.body.classList.toggle('contents'); $('#open').setAttribute('aria-expanded', on); };

/* ---- on this page ---- */
function spy() { const l = [...document.querySelectorAll('#toc a')]; if (!l.length) return; const y = $('#main').getBoundingClientRect().top + 90; let n = null; for (const a of l) { const h = document.getElementById(decodeURIComponent(a.hash.slice(1))); if (h && h.getBoundingClientRect().top < y) n = a; } l.forEach(a => a.classList.toggle('here', a === n)); }
$('#main').addEventListener('scroll', spy, { passive: true });

/* ---- search ---- */
const esc = t => t.replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';'), q = $('#q');
function find(text) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean); if (!words.length) return [];
  return MANUAL_SEARCH.map(([url, page, head, body, also = '']) => { const p = page.toLowerCase(), h = head.toLowerCase(), b = body.toLowerCase(); let n = 0; for (const w of words) { const s = (h === w ? 60 : h.split(/\W+/).includes(w) ? 30 : h.includes(w) ? 14 : 0) + (also.split(' ').includes(w) ? 20 : also.includes(w) ? 6 : 0) + (p.includes(w) ? 8 : 0) + (new RegExp('\\b' + w.replace(/\W/g, '\\$&')).test(b) ? 5 : b.includes(w) ? 2 : 0); if (!s) return null; n += s; } if (h.includes(text.toLowerCase()) || also.includes(text.trim().toLowerCase())) n += 20; return { url, page, head, body, n }; }).filter(Boolean).sort((a, b) => b.n - a.n).slice(0, 20);
}
function hits() {
  const text = q.value.trim(), box = $('#hits'), on = !!text; if (on && box.hidden) move(box, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }, 130); $('#tree').hidden = on; box.hidden = !on; if (!on) return; const l = find(text), words = text.toLowerCase().split(/\s+/), mark = t => esc(t).replace(new RegExp('(' + words.map(w => esc(w).replace(/[^\w&#;]/g, '\\$&')).join('|') + ')', 'gi'), '<mark>$1</mark>');
  box.innerHTML = l.length ? l.map(r => { const i = Math.max(0, r.body.toLowerCase().indexOf(words[0]) - 30), s = i ? r.body.indexOf(' ', i) + 1 : 0; return `<a href="${new URL(r.url, root).href}"><b>${mark(r.head || r.page)}</b>${r.head && r.head !== r.page ? esc(r.page) + '. ' : ''}${mark(r.body.length > s + 90 ? r.body.slice(s, s + 90).replace(/\s+\S*$/, '') : r.body.slice(s))}</a>`; }).join('') : '<p>Nothing matches. Try a part name, such as MUX, or a word from the screen.</p>';
}
q.addEventListener('input', hits); q.addEventListener('search', hits);
q.addEventListener('keydown', e => { if (e.key === 'Enter') { $('#hits a')?.click(); } else if (e.key === 'ArrowDown') { e.preventDefault(); $('#hits a')?.focus(); } else if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = ''; hits(); } });
$('#hits').addEventListener('keydown', e => { const d = { ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling' }[e.key]; if (d) { e.preventDefault(); (document.activeElement[d] || q).focus(); } });
addEventListener('keydown', e => { if (e.target.closest?.('input') && e.key !== 'Escape' && !(e.altKey && e.key === 'ArrowLeft')) return; if (game && e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); return back(); } if (e.key === '/') { e.preventDefault(); document.body.classList.add('contents'); q.focus(); } else if (e.key === 'Escape') tell({ type: 'close' }); });

/* ---- what the game may ask ---- */
window.tapeout = { receive(text) { const m = typeof text === 'string' ? JSON.parse(text) : text;
  if (m.type === 'go') go(new URL(m.page, root)); else if (m.type === 'back') back(); else if (m.type === 'search') { document.body.classList.add('contents'); q.value = m.text || ''; hits(); q.focus(); }
  else if (m.type === 'settings') { if (m.still !== undefined) { set.requested = m.still; set.still = m.still || calm.matches; if (set.still) document.getAnimations().forEach(a => a.finish()); } if (LOOKS[m.look]) set.look = m.look; if (m.scale) document.documentElement.style.zoom = m.scale; if (m.read) { seen = new Set(m.read); seen.add(here); dots(); } } } };
addEventListener('message', e => { if (framed && e.source === parent && e.data?.tapeout) tapeout.receive(e.data.tapeout); });

const start = pages.find(a => location.hash === '#' + slug(a.dataset.url)); Promise.all(['700 14px "JetBrains Mono"', '16px "Permanent Marker"', '600 16px Jost'].map(f => document.fonts.load(f).catch(() => 0))).then(() => { requestAnimationFrame(loop); });
dots(); wake(); tell({ type: 'ready' }); if (start) go(start.href, 'pop'); else if (location.hash) show(location.hash.slice(1));
}
