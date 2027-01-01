/* ===== 上位進化：名付け進化の先にある5段。自分の写し身と向き合って、先へ進む ===== */
const ASC = [
  { n: '開花', lv: 45, gd: 15000, mn: 900, st: 3, d: 'つぼみだった力がひらく。首もとに光の花びら', x: { bb: 4.5, say: 'もうひとりの自分が、同じ構えで立っている' }, t: '正面から、写し身に勝つ', e: ['攻撃・守備・魔力・HPが5%上がる', 'レベルの上限が12上がる（このあとの段も同じ）'] },
  { n: '霊冠', lv: 55, gd: 32000, mn: 1500, st: 6, d: '頭の上に、消えない灯の冠がうかぶ', x: { bb: 5, f: 9, say: '写し身が背を向けた。迷いは、待ってくれない' }, t: '9ターン以内に、写し身に追いつく', e: ['自分の名を冠した「極意」の技をおぼえる'] },
  { n: '天装', lv: 65, gd: 60000, mn: 2300, st: 10, d: '空の色でできた鎧が、両肩に生まれる', x: { bb: 5.5, g: 1, say: '写し身が、これまでの姿を二人連れてきた' }, t: 'むかしの姿を連れた写し身に勝つ', e: ['道の力が目ざめる（猛は会心、賢は技の威力、護は受けるダメージ）'] },
  { n: '極天装', lv: 78, gd: 110000, mn: 3400, st: 16, d: '二つの光の輪が、体のまわりをめぐる', x: { bb: 30, h: 7, say: '写し身の全力。倒すのではなく、受けとめる' }, t: '写し身の全力を、7ターン受けとめる', e: ['「極意」が一段強くなる'] },
  { n: '真名解放', lv: 90, gd: 200000, mn: 5000, st: 25, d: '背に大きな光の環。生まれる前からの名を取りもどす', x: { bb: 7.5, w: 'same', say: '写し身が、まだだれも知らない名で呼びかける' }, t: '弱点のない写し身に勝ち、真の名を選ぶ', e: ['真の名が、二つ名のかわりに付く', '戦いで一度だけ、倒れても立ち上がる'] }
];
const AFX = { atk: ['phys', 1.95, 11, 0, '裂天'], wall: ['guard', 1.5, 12, 1, '不壊陣'], heal: ['heal', 1.5, 14, 1, '慈光'], mage: ['mag', 1.5, 15, 1, '天響'], fast: ['multi', .72, 11, 0, '千影'], jam: ['stun', 1.45, 12, 0, '夢縛り'] };
const ascSk = m => { const d = SP[m.sp], s = AFX[d.ro], k = m.as > 3 ? 1.2 : 1; return { n: `極意・${shN(d)}${s[4]}${m.as > 3 ? '・極' : ''}`, fx: s[0], pw: +(s[1] * k).toFixed(2), mp: s[2], all: s[3], el: d.el, as: 1 }; }, ascTr = m => m.as > 2 ? { mo: { cr: .08 }, ken: { pw: .08 }, go: { cut: .08 } }[m.path] || {} : {};
/* 真の名：属性・道・体つきから、3つの候補 */
const TNA = { hi: ['ほのお', '朝やけ', '太陽'], mi: ['大海', '深い海', '白波'], ki: ['大樹', '千年の森', '春風'], li: ['夜明け', '光', '朝日'], ya: ['夜空', '夕やみ', '月かげ'], mu: ['はがね', '雪原', '大岩'] }, TNB = { mo: ['のキバ', 'の遠ぼえ', 'の一番星'], ken: ['のヒトミ', 'の語り手', 'の道しるべ'], go: ['の大きな背', 'のとりで', 'の守り手'] };
const tnL = m => { const d = SP[m.sp], h = lrH(m.sp + m.id); return [0, 1, 2].map(i => TNA[d.el][(h + i) % 3] + TNB[m.path || 'mo'][((h >>> 3) + i * 2) % 3]); };
/* --- 強さ --- */
{ const u0 = unit; unit = (u, w) => { const x = u0(u, w), m = x.H ? null : u; if (!m?.as) return x; const k = 1 + m.as * .05; x.at *= k; x.df *= k; x.mg *= k; x.hp = x.mhp = Math.round(x.mhp * k); const T = ascTr(m); for (const i in T) x.T[i] = (x.T[i] || 0) + T[i]; if (T.cr) x.cr += T.cr; if (m.as > 1) x.sk = x.sk.concat(ascSk(m)); x.as = m.as; return x; }; }
{ const r0 = reap; reap = async () => { if (B) for (const a of B.al) if (a.as > 4 && a.hp <= 0 && !a.tnU && !a.out) { a.tnU = 1; a.hp = Math.round(a.mhp * .3); a.st = a.st.filter(s => s.k !== 'psn'); burst(a.o, '#ffe27a', 30, 1.4, 3); sfx('crit'); say(`${a.n}は 真の名を思い出し、立ち上がった！`); await wait(800); } return r0(); }; }
/* --- 姿：段ごとに、つぎつぎ足される --- */
{ const m0 = monLook; monLook = (m, w) => { const l = m0(m, w); return m.as ? { ...l, as: m.as, ac: EL[SP[m.sp].el][1], sz: (l.sz || 1) * (1 + m.as * .02) } : l; }; }
function ascPart(k, l, b) {
  const n = l.as, c = l.ac, w = '#fff8dc', g = '#ffd76a', S = gSph(8, 6), O = gOct(), R = clamp(b.hr || .4, .26, .7), bw = b.bw || .5, by = b.by ?? b.hy * .7, bz = b.bz ?? 0, hz = b.hz || 0, cy = b.cy ?? b.hy * .5;
  for (let i = 0; i < 7; i++) { const t = (i - 3) * .42, r = bw * .8; k.add(S, i % 2 ? w : c, Math.sin(t) * r, cy + .16 + Math.abs(i - 3) * .05, (b.bd || .5) * .9 * Math.cos(t), .12, .17, .05, -.4, t, 0); }
  if (n > 1) for (let i = 0; i < 7; i++) { const t = i * .8976, y = b.hy + .42; k.add(O, i % 2 ? g : c, Math.sin(t) * R * 1.05, y + (i % 2 ? .03 : 0), hz + Math.cos(t) * R * 1.05, .05, .15, .05); }
  if (n > 2) k.two(S, c, bw * 1.02, by - .02, bz * .4 + .08, .22, .12, .26, 0, 0, -.35).two(gTor(.14), g, bw * 1.02, by - .04, bz * .4 + .08, .22, .22, .3, 1.57, 0, -.35).two(gCone(5), g, bw * 1.16, by + .2, bz * .4 + .04, .06, .34, .06, 0, 0, -.5);
  if (n > 3) { const r = bw + .5; k.add(gTor(.14), c, 0, cy, 0, r, r, .12, 1.3, 0, .28).add(gTor(.14), g, 0, cy + .08, 0, r * 1.08, r * 1.08, .1, 1.75, 0, -.3); for (let i = 0; i < 4; i++) k.add(O, w, Math.cos(i * 1.57) * r, cy + Math.cos(i * 1.57) * .28, Math.sin(i * 1.57) * r, .08, .12, .08); }
  if (n > 4) { const y = by + .5, z = bz - .5, r = .72 + bw * .3; k.add(gTor(.14), g, 0, y, z, r, r, .3).add(gTor(.14), c, 0, y, z, r * .74, r * .74, .2); for (let i = 0; i < 12; i++) { const t = i * .5236; k.add(gCone(4), i % 3 ? g : w, Math.cos(t) * r * 1.18, y + Math.sin(t) * r * 1.18, z, .05, i % 3 ? .22 : .42, .05, 0, 0, t - 1.571); } }
}
{ const B1 = buildGeo; buildGeo = l => { if (!l.as || mCache[JSON.stringify(l)]) return B1(l); const E = extras; extras = (k, L0, b) => { E(k, L0, b); ascPart(k, L0, b); }; try { return B1(l); } finally { extras = E; } }; }
/* --- 画面 --- */
const ascOk = m => { const A0 = ASC[m.as || 0]; return A0 ? [[`Lv${A0.lv}`, m.lv >= A0.lv], [`${fmt(A0.gd)}G`, G.gold >= A0.gd], [`魔素${fmt(A0.mn)}`, G.mana >= A0.mn], [`星くず${A0.st}`, (G.mat.star || 0) >= A0.st], ['試練のパーティに入っている', inTm(m.id)]] : []; };
function ascCard(m) {
  const n = m.as || 0, A0 = ASC[n], L0 = ascOk(m); return `<div class="asl">${ASC.map((a, i) => `<i class="${i < n ? 'on' : i === n ? 'nx' : ''}">${a.n}</i>`).join('')}</div>${n ? `<p><b>${ASC[n - 1].n}</b>${m.tn ? `　真の名「${m.tn}」` : ''}</p>` : '<p>名付けの頂点に立った。ここから先は、自分の写し身との試練で進む「上位進化」。</p>'}${A0 ? `<p><b>次は「${A0.n}」</b>　${A0.d}。</p><ul>${A0.e.map(x => `<li>${x}</li>`).join('')}</ul><p>試練：${A0.t}</p><p class="nd">${L0.map(([t, o]) => `<span class="${o ? 'ok' : 'no'}">${o ? '○' : '×'} ${t}</span>`).join('　')}</p>${btn('asc:' + m.id, '写し身の試練へ', 'go w', !L0.every(x => x[1]))}<small>Gや魔素は、試練に勝ったあとに使う。負けても減らない。</small>` : '<p>五つの段を、すべてのぼりきった。</p>'}`;
}
const ascFoe = m => { const n = m.as || 0, lv = ASC[n].lv + 2, r = uRank(m), f = (id, l, q) => ({ id, lv: l, rk: q }); return n === 2 ? [f(m.sp, lv, r + .6), f(m.sp, lv - 12, Math.max(0, r - 1)), f(m.sp, lv - 12, Math.max(0, r - 1))] : [f(m.sp, lv, r + .8)]; };
let ascBz = 0; A.asc = async i => {
  const m = mo(+i), n = m?.as || 0, A0 = ASC[n]; if (!m || (m.ev || 0) < 3 || !A0 || ascBz || inB || !ascOk(m).every(x => x[1])) return; if (DG) return toast('部屋から出てから挑もう');
  if (!await ask(`${esc(nmOf(m))}の試練`, `${A0.t}。<br>${A0.x.say}。`, 'いどむ')) return; ascBz = 1;
  try {
    shutAll(); const x = { ...A0.x }; if (x.w === 'same') delete x.w; const o = { boss: 1, bh: x.bb, arm: 0, qb: x, asc: n + 1, ascN: nmOf(m), xpm: .3 }, r = await startBattle(ascFoe(m), o);
    if (r !== 'win' || o.qf) { if (r === 'win') await note('あと少し…', '写し身は、背を向けたまま消えた。材料は減っていない。'); stackS.length = 0; monV(String(m.id)); return; }
    if (!ascOk(m).every(q => q[1]) || (m.as || 0) !== n) return monV(String(m.id)); G.gold -= A0.gd; G.mana -= A0.mn; G.mat.star -= A0.st; m.as = n + 1; cnt('asc'); G.asm = Math.max(G.asm || 0, m.as);
    if (m.as === 5) { const L0 = tnL(m), v = +await dlg0(`<h3>真の名を、ひとつ選ぶ</h3>${L0.map((t, j) => `<button class="bt w" style="margin-bottom:9px" data-v="${j}">${t}</button>`).join('')}<p>二つ名のかわりに、ずっと付いてくる名前。あとから変えることはできない。</p>`); m.tn = L0[v] || L0[0]; }
    save(); sfx('rare'); await dlg(`<div class="sf" style="--c:${KT[SP[m.sp].k].c}">${live(monLook(m, null), 'xl')}<h3>${esc(nmOf(m))}</h3><p class="ok"><b>上位進化「${A0.n}」</b></p><p>${A0.d}。</p>${m.as === 2 ? `<p>「${ascSk(m).n}」をおぼえた</p>` : ''}${m.tn ? `<p>『${ttM(m)}』</p>` : ''}</div><button class="bt go w" data-r="1">これからもよろしく</button>`); stackS.length = 0; folK = ''; mkFolIf(); monV(String(m.id));
  } finally { ascBz = 0; }
};
/* 選んだ番号をそのまま返す窓 */
const dlg0 = h => new Promise(r => { const p0 = paused; paused = true; busy = 1; const d = document.createElement('div'); d.className = 'dg'; d.innerHTML = `<div class="bx">${h}</div>`; app().append(d); d.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { sfx('tap'); d.remove(); busy = 0; paused = p0 && !$('#sh').hidden; r(b.dataset.v); }); });
/* 試練の相手は「写し身」。弱点がない段もある */
{ const s0 = startBattle; startBattle = async (es, o = {}) => { const p = s0(es, o); if (o.asc && B && inB) B.en.forEach((f, i) => { f.n = i ? 'むかしの姿' : `写し身の${o.ascN}`; const b = f.lb?.querySelector('b'); if (b) b.textContent = f.n; if (o.asc === 5) { f.el = 'mu'; const w = f.lb?.querySelector('.wk'); if (w) w.textContent = '弱点 なし'; } }); return p; }; }
/* 真の名は、二つ名のかわりになる */
ACH.push(['as1', '写し身の先へ', '上位進化を1回する', 1, C$('asc'), { mat: { star: 3 } }], ['as10', '十の花', '上位進化を10回する', 10, C$('asc'), { cns: { t: 3, s: 1 }, mat: { star: 10 } }], ['as5', '真の名を知る者', 'だれかを「真名解放」まで育てる', 5, () => G.asm || 0, { cns: { t: 5, s: 2 }, mat: { star: 15 } }, '真の名を知る者']);
