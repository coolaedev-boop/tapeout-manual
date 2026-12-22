// Tape logic: the whole simulator. No DOM in here, so node can test it.
// Signal tape and ribbon carry bits. Gate tape does the logic: tape on its flat side is an
// input, tape on its toothed side is an output. AND, OR and XOR combine everything on them.
// NOT, BUF, TRI and REG work on each wire separately, and TRI and REG are controlled from their end.
(function (root) {
const TOUCH = 9, PAD = 26, PIN = 12, GRIP = 12;
const COMBINE = ['and', 'or', 'xor'], EACH = ['not', 'buf', 'tri', 'reg'];
const each = t => EACH.includes(t), gate = t => COMBINE.includes(t) || each(t), ended = t => t === 'tri' || t === 'reg';
const solid = t => t === 'air' || t === 'power' || t === 'clock' || t === 'ticker'; // never cut by a gate
const gname = s => s.neg && COMBINE.includes(s.t) ? { and: 'NAND', or: 'NOR', xor: 'XNOR' }[s.t] : s.t.toUpperCase();
// Which way the teeth point: right or down, unless flipped. +1 is the strip's own normal.
const outSide = s => { const dx = s.x2 - s.x1, dy = s.y2 - s.y1; return (Math.abs(dy) >= Math.abs(dx) ? -Math.sign(dy) : Math.sign(dx)) * (s.flip ? -1 : 1); };
// Wide ribbon packs its lanes tighter, so 64 bits still fit on a board.
const pitch = w => w <= 4 ? 12 : w <= 8 ? 8 : w <= 16 ? 5 : w <= 32 ? 3.5 : 2.5;
const half = w => (w - 1) / 2 * pitch(w);
const ends = s => [{ x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 }];
const len = s => Math.hypot(s.x2 - s.x1, s.y2 - s.y1) || 1;
const off = (w, i) => (i - (w - 1) / 2) * pitch(w);

function near(p, s) {
  const dx = s.x2 - s.x1, dy = s.y2 - s.y1, l = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - s.x1) * dx + (p.y - s.y1) * dy) / l));
  const x = s.x1 + t * dx, y = s.y1 + t * dy;
  return { t, x, y, d: Math.hypot(p.x - x, p.y - y) };
}
const side = (s, p) => ((p.y - s.y1) * (s.x2 - s.x1) - (p.x - s.x1) * (s.y2 - s.y1)) / len(s);
const along = (s, p) => ((p.x - s.x1) * (s.x2 - s.x1) + (p.y - s.y1) * (s.y2 - s.y1)) / len(s);
// First lane of o that a strip of width w covers when it lands at p.
const laneOf = (o, p, w = 1) => Math.max(0, Math.min(o.w - w, Math.round(side(o, p) / pitch(o.w) + (o.w - w) / 2)));
function lane(s, i) { // centre line of one lane
  const L = len(s), nx = -(s.y2 - s.y1) / L * off(s.w, i), ny = (s.x2 - s.x1) / L * off(s.w, i);
  return { x1: s.x1 + nx, y1: s.y1 + ny, x2: s.x2 + nx, y2: s.y2 + ny };
}
function meet(a, b) {
  const rx = a.x2 - a.x1, ry = a.y2 - a.y1, sx = b.x2 - b.x1, sy = b.y2 - b.y1, k = rx * sy - ry * sx;
  if (Math.abs(k) < 1e-6) return null;
  const t = ((b.x1 - a.x1) * sy - (b.y1 - a.y1) * sx) / k, u = ((b.x1 - a.x1) * ry - (b.y1 - a.y1) * rx) / k;
  return { t, u, x: a.x1 + t * rx, y: a.y1 + t * ry };
}
const lands = (p, s) => near(p, s).d < TOUCH + half(s.w);

// Pins spread along the edge they sit on.
function layout(list, minW, minH, step = 40) {
  const need = w => Math.ceil((w * pitch(w) + 24) / 20) * 20, at = { L: [], R: [], T: [], B: [] }, sum = l => l.reduce((n, p) => n + need(p.w), 0), up = (v, s) => Math.ceil(v / s) * s;
  for (const p of list) at[p.side || 'L'].push(p);
  const w = up(Math.max(minW, sum(at.T) + 20, sum(at.B) + 20), step), h = up(Math.max(minH, sum(at.L), sum(at.R)), step), pins = [];
  for (const k in at) {
    const v = k === 'L' || k === 'R'; let c = Math.floor(((v ? h : w) - sum(at[k])) / 40) * 20;
    for (const p of at[k]) { const n = need(p.w), q = c + n / 2; c += n; pins.push({ id: p.id, name: p.name, w: p.w, side: k, dir: p.dir, x: v ? (k === 'L' ? 0 : w) : q, y: v ? q : (k === 'T' ? 0 : h) }); }
  }
  return { w, h, pins };
}
const keep = (m, v) => Object.defineProperty(m, '_shape', { value: v, configurable: true, enumerable: false })._shape;
function shape(m) { // a module's ports become its chip's pins
  if (m._shape) return m._shape;
  const l = m.pads.filter(p => p.k === 'port').map(p => ({ id: p.id, name: p.l, w: p.w, side: p.side || 'L', dir: p.dir, x: p.x, y: p.y })).sort((a, b) => a.side === 'L' || a.side === 'R' ? a.y - b.y : a.x - b.x);
  const face = m.strips.some(s => s.t === 'glow'), big = m.v >= 3, s = layout(l, Math.max(face ? 200 : big ? 180 : 120, m.name.length * (big ? 14 : 11) + 60), face ? 200 : big ? 120 : 80);
  return keep(m, { ...s, face });
}

