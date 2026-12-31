/* ===== 動き：姿ごとの歩き方と、なめらかな追従 =====
   位相は毎フレーム少しずつ進める（時刻から直接計算すると、速さが変わった瞬間に姿勢が飛んでガタつく） */
const GAIT = {
  hop: { r: 7.2, b: .055 }, fly: { r: 6, b: .02, up: .55, fl: [7, 15] }, drg: { r: 6, b: .025, up: .06, mu: .5, fl: [2.6, 8] }, flo: { r: 4, b: .045, up: .24 }, swm: { r: 7, b: .02, up: .3 }, sli: { r: 8, b: .03 }, rol: { r: 9, b: .015 },
  run: { r: 9.5, b: .022 }, wlk: { r: 8.6, b: .018 }, stm: { r: 5.4, b: .014 }, scu: { r: 15, b: .02 }, wad: { r: 7.4, b: .025 }
}, GTA = {
  hop: 'blob egg frog cube kang mush chest', fly: 'bird bat bug bookm', drg: 'dragon', flo: 'ghost angel cloud star jelly ufo metal', swm: 'fish manta seah boat', sli: 'serpent snail hydr', rol: 'wheel trai', run: 'beast deer cent', wlk: 'human skel mech', stm: 'golem elep gira theropod hous tree shell', scu: 'crab spider scor octo', wad: 'peng plant candle cact drum'
}, GOF = {}; for (const g in GTA) GTA[g].split(' ').forEach(a => GOF[a] = g);
/* 道具の姿は、物ごとに変える */
const GTH = { lantern: 'flo', kasa: 'hop', phone: 'hop', mirror: 'wad', scooter: 'rol', capsule: 'hop', cup: 'wad', daruma: 'wad' }, gaitOf = l => l.a === 'thing' ? GTH[l.kind] || 'wad' : l.a === 'human' && l.wing ? 'flo' : GOF[l.a] || 'wlk';
{ const M0 = makeMon; makeMon = (l, out) => { const o = M0(l, out), s = l.sz || 1; o.gt = gaitOf(l); o.lift = (GAIT[o.gt].up || 0) * s; o.sc0 = s; o.h += o.lift; o.tp += o.lift; return o; }; }
animMon = (o, t, mv = 0, sp) => {
  const b = o.body, s = b.userData.s || (b.userData.s = b.scale.x), g = GAIT[o.gt] || GAIT.wlk, k = o.gt || 'wlk', A = o.an ||= { p: o.ph || 0, q: o.ph || 0, f: o.ph || 0, w: 0, r: o.rotation.y, bk: 0, t }, dt = Math.max(0, Math.min(.05, t - A.t)); A.t = t;
  A.w += ((mv ? 1 : 0) - A.w) * Math.min(1, dt * 9); const w = A.w, vr = .94 + ((o.ph || 0) % 1) * .12; A.p += dt * g.r * vr * (sp === undefined ? 1 : .62 + sp * .075) * Math.max(w, .001); A.q += dt * 2.2 * vr; if (A.p > 628.318) A.p -= 628.318; if (A.q > 628.318) A.q -= 628.318;
  let dr = o.rotation.y - A.r; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); A.r = o.rotation.y; if (dt) A.bk += (Math.max(-.4, Math.min(.4, -dr / dt * .07)) - A.bk) * Math.min(1, dt * 6);
  const S = Math.sin(A.p), H = Math.abs(S), q = Math.sin(A.q); let y = o.lift || 0, sy = 1 + q * g.b, rx = 0, ry = 0, rz = 0;
  switch (k) {
    case 'hop': y += H * .46 * w * s; sy += (H - .42) * .34 * w; rx = Math.cos(A.p) * (S > 0 ? -1 : 1) * .1 * w; break;
    case 'fly': y += (q * .1 + Math.sin(A.p * .5) * .06 * w) * s; rx = .2 * w; rz = A.bk; break;
    case 'drg': y += (.5 * w + q * .03) * s; rx = .16 * w; rz = A.bk * .8; break;
    case 'flo': y += q * .1 * s; rx = .13 * w; rz = Math.sin(A.q * .63) * .07 + A.bk * .4; sy += Math.sin(A.p) * .05 * w; break;
    case 'swm': y += q * .07 * s; ry = S * .2 * w + Math.sin(A.q * .8) * .06; rz = A.bk * .7 + Math.sin(A.q * .7) * .04; break;
    case 'sli': ry = S * .24 * w; sy += Math.cos(A.p * 2) * .035 * w; break;
    case 'rol': y += H * .025 * w; rx = .05 * w; rz = A.bk * .8; break;
    case 'run': y += Math.max(0, Math.sin(A.p + .7)) * .17 * w * s; rx = S * .115 * w; break;
    case 'stm': y += H * .07 * w * s; rz = S * .075 * w; ry = S * .05 * w; break;
    case 'scu': y += H * .045 * w; rz = S * .035 * w; ry = Math.sin(A.p * .4) * .12 * w; break;
    case 'wad': y += H * .07 * w * s; rz = S * .15 * w + Math.sin(A.q * .5) * .02; break;
    default: y += H * .085 * w * s; rz = S * .05 * w; ry = -S * .09 * w; rx = .05 * w;
  }
  const x = 1 / Math.sqrt(Math.max(.4, sy)); b.position.y = y; b.scale.set(s * x, s * sy, s * x); b.rotation.set(rx, ry, rz);
  if (o.wings.length) { const [i, m] = g.fl || [4, 9]; A.f += dt * (i + (m - i) * w); if (A.f > 628.318) A.f -= 628.318; const fa = g.fl ? .34 + .26 * (k === 'fly' ? 1 : w) : .2 + .18 * w; for (const [v, d] of o.wings) v.rotation.y = d * (Math.sin(A.f) * fa - .15); }
  if (o.fl) o.fl.forEach((f, i) => { f.scale.y = 1 + Math.sin(t * 8 + i * 2) * .4; f.material.opacity = .3 + Math.sin(t * 6 + i) * .2; });
};
const turnTo = (o, a, k) => { const d = a - o.rotation.y; o.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, k); };
/* 仲間は、主人公が歩いた跡をたどる。壁にも引っかからず、押し合いも起きない */
let pth = [];
function folStep(dt) {
  const p = pl.position; if (!pth.length || hyp(p.x - pth[0][0], p.z - pth[0][1]) > 6) pth = [[p.x, p.z]]; if (hyp(p.x - pth[0][0], p.z - pth[0][1]) > .14) { pth.unshift([p.x, p.z]); if (pth.length > 70) pth.pop(); }
  let need0 = .1; const kx = cam.position.x - p.x, kz = cam.position.z - p.z, kl = hyp(kx, kz) || 1; fol.forEach((f, i) => {
    const rw = Math.min(.8, f.rw || .4); if (i % 2 === 0) need0 += rw + (i ? .5 : .25); let left = need0, a = [p.x, p.z], T = null; for (const b of pth) { const l = hyp(b[0] - a[0], b[1] - a[1]); if (l >= left && l > 0) { const k = left / l, sd = (i % 2 ? -1 : 1) * (.85 + rw * .6), nx = (b[0] - a[0]) / l, nz = (b[1] - a[1]) / l; T = [a[0] + (b[0] - a[0]) * k - nz * sd, a[1] + (b[1] - a[1]) * k + nx * sd]; break; } left -= l; a = b; } if (i % 2) need0 += rw;
    let x = f.position.x, z = f.position.z; const x0 = x, z0 = z; if (hyp(p.x - x, p.z - z) > 13) { if (T) [x, z] = T; else [x, z] = [p.x, p.z]; f.v = 0; }
    else { let d = 0, dx = 0, dz = 0; if (T) { dx = T[0] - x; dz = T[1] - z; d = hyp(dx, dz); } if (f.go ? d < .08 : d > .5) f.go = !f.go; f.v = (f.v || 0) + ((f.go ? Math.min(10.5, d * 5.5) : 0) - (f.v || 0)) * Math.min(1, dt * 11); if (d > .001 && f.v > .02) { const s = Math.min(d, f.v * dt); x += dx / d * s; z += dz / d * s; }
      [p, ...fol.slice(0, i).map(o => o.position)].forEach((o, j) => { const ex = x - o.x, ez = z - o.z, q = hyp(ex, ez) || .01, m = (j ? .55 : .6) + rw * .7; if (q < m) { const k = (m - q) * Math.min(1, dt * 7); x += ex / q * k; z += ez / q * k; } }); }
    const v = dt ? hyp(x - x0, z - z0) / dt : 0; f.sv = (f.sv || 0) + (Math.min(12, v) - (f.sv || 0)) * Math.min(1, dt * 10); const go = f.sv > (f.wk ? .25 : .6); f.wk = go; if (go && v > .1) turnTo(f, Math.atan2(x - x0, z - z0), dt * 9); else if (idleT > 4) f.rotation.y += Math.sin(tNow * .7 + i * 2) * dt * .5;
    const h = W.h(x, z); f.position.set(x, Math.abs(h - f.position.y) > 2 ? h : f.position.y + (h - f.position.y) * Math.min(1, dt * 16), z); /* カメラと主人公の間に入った仲間は、すっと小さくして道を見えるようにする */ const qx = x - p.x, qz = z - p.z, al = (qx * kx + qz * kz) / kl, la = Math.abs(qx * kz - qz * kx) / kl, hd = al > (f.hd ? .1 : .3) && la < .6 + rw * .8 + al * .1 + (f.hd ? .2 : 0) || kl - al < 2.6; f.hd = hd; f.fs = lerp(f.fs ?? 1, hd ? 0 : 1, Math.min(1, dt * 9)); f.scale.setScalar(Math.max(.001, f.fs)); f.visible = f.fs > .04; animMon(f, tNow, go ? 1 : 0, f.sv);
  });
}
