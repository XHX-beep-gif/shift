/* ===== 妖怪世界の固有ルール「取りつき」 =====
   ともだちの妖怪を敵に取りつかせて、動きをあやつる。敵の妖怪も、こちらに取りついてくる */
const pOn = () => !!(B && B.pzOn), PZMAX = 3, PZT = { atk: ['力うばい', '攻撃−35%'], wall: ['守りくずし', '守り半分'], heal: ['生気どろぼう', '毎ターン吸う'], mage: ['技の暴発', '技が自爆'], fast: ['足もつれ', '最後に動く'], jam: ['あやつり', '同士討ち'] };
const pzOwn = () => { const s = new Set(Object.keys(G.medal).filter(i => SP[i]?.k === 'yok')); G.mo.forEach(m => SP[m.sp].k === 'yok' && s.add(m.sp)); (B?.al || []).forEach(a => !a.H && s.delete(a.d.id)); return [...s]; };
const pzRate = (d, id, self) => { const p = SP[id]; return clamp(.52 + (p.r - d.r) * .06 + (1 - d.hp / d.mhp) * .3 + (WIN[p.el] === d.el ? .15 : 0) + (self ? .15 : 0) - (d.boss ? .12 : 0) - (d.metal ? .2 : 0) - (d.pzN || 0) * .15, .08, .96); };
/* 役目ごとに、まだ使っていない中でいちばん成功しやすい妖怪をえらぶ */
const pzPick = d => { const L0 = pzOwn().filter(i => !B.pzU.has(i)); return Object.keys(PZT).map(ro => { const c = L0.filter(i => SP[i].ro === ro).sort((a, b) => pzRate(d, b) - pzRate(d, a))[0]; return c && [ro, c, pzRate(d, c)]; }).filter(Boolean); };
async function possess(u, c) {
  const d = c.t?.hp > 0 ? c.t : alive(B.en)[0]; if (!d) return; const p = SP[c.pz], self = c.self; if (d.pz) { pop(d, 'もう取りつかれている', 'miss'); await wait(500); return; } if (!self) { if (B.pzL <= 0) return; B.pzL--; }
  const q = pzRate(d, p.id, self); say(self ? `${u.n}が 飛びかかる！` : `${p.n}のメダルが光る！`); sfx('cast'); if (self) await move(u, d.h0?.clone().lerp(u.h0, .1)); else burst(u.o, '#ff8ac0', 14, 1, 3); await wait(450);
  if (Math.random() > q) { d.pzN = (d.pzN || 0) + 1; pop(d, 'はねのけられた', 'miss'); sfx('no'); await wait(400); if (self) await move(u, u.h0?.clone()); return; }
  B.pzU.add(p.id); d.pz = { id: p.id, ro: p.ro, n: p.n, t: d.boss ? 2 : 3, k: self ? 1.3 : 1, u: self ? u : null }; if (self) { u.out = 1; if (u.o) u.o.visible = false; }
  if (!B.fast) { const o = makeMon({ ...p.look, sz: .5, flame: 0 }); d.pz.o = o; BS.add(o); } burst(d.o, '#e06af0', 26, 1.3, 3); sfx('make'); say(`${p.n}が 取りついた！「${PZT[p.ro][0]}」`); cnt('pz'); if (p.ro === 'atk') alive(B.al).forEach(a => addSt(a, 'atU', .15 * d.pz.k, 2)); chip(d, p.ro === 'wall' ? 3 : 2); syncB(); await wait(650);
}
function pzOff(d, dead) { const p = d.pz; if (!p) return; d.pz = null; d.pzN = (d.pzN || 0) + 1; if (p.o) BS?.remove(p.o); if (p.u) { p.u.out = 0; if (p.u.o) { p.u.o.visible = true; p.u.o.position.copy(p.u.h0); } } if (dead) { if (Math.random() < .35) { G.med.yok++; B.log.push(`${p.n}のおみやげ：あやかしコイン`); } } else say(`${p.n}が 離れた`); }
const pzClean = () => { if (pOn()) B.en.forEach(d => { if (d.pz && d.hp <= 0) pzOff(d, 1); }); };
/* 取りつかれた敵の番。trueなら、その番は終わり */
async function pzAct(u) {
  const p = u.pz; if (!p) return false; const hurt = v => { const x = Math.max(1, Math.round(Math.min(u.mhp * v * p.k, u.metal ? 2 : 1e9))); u.hp = Math.max(0, u.hp - x); pop(u, fmt(x), 'cr'); burst(u.o, '#e06af0', 16, 1.2, 2); u.sk0 = .3; sfx('hit'); if (!u.hp) { cnt('kill'); u.kb = {}; } };
  if (p.ro === 'fast' && Math.random() < .45) { pop(u, '転んだ', 'miss'); say(`${u.n}は 足がもつれた`); await wait(550); return true; }
  if (p.ro === 'mage' && Math.random() < .55) { say(`${u.n}の技が 暴発した！`); await wait(350); hurt(u.boss ? .018 : .2); await wait(450); return true; }
  if (p.ro === 'jam' && Math.random() < .65) { const F = alive(B.en).filter(f => f !== u); if (F.length) { const t = pick(F); say(`${u.n}は ${t.n}に おそいかかった！`); await move(u, t.h0?.clone().lerp(u.h0, .3)); const x = hit(u, t, 1.5 * p.k, { sure: 1 }); if (t.hp <= 0 && x) { cnt('kill'); t.kb = {}; } await wait(250); await move(u, u.h0?.clone()); } else { say(`${u.n}は 自分をたたいた`); hurt(u.boss ? .014 : .15); await wait(450); } return true; }
  return false;
}
/* 敵の妖怪が、こちらに取りつく。妖怪の仲間には効かない */
async function foePz(u) { if (B.rd < 2 || u.pz || u.d.k !== 'yok' || B.al.some(a => a.hz) || Math.random() > (u.boss ? .35 : .22)) return false; const L0 = alive(B.al).filter(a => a.H || a.d.k !== 'yok'); if (!L0.length || alive(B.al).length < 2) return false; const a = pick(L0); say(`${u.n}が ${a.n}に 取りつこうとしている！`); burst(u.o, '#e06af0', 16, 1.2, 3); await wait(500); if (a.gd) { pop(a, 'ふせいだ', 'miss'); await wait(350); return true; } a.hz = { n: u.n, t: 3 }; pop(a, '取りつかれた', 'miss'); burst(a.o, '#e06af0', 18, 1, 2); sfx('no'); syncB(); await wait(400); return true; }
async function hzAct(a, c) { if (!a.hz) return false; if (c?.gd) { a.hz = null; pop(a, 'ふりはらった！', 'buff'); sfx('heal'); syncB(); await wait(350); return true; } if (Math.random() > .45) return false; const L0 = alive(B.al).filter(x => x !== a), t = pick(L0.length ? L0 : [a]); say(`${a.n}は あやつられている！`); await move(a, t.h0?.clone().lerp(a.h0, .4)); const x = Math.max(1, Math.round(t.mhp * rnd(.09, .15))); t.hp = Math.max(1, t.hp - x); pop(t, fmt(x), 'miss'); t.sk0 = .25; sfx('hit'); await wait(250); await move(a, a.h0?.clone()); return true; }
function pzEnd() { if (!pOn()) return; B.en.forEach(d => { const p = d.pz; if (!p || d.hp <= 0) return; if (p.ro === 'heal') { const x = Math.round(Math.max(d.metal ? 0 : 1, d.mhp * (d.boss ? .012 : .09) * p.k)); d.hp = Math.max(0, d.hp - x); pop(d, fmt(x), 'miss'); const a = alive(B.al).sort((x, y) => x.hp / x.mhp - y.hp / y.mhp)[0]; if (a) mend(a, a.mhp * .14 * p.k); if (!d.hp) { cnt('kill'); d.kb = {}; } } if (--p.t <= 0 && d.hp > 0) pzOff(d); }); B.al.forEach(a => { if (a.hz && --a.hz.t <= 0) { a.hz = null; pop(a, '正気にもどった', 'buff'); } }); pzClean(); if (!alive(B.al).length) B.en.forEach(d => d.pz?.u && pzOff(d)); }
{ const r0 = reap; reap = async () => { pzClean(); await r0(); }; const m0 = mend; mend = (u, x) => { if (u.pz?.ro === 'heal') return; m0(u, x); }; }
/* 小さな姿を、敵の肩に浮かべる */
const pzStep = () => B.en.forEach(d => { const p = d.pz; if (!p?.o || !d.o) return; p.o.position.set(d.o.position.x + Math.cos(tNow * 1.6) * (d.o.rw * .7 + .25), d.o.tp * .62 + Math.sin(tNow * 3) * .1, d.o.position.z + .35 + Math.sin(tNow * 1.6) * .3); p.o.rotation.y = Math.sin(tNow * 2) * .5; });
/* オモカゲ座長：3ターンごとに面を付け替え、属性と弱点が変わる */
const MSKE = ['hi', 'mi', 'ya', 'ki', 'li'];
function maskTurn() { B.en.forEach(u => { if (!u.d.mask || u.hp <= 0 || u.tel || u.dn > 0 || B.rd % 3 !== 0) return; u.el = MSKE[(MSKE.indexOf(u.el) + 1) % 5]; burst(u.o, EL[u.el][1], 30, 1.6, 3); sfx('make'); say(`${u.n}は 「${EL[u.el][0]}」の面を付けた`); if (u.lb) { u.lb.remove(); addLb(u); B.fk = ''; syncB(); } }); }