// ---- stock parts: MUX, memory, displays and the rest ----
// make(params) lists pins as [name, width, side, dir]. tick(x) reads pins and drives outputs, once per tick.
const I = (n, w, s = 'L') => [n, w, s, 'in'], O = (n, w, s = 'R') => [n, w, s, 'out'];
const STOCK = {
  mux: { name: 'MUX', p: [1], make: ([w]) => ({ pins: [I('A', w), I('B', w), I('S', 1, 'B'), O('Y', w)], size: [120, 140] }), tick: x => x.out('Y', x.in(x.in('S') ? 'B' : 'A')) },
  split: { name: 'SPLIT', p: [4], make: ([w]) => ({ pins: [['D', w, 'L', 'io'], ...Array.from({ length: Math.min(w, 16) }, (_, i) => w > 16 ? [i * (w / 16) + '', w / 16, 'R', 'io'] : [i + '', 1, 'R', 'io'])].slice(0, w > 16 ? 17 : w + 1), size: [100, 80] }) },
  rom: { name: 'ROM', p: [8, 16], mem: 1, make: ([a, d]) => ({ pins: [I('A', a), O('Q', d)], size: [Math.max(200, d * 12 + 110), 220] }), tick: x => x.out('Q', x.mem.data[x.in('A')]) },
  ram: { name: 'RAM', p: [8, 8], mem: 1, make: ([a, d]) => ({ pins: [I('A', a), I('D', d), I('W', 1), I('CK', 1, 'B'), O('Q', d)], size: [240, 200] }), tick: x => { if (x.rise('CK') && x.in('W')) x.write(x.in('A'), x.in('D')); x.out('Q', x.mem.data[x.in('A')]); } },
  regs: { name: 'REGFILE', p: [4, 8], mem: 1, make: ([a, d]) => ({ pins: [I('A1', a), I('A2', a), I('AW', a), I('D', d), I('W', 1), I('CK', 1, 'B'), O('Q1', d), O('Q2', d)], size: [240, 240] }), tick: x => { if (x.rise('CK') && x.in('W')) x.write(x.in('AW'), x.in('D')); x.out('Q1', x.mem.data[x.in('A1')]); x.out('Q2', x.mem.data[x.in('A2')]); } },
  frame: { name: 'SCREEN', p: [64], mem: 1, make: ([n]) => ({ a: 2 * Math.log2(n), d: n > 64 ? 16 : 8, pins: [I('A', 2 * Math.log2(n)), I('D', n > 64 ? 16 : 8), I('W', 1), I('CK', 1, 'B')], size: n > 128 ? [400, 420] : n > 64 ? [320, 340] : [260, 280] }), tick: x => { if (x.rise('CK') && x.in('W')) x.write(x.in('A'), x.in('D')); } },
  seg: { name: '7-SEG', p: [4], make: ([w]) => ({ pins: [I('D', w)], size: [Math.max(100, Math.ceil(w / 4) * 52 + 48), 120] }) },
  matrix: { name: '8x8 MATRIX', p: [64], make: () => ({ pins: [I('D', 64)], size: [220, 220] }) },
  crt: { name: 'ASCII CRT', p: [8], make: () => ({ pins: [I('D', 8)], size: [160, 160] }) },
  keys: { name: 'KEYBOARD', p: [8], make: () => ({ pins: [O('K', 8), O('HIT', 1)], size: [260, 120] }), tick: x => { x.out('K', x.c.v || 0); x.out('HIT', x.c.v ? 1 : 0); } },
  toggle: { name: 'TOGGLE', p: [], state: 1, make: () => ({ pins: [I('T', 1), O('Q', 1)], size: [120, 80] }), tick: x => { let q = x.state(); if (x.rise('T')) q ^= 1; x.state(q); x.out('Q', q); } },
  div: { name: 'CLOCK DIV', p: [4], state: 14, make: () => ({ pins: [I('CK', 1), O('Q', 1)], size: [140, 80] }), tick: x => { let s = x.state(); if (x.rise('CK')) { let n = (s >> 1) + 1, q = s & 1; if (n >= x.p[0]) { n = 0; q ^= 1; } s = n << 1 | q; } x.state(s); x.out('Q', s & 1); } },
  rand: { name: 'RANDOM', p: [4], state: 16, make: ([w]) => ({ pins: [I('CK', 1), O('Q', w)], size: [120, 80] }), tick: x => { let s = x.state(); if (x.rise('CK')) { s ||= x.c.seed || 44257; for (let i = 0; i < 5; i++) s = s >> 1 ^ (s & 1 ? 0xB400 : 0); } x.state(s); x.out('Q', s); } }
};
const stockCache = {};
function def(doc, id) { // a chip's module, whether the player made it or it came in the box
  if (id[0] !== '@') return doc.mods[id]; if (stockCache[id]) return stockCache[id];
  const [k, a] = id.slice(1).split(':'), T = STOCK[k], p = a ? a.split(',').map(Number) : T.p, q = T.make(p), m = { name: T.name, stock: k, p, mem: T.mem && { a: q.a || p[0], d: q.d || p[1] }, strips: [], pads: [], chips: [], notes: [] };
  keep(m, { ...layout(q.pins.map(([name, w, side, dir]) => ({ id: name, name, w, side, dir })), ...q.size, 20), face: false }); return stockCache[id] = m;
}
// ROM and RAM contents are typed as hex words, or as text in quotes.
function words(s, d) { s = (s || '').trim(); return s[0] === '"' ? [...s.replace(/^"|"$/g, '')].map(c => c.charCodeAt(0) & 255) : s.split(/[\s,]+/).filter(Boolean).map(v => (parseInt(v, 16) || 0) % 2 ** d); }
const uses = (doc, id, target, d = 0) => id === target || id[0] !== '@' && d < 20 && doc.mods[id].chips.some(c => uses(doc, c.def, target, d + 1));

// Flatten every chip, cut tape where a gate sits on it, then merge whatever touches.
// A gate reads every tape on its flat side and drives every tape on its toothed side.
function compile(doc, rootId) {
  let n = 0; const links = [], raw = [], gates = [], feeds = [], stock = [], mems = []; let slots = 0;
  const build = (id, depth, path) => {
    const air = {}, m = def(doc, id), sc = { m, strips: new Map(), pads: new Map(), chips: new Map(), gates: [] }, G = m.strips.filter(s => gate(s.t)), wires = m.strips.filter(s => !gate(s.t));
    const held = new Map(G.map(g => [g, new Map()])); // gate -> strip -> how it is attached
    for (const s of wires) {
      const cuts = [];
      for (const g of G) {
        const on = ends(s).map(p => near(p, g).d < GRIP + half(1)), o = outSide(g), way = p => side(g, p) * o > 0 ? 'out' : 'in';
        if (on[0] && on[1]) continue;
        if (on[0] || on[1]) { const e = on[1] ? 1 : 0, far = ends(s)[1 - e], q = along(g, far), past = Math.max(-q, q - len(g)), dir = ended(g.t) && past > Math.abs(side(g, far)) ? 'ctl' : way(far); held.get(g).set(s, { e, dir }); continue; }
        if (solid(s.t)) continue;
        const h = meet(s, g), x = (GRIP + half(s.w)) / len(g); if (!h || h.t <= 0 || h.t >= 1 || h.u < -x || h.u > 1 + x) continue;
        const a = way(ends(s)[0]), c = { ...h, by: g, a }; cuts.push(c); held.get(g).set(s, { cut: c });
      }
      cuts.sort((a, b) => a.t - b.t);
      if (s.t === 'air') { const k = s.name || s.ch || 1, o = air[k] ||= { first: n, w: s.w }; for (let l = 0; l < Math.min(o.w, s.w); l++) links.push([o.first + l, n + l]); if (s.w > o.w) air[k] = { first: n, w: s.w }; }
      if (s.t === 'power' || s.t === 'clock') feeds.push({ p: { k: s.t, w: s.w, n: s.ms ? Math.max(2, Math.round(s.ms / 1000 * (doc.speed || 20))) : s.n || 10 }, b: n });
      sc.strips.set(s, { first: n, cuts }); n += (cuts.length + 1) * s.w;
    }
    for (const p of m.pads) { if (p.k === 'probe') continue; sc.pads.set(p, n); n += p.w || 1; }
    for (const c of m.chips) if (depth < 20) sc.chips.set(c, build(c.def, depth + 1, path + c.id + '.'));
    if (m.stock) { // a stock part has bare pins and a tick function
      const T = STOCK[m.stock], pins = {}; for (const p of shape(m).pins) { pins[p.id] = [n, p.w]; n += p.w; } sc.port = i => pins[i][0];
      if (m.stock === 'split') { let l = 0; for (const p of shape(m).pins) if (p.id !== 'D') for (let i = 0; i < p.w; i++) links.push([pins.D[0] + l++, pins[p.id][0] + i]); }
      if (T.tick) { const q = { T, m, pins, c: null, st: n, pre: n + (T.state || 0), id: path }; n += (T.state || 0) + 1; slots += (T.state || 0) + 1; sc.slots = [q.st, (T.state || 0) + 1]; stock.push(q); sc.part = q; if (m.mem) { q.mem = { key: path, a: m.mem.a, d: m.mem.d, ver: 0, data: null }; mems.push(q.mem); } }
      return sc;
    }
    const at = sc.at = (s, t, l) => { const r = sc.strips.get(s); return r.first + r.cuts.filter(c => c.t < t).length * s.w + l; };
    const seg = (s, h, dir) => { const r = sc.strips.get(s); return h.cut ? r.first + (r.cuts.indexOf(h.cut) + (h.cut.a === dir ? 0 : 1)) * s.w : h.dir === dir ? at(s, h.e, 0) : -1; };
    for (const g of G) {
      const ins = [], outs = [], dots = [];
      const ctl = [], T = each(g.t);
      for (const [s, h] of held.get(g)) for (const dir of ['in', 'out', 'ctl']) { const b = seg(s, h, dir); if (b < 0 || dir === 'ctl' && h.cut) continue; const u = h.cut ? h.cut.u : near(ends(s)[h.e], g).t; (dir === 'in' ? ins : dir === 'out' ? outs : ctl).push({ b, w: s.w, u }); dots.push({ s, dir, b, u, w: s.w }); }
      if (T) { // one wire in, one wire out, side by side
        const cells = []; for (const q of outs) { const i = ins.reduce((a, b) => !a || Math.abs(b.u - q.u) < Math.abs(a.u - q.u) ? b : a, null); if (!i) continue;
          for (let l = 0; l < q.w; l++) { if (i.w > 1 && l >= i.w) break; const op = { g, ins: [i.b + (i.w === 1 ? 0 : l)], ctl: ended(g.t) ? ctl.map(c => c.b) : null, out: q.b + l }; if (g.t === 'reg') { op.q = n++; op.pre = n++; slots += 2; } raw.push(op); cells.push(op); } }
        const f = n++; slots++; sc.strips.set(g, { first: f, cuts: [], base: outs[0] ? outs[0].b : f, W: outs[0] ? outs[0].w : 1, outs: outs.flatMap(q => Array.from({ length: q.w }, (_, l) => q.b + l)), dots, cells, ctl }); gates.push(sc.strips.get(g)); sc.gates.push(g); continue;
      }
      const W = ins.reduce((v, q) => Math.max(v, q.w), 1), first = n++, base = W > 1 ? n : first; if (W > 1) n += W;
      sc.strips.set(g, { first, cuts: [], base, W, dots });
      const all = ins.flatMap(q => Array.from({ length: q.w }, (_, l) => q.b + l)); raw.push({ g, ins: all, out: first });
      if (W > 1) for (let l = 0; l < W; l++) raw.push({ g, ins: ins.filter(q => q.w === 1 || l < q.w).map(q => q.b + (q.w === 1 ? 0 : l)), out: base + l });
      // a one-signal output combines everything, a bus output works lane by lane
      for (const q of outs) for (let l = 0; l < q.w; l++) if (q.w === 1 || W === 1) links.push([q.b + l, first]); else if (l < W) links.push([q.b + l, base + l]);
      sc.strips.get(g).outs = Array.from({ length: W }, (_, i) => base + i); gates.push(sc.strips.get(g)); sc.gates.push(g);
    }
    for (const s of wires) if (s.t === 'ticker') { // ticker tape only listens: it prints whatever its first end sits on
      const r = sc.strips.get(s); for (const p of ends(s)) { if (r.src) break; const o = wires.filter(o => o !== s && o.t !== 'ticker' && lands(p, o)).sort((a, b) => b.w - a.w)[0]; r.end = p.x === s.x2 && p.y === s.y2;
        if (o) r.src = [at(o, near(p, o).t, 0), o.w]; else for (const [q, b] of sc.pads) if (Math.hypot(q.x - p.x, q.y - p.y) < PAD) r.src = [b, q.w || 1];
        if (!r.src) for (const [c, sub] of sc.chips) for (const q of shape(sub.m).pins) if (Math.hypot(c.x + q.x - p.x, c.y + q.y - p.y) < PIN + half(q.w)) r.src = [sub.port(q.id), q.w]; }
    } else ends(s).forEach((p, e) => {
      const grip = G.filter(g => held.get(g).get(s)?.e === e);
      for (const o of wires) {
        if (o === s || o.t === 'ticker' || !lands(p, o)) continue;
        // tape meeting on top of a gate only joins tape on its own side
        let t = near(p, o).t, no = 0; for (const g of grip) { const h = held.get(g).get(o), d = held.get(g).get(s).dir; if (!h) continue; if (h.cut) t = h.cut.t + (h.cut.a === d ? -1e-6 : 1e-6); else if (h.dir !== d) no = 1; } if (no) continue;
        if (s.w === o.w) for (let l = 0; l < s.w; l++) links.push([at(s, e, l), at(o, t, l)]);
        else if (s.w === 1) links.push([at(s, e, 0), at(o, t, laneOf(o, p))]);
        else if (s.w < o.w) { const f = laneOf(o, p, s.w); for (let l = 0; l < s.w; l++) links.push([at(s, e, l), at(o, t, f + l)]); } // narrow ribbon covers neighbouring lanes
      }
      const plug = (base, w) => { for (let l = 0; l < Math.max(s.w, w); l++) if (w === 1 ? l < s.w : s.w === 1 ? l === 0 : l < Math.min(s.w, w)) links.push([at(s, e, l), base + (w === 1 ? 0 : l)]); };
      for (const [q, base] of sc.pads) if (Math.hypot(q.x - p.x, q.y - p.y) < PAD) plug(base, q.w || 1);
      for (const [c, sub] of sc.chips) for (const q of shape(sub.m).pins) if (Math.hypot(c.x + q.x - p.x, c.y + q.y - p.y) < PIN) plug(sub.port(q.id), q.w);
    });
    sc.port = pid => { for (const [p, b] of sc.pads) if (p.id === pid) return b; };
    for (const [p, b] of sc.pads) if (p.k !== 'port' || depth === 0 && p.dir === 'in') feeds.push({ p, b });
    return sc;
  };
  const top = build(rootId, 0, ''), up = Array.from({ length: n }, (_, i) => i);
  const find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (const [a, b] of links) up[find(a)] = find(b);
  const g = new Int32Array(n).fill(-1), id = new Map();
  for (let i = 0; i < n; i++) { const r = find(i); if (!id.has(r)) id.set(r, id.size); g[i] = id.get(r); }
  const ops = raw.filter(q => q.ins.length).map(q => ({ t: q.g.t, neg: q.g.t === 'not' || !!q.g.neg, ins: q.ins.map(k => g[k]), out: g[q.out] }));
  const wired = raw.filter(q => q.ins.length); ops.forEach((o, i) => { const q = wired[i]; if (q.ctl) o.ctl = q.ctl.map(k => g[k]); if (q.q !== undefined) { o.q = g[q.q]; o.pre = g[q.pre]; } });
  const chipOf = (sc, p) => { for (const [c, sub] of sc.chips) { if (sub.part) sub.part.c = c; chipOf(sub); } }; chipOf(top);
  for (const q of stock) if (q.mem) load(q);
  return { top, g, n: id.size, nets: id.size - slots, gates, ops, feeds, stock, mems };
}
function load(q) { const d = q.mem.data = new Uint32Array(2 ** q.mem.a); (q.mem.src = q.c.data || '', words(q.c.data, q.mem.d)).slice(0, d.length).forEach((v, i) => d[i] = v); q.mem.ver++; }
const undoWrites = log => { for (let i = log.length; i--;) { const [m, a, was] = log[i]; m.data[a] = was; m.ver++; } }, redoWrites = log => { for (const [m, a, , v] of log) { m.data[a] = v; m.ver++; } };
const work = (q, live) => { let c = 0; for (const i of q.ins) c += live[i]; return (q.t === 'and' ? c === q.ins.length : q.t === 'xor' ? c % 2 === 1 : c > 0) !== q.neg; };
const lit = (net, live, r) => r.outs.some(b => live[net.g[b]]);
const bit = (p, i, t) => p.k === 'battery' || p.k === 'power' ? 1 : p.k === 'dip' ? +(p.b?.[i] === '1') : p.k === 'clock' ? Math.floor(t / (p.n / 2)) % 2 : p.k === 'number' || p.k === 'port' && p.w > 1 ? (p.v || 0) >> i & 1 : p.on ? 1 : 0;
function step(net, live, t = 0, log) { // every gate and every stock part takes one tick
  const out = new Uint8Array(net.n), g = net.g;
  for (const { p, b } of net.feeds) for (let i = 0; i < (p.w || 1); i++) if (bit(p, i, t)) out[g[b + i]] = 1;
  for (const q of net.ops) {
    if (q.t === 'reg') { const c = q.ctl.some(k => live[k]), v = c && !live[q.pre] ? live[q.ins[0]] : live[q.q]; out[q.pre] = +c; out[q.q] = v; if (v) out[q.out] = 1; }
    else if (q.t === 'tri') { if (live[q.ins[0]] && q.ctl.some(k => live[k])) out[q.out] = 1; }
    else if (work(q, live)) out[q.out] = 1;
  }
  for (const q of net.stock) { let ck = 0;
    const get = (b, w) => { let v = 0; for (let i = 0; i < w; i++) if (live[g[b + i]]) v += 2 ** i; return v; }, put = (b, w, v) => { for (let i = 0; i < w; i++) if (v / 2 ** i & 1) out[g[b + i]] = 1; };
    q.T.tick({ c: q.c, p: q.m.p, mem: q.mem, in: n => get(...q.pins[n]), out: (n, v) => put(...q.pins[n], v), rise: n => { ck = live[g[q.pins[n][0]]]; return ck && !live[g[q.pre]]; }, state: v => v === undefined ? get(q.st, q.T.state) : put(q.st, q.T.state, v),
      write: (a, v) => { const was = q.mem.data[a]; if (was !== v) { q.mem.data[a] = v; q.mem.ver++; log?.push([q.mem, a, was, v]); } } });
    if (ck) out[g[q.pre]] = 1;
  }
  return out;
}
// Two TRI strips pushing different values onto one tape.
function clash(net, live) { const seen = new Map(); for (const q of net.ops) if (q.t === 'tri' && q.ctl.some(k => live[k])) { const v = live[q.ins[0]]; if (seen.has(q.out) && seen.get(q.out) !== v) return true; seen.set(q.out, v); } return false; }
const same = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
function settle(net, live, max = 400) { for (let i = 0; i < max; i++) { const nx = step(net, live); if (same(nx, live)) return { live, ticks: i }; live = nx; } return { live, ticks: -1 }; }
const read = (net, live, base, w) => { let v = 0; for (let i = 0; i < w; i++) if (live[net.g[base + i]]) v += 2 ** i; return v; }; // exact up to 52 bits
const hex = (net, live, base, w) => { let s = ''; for (let i = 0; i < w; i += 4) s = read(net, live, base + i, Math.min(4, w - i)).toString(16).toUpperCase() + s; return s; };

// Every input combination, on a private copy.
function table(doc, rootId, limit = 6) {
  const d = JSON.parse(JSON.stringify(doc)), m = d.mods[rootId];
  const ins = m.pads.filter(p => p.k === 'port' && p.dir === 'in' || p.k === 'switch'), outs = m.pads.filter(p => p.k === 'port' && p.dir === 'out');
  const bits = ins.reduce((n, p) => n + (p.w || 1), 0);
  if (!ins.length || bits > limit) return { ins, outs, rows: [], bits };
  const net = compile(d, rootId), rows = []; let depth = 0;
  for (let i = 0; i < 1 << bits; i++) {
    let k = bits; const a = ins.map(p => { k -= p.w || 1; const v = i >> k & (1 << (p.w || 1)) - 1; p.v = v; p.on = !!v; return v; });
    const r = settle(net, new Uint8Array(net.n)); depth = Math.max(depth, r.ticks);
    rows.push({ a, y: outs.map(p => read(net, r.live, net.top.pads.get(p), p.w || 1)), ok: r.ticks >= 0 });
  }
  return { ins, outs, rows, bits, depth };
}

// ---- parts, written as tape ----
let uid = 1; const nid = () => 'i' + (uid++).toString(36) + Math.random().toString(36).slice(2, 6);
const run = (t, w, ...pts) => pts.slice(1).map((p, i) => ({ id: nid(), t, w, x1: pts[i][0], y1: pts[i][1], x2: p[0], y2: p[1] }));
const pad = (k, x, y, o = {}) => ({ id: nid(), k, x, y, w: 1, ...o });
const port = (l, x, y, sd, dir, w = 1) => pad('port', x, y, { l, side: sd, dir, w });
const mod = (name, o = {}) => ({ name, v: 3, strips: [], pads: [], chips: [], notes: [], lid: '', ...o });
const chip = (def, x, y) => ({ id: nid(), def, x, y });
const pin = (doc, c, name) => { const q = shape(def(doc, c.def)).pins.find(p => p.name === name); return [c.x + q.x, c.y + q.y]; };

function library() {
  const S = (...p) => run('signal', 1, ...p), g = (t, x, a, b) => run(t, 1, [x, a], [x, b]), mods = {}, d = { mods };
  mods.half = mod('HALF ADDER', { std: 'Adds two bits', pads: [port('A', 20, 80, 'L', 'in'), port('B', 20, 140, 'L', 'in'), port('S', 440, 110, 'R', 'out'), port('C', 440, 290, 'R', 'out')],
    strips: [...S([20, 80], [220, 80]), ...S([20, 140], [220, 140]), ...g('xor', 220, 50, 170), ...S([220, 110], [440, 110]), ...S([140, 80], [140, 260], [220, 260]), ...S([80, 140], [80, 320], [220, 320]), ...g('and', 220, 230, 350), ...S([220, 290], [440, 290])] });
  { const h1 = chip('half', 140, 140), h2 = chip('half', 480, 140), p = (c, n) => pin(d, c, n), r2 = p(h2, 'C')[0] + 60;
    mods.full = mod('FULL ADDER', { std: 'Adds two bits and a carry', chips: [h1, h2], pads: [port('A', 20, p(h1, 'A')[1], 'L', 'in'), port('B', 20, p(h1, 'B')[1], 'L', 'in'), port('Ci', 440, 20, 'T', 'in'), port('S', r2 + 100, p(h2, 'S')[1], 'R', 'out'), port('Co', 720, 520, 'B', 'out')],
      strips: [...S([20, p(h1, 'A')[1]], p(h1, 'A')), ...S([20, p(h1, 'B')[1]], p(h1, 'B')), ...S(p(h1, 'S'), p(h2, 'A')), ...S([440, 20], [440, p(h2, 'B')[1]], p(h2, 'B')), ...S(p(h1, 'C'), [400, p(h1, 'C')[1]], [400, 380], [600, 380]), ...S(p(h2, 'C'), [r2, p(h2, 'C')[1]], [r2, 300], [440, 300], [440, 440], [600, 440]), ...g('or', 600, 350, 470), ...S(p(h2, 'S'), [r2 + 100, p(h2, 'S')[1]]), ...S([600, 410], [720, 410], [720, 520])] }); }
  mods.bit = mod('MEMORY BIT', { std: 'Set turns it on, Reset turns it off', pads: [port('Set', 20, 80, 'L', 'in'), port('Reset', 20, 230, 'L', 'in'), port('Q', 640, 170, 'R', 'out')],
    strips: [...S([20, 80], [200, 80]), ...g('or', 200, 50, 170), ...S([200, 110], [420, 110]), ...S([20, 230], [420, 230]), ...g('not', 300, 200, 260), ...g('and', 420, 80, 260), ...S([420, 170], [640, 170]), ...S([540, 170], [540, 0], [140, 0], [140, 140], [200, 140])] });
  { // one long strip of REG tape holds all four bits
    const m = mods.count = mod('COUNTER', { std: 'Counts up on every clock edge' }), hs = [0, 1, 2, 3].map(i => chip('half', 300, i * 220)), end = 3 * 220 + 160, q = run('bus', 4, [820, 0], [820, end + 60], [920, end + 60]), at = (i, n) => pin(d, hs[i], n); q.forEach(s => s.c = 'mint'); m.chips.push(...hs); m.strips.push(...q, ...run('reg', 1, [600, 0], [600, end]), ...run('signal', 1, [60, end + 60], [600, end + 60], [600, end]));
    hs.forEach((h, i) => { const a = at(i, 'A'), b = at(i, 'B'), s = at(i, 'S'), c = at(i, 'C'); m.strips.push(...S(s, [lane(q[0], i).x1, s[1]]), ...run('air', 1, [700, s[1]], [700, s[1] + 80]).map(x => ({ ...x, ch: i + 1 })), ...run('air', 1, [140, a[1]], a).map(x => ({ ...x, ch: i + 1 }))); m.strips.push(...(i ? [] : run('power', 1, [200, b[1]], b)));
      if (i < 3) { const n = at(i + 1, 'B'); m.strips.push(...S(c, [540, c[1]], [540, c[1] + 70], [250, c[1] + 70], [250, n[1]], n)); } });
    m.pads.push(port('CK', 60, end + 60, 'L', 'in'), port('Q', 920, end + 60, 'R', 'out', 4)); }
  return mods;
}
// Place a chip so that one of its pins sits exactly at x, y.
const seat = (d, m, id, name, x, y, o) => { const p = shape(def(d, id)).pins.find(p => p.name === name), c = { ...chip(id, x - p.x, y - p.y), ...o }; m.chips.push(c); return c; };
const blank = name => ({ v: 2, root: 'main', speed: 20, mods: { ...library(), main: mod(name) } });
// Boards saved before gate tape existed used bridge and cutter tape. Drop those strips.
function clean(d) {
  let gone = 0; const lib = library();
  for (const k in d.mods) { const m = d.mods[k], old = m.strips.filter(s => s.t === 'bridge' || s.t === 'cutter').length; if (old && lib[k] && m.std) { d.mods[k] = lib[k]; continue; } gone += old; m.strips = m.strips.filter(s => s.t !== 'bridge' && s.t !== 'cutter'); m.strips.forEach(s => { if (s.t === 'signal' && s.w > 1) s.t = 'bus'; }); }
  return gone;
}
const HEART = '0C30 1E78 3FFC 3FFC 3FFC 1FF8 0FF0 07E0 03C0 0180';
const EXAMPLES = {
  message: ['Message tape', 'Ticker tape prints whatever the punched tape says. Click holes in the ROM to change it.', () => {
    const d = blank('Message tape'), m = d.mods.main, r = (t, w, c, ...p) => m.strips.push(...run(t, w, ...p).map(s => c ? { ...s, c } : s)), n = (x, y, t) => m.notes.push({ id: nid(), x, y, t });
    m.pads.push(pad('switch', 60, 120, { l: 'RUN', on: true, v: 1 })); r('clock', 1, 0, [0, 40], [180, 40]); r('signal', 1, 'blue', [180, 40], [280, 40]); r('signal', 1, 'blue', [60, 120], [280, 120]); r('and', 1, 0, [280, 0], [280, 160]); r('signal', 1, 'blue', [280, 80], [380, 80]);
    const k = seat(d, m, 'count', 'CK', 380, 80), q = pin(d, k, 'Q'), rom = seat(d, m, '@rom:4,8', 'A', q[0] + 140, q[1], { data: '"TAPEOUT IS LIVE "' }); r('bus', 4, 'mint', q, [q[0] + 140, q[1]]); const o = pin(d, rom, 'Q'); r('bus', 8, 'mint', o, [o[0] + 200, o[1]]); seat(d, m, '@crt:8', 'D', o[0] + 200, o[1]);
    r('bus', 8, 'mint', [o[0] + 100, o[1]], [o[0] + 100, 340]); m.strips.push({ ...run('ticker', 1, [o[0] + 100, 340], [0, 340])[0], ascii: 1 }); m.strips.push(...run('ticker', 1, [340, 80], [340, 250])); n(20, 410, 'newest letter is on the right'); return d; }],
  tapes: ['Every tape', 'One of each. Flip A and B, or change the number.', () => {
    const d = blank('Every tape'), m = d.mods.main, r = (t, o, ...p) => m.strips.push(...run(t, o.w || 1, ...p).map(s => ({ ...s, ...o }))), n = (x, y, t) => m.notes.push({ id: nid(), x, y, t });
    m.pads.push(pad('switch', 200, 120, { l: 'A', on: true, v: 1 }), pad('switch', 200, 200, { l: 'B' }), pad('number', 1060, 330, { w: 4, v: 6, l: 'N' }));
    const c = { and: 'mint', or: 'yellow', xor: 'pink', not: 'orange' };
    r('signal', { c: 'blue' }, [200, 120], [300, 120], [300, 540]); r('signal', { c: 'violet' }, [200, 200], [360, 200]); r('signal', { c: 'violet' }, [360, 160], [360, 440]);
    ['and', 'or', 'xor', 'not'].forEach((t, i) => { const y = 120 + i * 140, o = t === 'not'; r('signal', { c: 'blue' }, [300, y], [520, y]); if (!o) r('signal', { c: 'violet' }, [360, y + 40], [520, y + 40]);
      r(t, {}, [520, y - 30], [520, y + (o ? 30 : 70)]); r('signal', { c: c[t] }, [520, y + (o ? 0 : 20)], [680, y + (o ? 0 : 20)]); r('glow', { c: c[t] }, [680, y + (o ? 0 : 20)], [820, y + (o ? 0 : 20)]); });
    r('clock', { n: 10 }, [1020, 140], [1160, 140]); r('air', { ch: 1 }, [1160, 140], [1300, 140]); r('air', { ch: 1 }, [1420, 140], [1560, 140]); r('glow', { c: 'red' }, [1560, 140], [1700, 140]); n(1030, 200, 'clock'); n(1210, 200, 'wireless, no tape in between');
    r('bus', { w: 4, c: 'blue' }, [1060, 330], [1440, 330]); const b = m.strips[m.strips.length - 1]; ['pink', 'violet', 'yellow', 'mint'].forEach((c, i) => { const y = 270 + i * 40, l = lane(b, i); r('signal', { c }, [1400, l.y1], [1560, y]); r('glow', { c }, [1560, y], [1700, y]); }); n(1130, 400, 'bus: 4 in one');
    r('power', {}, [1020, 500], [1200, 500]); r('signal', { c: 'red' }, [1200, 500], [1560, 500]); r('glow', { c: 'white' }, [1560, 500], [1700, 500]); n(1050, 470, 'power: always on');
    m.pads.push(pad('switch', 1060, 620, { l: 'D', on: true, v: 1 }), pad('switch', 1300, 760, { l: 'EN', on: true, v: 1 }), pad('button', 1460, 760, { l: 'CK' })); r('signal', { c: 'blue' }, [1060, 620], [1600, 620]); r('buf', {}, [1180, 580], [1180, 660]); r('tri', {}, [1300, 580], [1300, 660]); r('reg', {}, [1460, 580], [1460, 660]); r('signal', { c: 'orange' }, [1300, 760], [1300, 660]); r('signal', { c: 'orange' }, [1460, 760], [1460, 660]); r('glow', { c: 'mint' }, [1600, 620], [1700, 620]); r('ticker', {}, [1380, 620], [1380, 720]);
    return d; }],
  rainbow: ['Rainbow', 'Eight memory tapes in a row. Each one copies its neighbour when the clock ticks.', () => {
    const d = blank('Rainbow'), m = d.mods.main, r = (t, c, ...p) => m.strips.push(...run(t, 1, ...p).map(s => c ? { ...s, c } : s)), H = ['red', 'orange', 'yellow', 'mint', 'blue', 'violet', 'pink', 'white'], X = i => 260 + i * 60, Y = 640, cx = 860;
    r('signal', 'white', [180, 860], [180, Y], [230, Y]); H.forEach((h, i) => { const x = X(i), R = cx - x; r('signal', h, [x - 30, Y], [x + 30, Y]); r('reg', 0, [x - 20, Y - 40], [x - 20, 700]); r('signal', 'blue', [x - 20, 700], [x - 20, 770]); r('glow', h, ...Array.from({ length: 13 }, (_, k) => [cx - R * Math.cos(k * Math.PI / 12), Y - R * Math.sin(k * Math.PI / 12)])); });
    r('signal', 'white', [X(7) + 30, Y], [X(7) + 30, 860], [180, 860]); r('not', 0, [440, 820], [440, 900]); m.strips[m.strips.length - 1].flip = 1;
    r('clock', 0, [220, 770], [X(7) + 10, 770]); m.strips[m.strips.length - 1].n = 4; d.speed = 20; m.notes.push({ id: nid(), x: 780, y: 868, t: 'NOT flips the last one back to the start' }); return d; }],
  adder: ['4-bit adder', 'Two numbers in, one out. Four blueprints and some ribbon.', () => {
    const d = blank('4-bit adder'), m = d.mods.main; d.speed = 20;
    const bus = (c, ...p) => run('bus', 4, ...p).map(s => ({ ...s, c })), A = pad('number', 160, 60, { w: 4, v: 5, l: 'A' }), B = pad('number', 280, 60, { w: 4, v: 3, l: 'B' }); m.pads.push(A, B);
    const ax = 160, bx = 280, S = (...p) => m.strips.push(...run('signal', 1, ...p)), h = shape(d.mods.full).h + 60, cs = [0, 1, 2, 3].map(i => chip('full', 460, 160 + i * h)); m.chips.push(...cs);
    const bot = 160 + 4 * h - 20, sum = bus('mint', [860, bot], [860, 100])[0]; m.strips.push(...bus('blue', [ax, 60], [ax, bot]), ...bus('orange', [bx, 60], [bx, bot]));
    m.strips.push(sum); [3, 2, 1, 0].forEach((l, i) => { const x = lane(sum, l).x1, y = 160 + i * 40; m.strips.push(...run('signal', 1, [x, y], [960, y]), ...run('glow', 1, [960, y], [1080, y])); });
    cs.forEach((c, i) => { const p = n => pin(d, c, n), dn = s => { const q = lane(s, i); return q.x1; };
      S([dn(m.strips[0]), p('A')[1]], p('A')); S([dn(m.strips[1]), p('B')[1]], p('B')); S(p('S'), [dn(sum), p('S')[1]]);
      if (i) S(pin(d, cs[i - 1], 'Co'), p('Ci')); });
    const co = pin(d, cs[3], 'Co'); S(co, [co[0], bot + 60], [960, bot + 60]); m.strips.push(...run('glow', 1, [960, bot + 60], [1080, bot + 60]));
    m.notes.push({ id: nid(), x: 960, y: 110, t: 'A + B, as four LEDs' }, { id: nid(), x: 940, y: bot + 20, t: 'carry out' }); m.pads.push(pad('probe', 860, bot - 40, { l: 'Sum' })); const br = run('bus', 4, [860, bot - 120], [1000, bot - 120])[0]; br.c = 'mint'; m.strips.push(br); seat(d, m, '@seg:4', 'D', 1000, bot - 120); return d; }],
  face: ['Mood face', 'Smiles when exactly one switch is on.', () => {
    const d = blank('Mood face'), m = d.mods.main, r = (t, c, ...p) => m.strips.push(...run(t, 1, ...p).map(s => c ? { ...s, c } : s));
    m.pads.push(pad('switch', 200, 180, { l: 'A', on: true, v: 1 }), pad('switch', 200, 320, { l: 'B' }));
    r('signal', 'blue', [200, 180], [420, 180]); r('signal', 'violet', [200, 320], [420, 320]); r('xor', 0, [420, 150], [420, 350]); r('signal', 'mint', [420, 260], [640, 260], [640, 340], [840, 340]);
    r('signal', 'orange', [640, 340], [640, 520], [860, 520], [860, 460]); r('not', 0, [600, 420], [680, 420]);
    r('power', 0, [880, 100], [1040, 100]); r('signal', 'yellow', [900, 100], [900, 200]); r('signal', 'yellow', [1020, 100], [1020, 200]); r('glow', 'yellow', [900, 200], [900, 260]); r('glow', 'yellow', [1020, 200], [1020, 260]);
    r('glow', 'mint', [840, 340], [900, 380], [1020, 380], [1080, 340]); r('glow', 'red', [860, 460], [920, 420], [1000, 420], [1060, 460]);
    m.notes.push({ id: nid(), x: 340, y: 430, t: 'one, not both' }); return d; }],
  confetti: ['Confetti', 'Two random numbers, one place and one color, painted into a screen.', () => {
    const d = blank('Confetti'), m = d.mods.main, r = (t, w, ...p) => m.strips.push(...run(t, w, ...p)); d.speed = 60;
    r('clock', 1, [0, 200], [160, 200]); m.strips[0].n = 4; const scr = seat(d, m, '@frame:64', 'A', 600, 100), D = pin(d, scr, 'D'), W = pin(d, scr, 'W'), C = pin(d, scr, 'CK'), a = seat(d, m, '@rand:12', 'Q', 420, 100), b = seat(d, m, '@rand:8', 'Q', 420, D[1], { seed: 9001 });
    r('bus', 12, [420, 100], [600, 100]); r('bus', 8, [420, D[1]], D); const A = pin(d, a, 'CK'), B = pin(d, b, 'CK'); r('signal', 1, [160, 200], [220, 200], [220, A[1]], A); r('signal', 1, [220, 200], [220, B[1]], B); r('power', 1, [W[0] - 60, W[1]], W); r('signal', 1, [220, B[1]], [220, C[1] + 60], [C[0], C[1] + 60], C); return d; }],
  pixels: ['Pixel pad', 'Flip a switch, light a pixel. 64 signals in one ribbon.', () => {
    const d = blank('Pixel pad'), m = d.mods.main; const art = ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100']; m.pads.push(pad('dip', 200, 200, { w: 64, l: 'Pixels', b: art.map(r => [...r].reverse().join('')).join('') })); m.strips.push(...run('bus', 64, [200, 200], [520, 200])); seat(d, m, '@matrix:64', 'D', 520, 200); m.notes.push({ id: nid(), x: 110, y: 360, t: 'draw here' }); return d; }],
  chips: ['Every chip', 'All the parts that come in the box. Double-click one for its settings.', () => {
    const d = blank('Every chip'), m = d.mods.main, F = (t, x, y, w, h) => m.notes.push({ id: nid(), x, y, t, w, h }), put = (id, x, y, o) => { m.chips.push({ ...chip(id, x, y), ...o }); };
    F('LOGIC', 0, 0, 1000, 240); put('@mux:1', 40, 50); put('@split:4', 220, 40); put('@toggle', 380, 80); put('@div:4', 540, 80); put('@rand:4', 720, 80);
    F('INPUT', 0, 300, 1000, 210); put('@keys:8', 60, 350); m.pads.push(pad('switch', 420, 410, { l: 'A' }), pad('button', 540, 410), pad('number', 680, 410, { w: 8, v: 42, l: 'N' }), pad('dip', 860, 410, { w: 8, b: '10110010' }));
    F('SCREENS', 1060, 0, 1040, 510); put('@seg:8', 1110, 60); put('@crt:8', 1110, 260); put('@matrix:64', 1360, 60); put('@frame:64', 1680, 60);
    F('MEMORY', 0, 570, 1420, 440); put('@rom:8,16', 50, 640, { data: HEART }); put('@ram:8,8', 460, 640); put('@ram:8,16', 780, 640); put('@regs:4,8', 1110, 610, { data: '1 2 3 4 A B C D' });
    F('BLUEPRINTS, MADE FROM TAPE', 1480, 570, 620, 440); put('half', 1540, 640); put('bit', 1820, 640); put('full', 1540, 830); put('count', 1820, 830); return d; }],
  heart: ['Heartbeat', 'NOT tape that feeds itself never settles.', () => {
    const d = blank('Heartbeat'), m = d.mods.main, r = (t, ...p) => m.strips.push(...run(t, 1, ...p)); d.speed = 2;
    r('signal', [260, 300], [740, 300]); r('not', [440, 250], [440, 350]); r('signal', [600, 300], [600, 460], [260, 460], [260, 300]);
    r('glow', [740, 300], [800, 240], [860, 300], [920, 240], [980, 300], [860, 440], [740, 300]); m.strips.forEach(s => { if (s.t === 'glow') s.c = 'red'; }); m.notes.push({ id: nid(), x: 310, y: 520, t: 'its own opposite' }); return d; }],
  memory: ['Memory', 'Set it, let go, and it stays on.', () => {
    const d = blank('Memory'), m = d.mods.main, r = (t, c, ...p) => m.strips.push(...run(t, 1, ...p).map(s => c ? { ...s, c } : s));
    m.pads.push(pad('button', 140, 180, { l: 'Set' }), pad('button', 140, 360, { l: 'Reset' }));
    r('signal', 'blue', [140, 180], [340, 180]); r('or', 0, [340, 150], [340, 270]); r('signal', 'mint', [340, 210], [600, 210]); r('signal', 'orange', [140, 360], [600, 360]); r('not', 0, [460, 320], [460, 400]); r('and', 0, [600, 180], [600, 390]);
    r('signal', 'mint', [600, 280], [860, 280]); r('signal', 'yellow', [760, 280], [760, 80], [260, 80], [260, 240], [340, 240]);
    r('glow', 'mint', [860, 280], [960, 160], [1060, 280], [960, 400], [860, 280]); m.notes.push({ id: nid(), x: 420, y: 60, t: 'remembers itself' }); return d; }]
};
const LEVELS = [
  { id: 'not', name: 'Invert', goal: 'Light Y only when A is off.', use: ['not'], ins: ['A'], outs: ['Y'], par: 1, f: ([a]) => [+!a], hint: 'Run signal tape from A to Y. Then stick NOT tape across it.' },
  { id: 'and', name: 'Both', goal: 'Light Y only when A and B are both on.', use: ['not', 'and', 'or'], ins: ['A', 'B'], outs: ['Y'], par: 1, f: ([a, b]) => [a & b], hint: 'Lay one strip of AND tape. Bring A and B in on the flat side and take Y from the toothed side.' },
  { id: 'xor', name: 'Exclusive OR', goal: 'Light Y when exactly one of A and B is on. There is no XOR tape here, so make your own.', use: ['not', 'and', 'or'], ins: ['A', 'B'], outs: ['Y'], par: 3, f: ([a, b]) => [a ^ b], hint: 'You want "A or B" but not "A and B". Invert an AND, then AND it with the OR.' },
  { id: 'half', name: 'Half adder', goal: 'Add A and B. S is the sum bit and C is the carry.', use: ['not', 'and', 'or', 'xor'], ins: ['A', 'B'], outs: ['S', 'C'], par: 2, f: ([a, b]) => [a ^ b, a & b], hint: 'S is XOR and C is AND. Each input can feed both.' }
];
function levelDoc(l) { const d = blank(l.name), m = d.mods.main; d.level = l.id;
  l.ins.forEach((n, i) => m.pads.push(port(n, 100, 140 + i * 280, 'L', 'in'))); l.outs.forEach((n, i) => m.pads.push(port(n, 900, (l.outs.length > 1 ? 140 : 280) + i * 280, 'R', 'out'))); m.pads.forEach(p => p.lock = true); return d; }
const api = { pitch, off, COMBINE, EACH, each, ended, gate, gname, outSide, lit, clash, hex, clean, half, ends, len, near, side, laneOf, lane, lands, shape, def, STOCK, words, load, undoWrites, redoWrites, uses, compile, bit, step, settle, same, read, table, nid, run, pad, port, mod, chip, pin, blank, library, EXAMPLES, LEVELS, levelDoc };
if (typeof module !== 'undefined') module.exports = api; else root.Tape = api;
})(this);
