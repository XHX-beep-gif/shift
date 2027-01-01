/* ===== まるまる諸島の固有ルール「陣形」・大喰らいの森の固有ルール「捕食」 ===== */
/* --- 陣形：立つ場所と役目がかみ合うと強くなる。戦いの途中でも組みかえられる --- */
const FSL = ['先頭', 'まん中', '端', '後ろ', '横'], FMX = [0, 6, 18], FORM = {
  atk: { n: '先駆けの陣', key: 0, d: '先頭が切りこみ、みんなが続く', t: { at: .08 }, k: { at: .2 }, p: [[0, 1.7], [-.75, 3], [1.5, 3.1], [.2, 4.3], [-1.75, 4.1]] },
  wall: { n: '円陣', key: 1, d: 'まん中の守り手が全員をかばう', t: { df: .12 }, k: { cut: .12 }, p: [[0, 2], [0, 3.25], [1.6, 3.1], [-1.6, 3.1], [0, 4.4]] },
  heal: { n: '三つ葉の陣', key: 3, d: '後ろの癒やし手から、力がしみわたる', t: { reg: .03 }, k: { mg: .16 }, p: [[0, 2.2], [-1.35, 2.7], [1.35, 2.7], [0, 4.2], [-1.7, 4]] },
  mage: { n: '星の陣', key: 3, d: '後ろの魔法使いへ魔力を集める', t: { mg: .1 }, k: { pw: .12 }, p: [[-.9, 2.1], [.9, 2.1], [1.7, 3.3], [-.2, 4.1], [-1.75, 3.3]] },
  fast: { n: '矢じりの陣', key: 0, d: '一番速い者が風を切る', t: { sp: .14 }, k: { cr: .14 }, p: [[0, 1.6], [-.95, 2.7], [.95, 2.7], [-1.75, 3.8], [1.75, 3.8]] },
  jam: { n: 'かく乱の陣', key: 2, d: '端の仕掛け人が敵の目をそらす', t: { cut: .05 }, k: { sp: .16 }, p: [[-1.3, 2.1], [.1, 3], [1.75, 2.2], [-.8, 4.2], [1.1, 4.2]] }
}, fmOn = () => !!G && G.q >= 4, fmLv = k => FMX.filter(n => (G.fm.x[k] || 0) >= n).length, fmMem = () => inB && B?.al ? B.al.map(u => u.u) : ['u', ...G.party], fmRo = i => i === 'u' ? 'atk' : SP[mo(i).sp].ro, fmNm = i => i === 'u' ? G.name : nmOf(mo(i));
/* 場所 → 隊の何番目か。人数が足りない場所は空き */
const fmOrd = () => { const n = fmMem().length, o = (G.fm.o || []).filter((x, i, L) => x < n && L.indexOf(x) === i); for (let i = 0; i < n; i++) if (!o.includes(i)) o.push(i); return o; }, fmHit = (k, o = fmOrd()) => { const j = o[FORM[k].key]; return j !== undefined && fmRo(fmMem()[j]) === k; };
const fmTx = (k, h) => { const f = FORM[k], v = .75 + fmLv(k) * .25; const q = (o, m) => Object.keys(o).map(i => i === 'reg' ? `毎ターンHP ${Math.round(o[i] * m * 100)}%回復` : i === 'cut' ? `受けるダメージ −${Math.round(o[i] * m * 100)}%` : `${TRN[i]} +${Math.round(o[i] * m * 100)}%`).join('・'); return [q(f.t, v * (h ? 1.5 : 1)), q(f.k, v)]; };
function fmApply(show) {
  if (!B?.fm) return; const k = B.fm, f = FORM[k], o = fmOrd(), h = fmHit(k), v = .75 + fmLv(k) * .25, M = fmMem();
  B.al.forEach(u => { const b = u.b0 ||= { at: u.at, df: u.df, mg: u.mg, sp: u.sp, cr: u.cr, T: { ...u.T } }, T = {}; add(T, f.t, v * (h ? 1.5 : 1)); if (h && M[o[f.key]] === u.u) add(T, f.k, v); ['at', 'df', 'mg', 'sp'].forEach(i => u[i] = b[i] * (1 + (T[i] || 0))); u.cr = b.cr + (T.cr || 0); u.T = { ...b.T }; ['cut', 'reg', 'pw'].forEach(i => T[i] && (u.T[i] = (u.T[i] || 0) + T[i])); });
  if (show && !B.fast) { posAll(); B.fk = ''; B.al.forEach(u => u.o && !u.mv && u.hp > 0 && burst(u.o, '#ffb03a', 8, .8, 3)); }
}
{ const p0 = posAll; posAll = () => { p0(); if (!B?.fm) return; const P = FORM[B.fm].p, o = fmOrd(), M = fmMem(), q = bcam.aspect < .95 ? 1 : 1.35; o.forEach((j, s) => { const u = B.al.find(a => a.u === M[j]); if (!u?.o || !P[s]) return; u.h0 = V3(P[s][0] * q, 0, P[s][1]); if (!u.mv) u.o.position.copy(u.h0); }); }; }
/* 敵も陣を組む。要の1体を倒すと、残りは総くずれになる */
function efSet() { const F = B.en; if (F.length < 2 || F.some(f => f.metal || f.boss) || Math.random() > .4) return; const L = F.slice().sort((a, b) => b.r - a.r || b.mhp - a.mhp)[0]; L.fl = 1; B.ef = L; F.forEach(f => { if (f === L) return; f.at *= 1.18; f.df *= 1.18; f.mg *= 1.18; }); }
{ const r0 = reap; reap = async () => { if (B?.ef && B.ef.hp <= 0) { const L = alive(B.en); B.ef = null; if (L.length) { L.forEach(f => { f.at /= 1.18; f.df /= 1.18; f.mg /= 1.18; f.skp = 1; pop(f, '総くずれ', 'buff'); }); say('要がたおれて、敵の陣がくずれた！'); sfx('crit'); await wait(550); } } await r0(); }; }
/* --- 捕食：弱った相手を食べて、その役目の技を身につける --- */
const PRS = { atk: ['まるかじり', 'phys', 1.85, 7], wall: ['石のはら', 'guard', 1.1, 6], heal: ['よくかむ', 'heal', 1.15, 7], mage: ['胃袋の嵐', 'mag', 1.15, 12, 1], fast: ['むさぼり', 'multi', .68, 8], jam: ['どくのげっぷ', 'debuff', 1, 8, 1] }, PRX = [1, 4, 10], PRC = { atk: '#d8502a', wall: '#6a7a8a', heal: '#3a9a5a', mage: '#7a4ac8', fast: '#d8901a', jam: '#8a5a9a' }, prOn = () => !!G && G.q >= 11, prLv = q => PRX.filter(n => (q?.n || 0) >= n).length, prSk = (ro, q) => { const [n, fx, pw, mp, all] = PRS[ro]; return { n, fx, pw: +(pw * (.88 + prLv(q) * .12)).toFixed(2), mp, el: q.el, ...(all ? { all: 1 } : {}), pr: 1 }; };
{ const t0 = traits; traits = (u, w) => { const r = t0(u, w), p = u.pr; if (!p) return r; if (w === 'eat' || w === W?.k && ruOn('eat')) { for (const ro in PRS) if (p[ro]) r.S.push(prSk(ro, p[ro])); } else if (p.h && prLv(p[p.h]) >= 3) r.S.push(prSk(p.h, p[p.h])); return r; }; }
const prCan = (u, d) => d && !d.boss && !d.metal && d.hp > 0 && d.hp <= d.mhp * .4 && (u.ate || 0) < 2;
async function eatB(u, d) {
  if (!prCan(u, d)) { pop(d, (u.ate || 0) > 1 ? 'おなかいっぱい' : d.boss || d.metal ? '食べられない' : 'もっと弱らせよう', 'miss'); await wait(500); return; }
  say(`${u.n}は ${d.n}を ぱくり！`); await move(u, d.h0?.clone().lerp(u.h0, .16)); burst(d.o, EL[d.el][1], 24, 1.2, 2); sfx('make'); d.hp = 0; d.rp = 1; if (d.lb) d.lb.hidden = true; u.ate = (u.ate || 0) + 1; cnt('kill'); cnt('eat');
  const m = u.H ? G.hero : mo(u.u), ro = d.d.ro, p = m.pr ||= {}, q = p[ro] ||= { n: 0 }, v = prLv(q); q.n++; q.el = d.el; q.id = d.d.id; const w = prLv(q), s = prSk(ro, q); u.sk = u.sk.filter(x => x.n !== s.n).concat(s); mend(u, u.mhp * .25); addSt(u, 'atU', .15, 3); if (w > v) { B.log.push(`${u.n}：「${s.n}」${v ? `がLv${w}に${w > 2 ? '！' : ''}` : 'を身につけた！'}`); pop(u, v ? `${s.n} Lv${w}` : `「${s.n}」！`, 'buff'); } await wait(500); await move(u, u.h0?.clone());
}
/* 敵どうしでも食べあう。弱った敵を残しておくと、別の敵の力になる */
async function foeEat(u) { if (B.eatOn !== 2 || u.metal || u.fled) return false; const t = alive(B.en).filter(f => f !== u && !f.boss && !f.metal && f.hp < f.mhp * .25 && f !== B.tg && !(f.sft >= B.rd - 1))[0]; /* 手加減した相手と、ねらっている相手は横取りしない */ if (!t || Math.random() > .3) return false; say(`${u.n}は ${t.n}を のみこんだ！`); await move(u, t.h0?.clone().lerp(u.h0, .2)); burst(t.o, EL[t.el][1], 20, 1.2, 2); sfx('no'); t.hp = 0; t.rp = 1; t.fled = 1; if (t.lb) t.lb.hidden = true; if (B.tg === t) B.tg = u; mend(u, u.mhp * .35); addSt(u, 'atU', .25, 4); B.log.push(`${t.n}は、${u.n}に食べられた`); await wait(450); await move(u, u.h0?.clone()); syncB(); return true; }
{ const d0 = doCmd; doCmd = async (u, c) => c?.eat ? eatB(u, c.t?.hp > 0 ? c.t : alive(B.en)[0]) : d0(u, c); }
{ const s0 = startBattle; startBattle = async (es, o = {}) => { const p = s0(es, o); if (B && inB && !B.r2) { B.r2 = 1; const w = !o.ar && !o.lim; if (w && ruOn('mix') && fmOn()) { B.fm = G.fm.k; fmApply(); if (!o.boss && W.k === 'mix') efSet(); if (B.fm === 'jam' && fmHit('jam')) B.en.forEach(f => f.st.push({ k: 'atD', v: .1, t: 3 })); } if (w && ruOn('eat') && prOn()) B.eatOn = W.k === 'eat' ? 2 : 1; } return p; }; }
{ const e0 = endBattle; endBattle = async (r, es, o) => { if (r === 'win' && B.fm) { const k = B.fm, v = fmLv(k); G.fm.x[k] = (G.fm.x[k] || 0) + 1; cnt('fmw'); if (fmLv(k) > v) B.log.push(`「${FORM[k].n}」がLv${fmLv(k)}になった！`); } return e0(r, es, o); }; }
/* --- 画面：陣形 --- */
let fmS = -1;
function formMenu() {
  const k = G.fm.k, f = FORM[k], o = fmOrd(), M = fmMem(), h = fmHit(k), [a, b] = fmTx(k, h);
  sheet('陣形', `<p>戦うときの並び方。<b>要の場所</b>に合った役目の仲間を置くと、隊ぜんぶの効果が1.5倍になる。戦いの途中でも組みかえられる。</p>${chips('fmk', Object.keys(FORM).map(i => [i, `${FORM[i].n}<small>Lv${fmLv(i)}　${RO[i][0]}</small>`, '#ff7a59']), k)}<div class="fmb">${f.p.map((p, s) => { const j = o[s], i = j === undefined ? null : M[j]; return `<button class="fmc${s === f.key ? ' key' : ''}${s === f.key && h ? ' hit' : ''}${fmS === s ? ' on' : ''}" style="left:${50 + p[0] * 21}%;top:${3 + (p[1] - 1.6) * 25}%" ${i === null ? 'disabled' : `data-a="fms:${s}"`}>${i === null ? '<b>空き</b>' : thumb(i === 'u' ? heroLook(null) : monLook(mo(i), null))}<small>${s === f.key ? '要・' : ''}${FSL[s]}</small></button>`; }).join('')}</div><p class="ct"><small>ふたりを順に押すと、場所が入れかわる</small></p><div class="card"><b>${f.n}　Lv${fmLv(k)}</b><p>${f.d}</p><p>全員：${a}</p><p class="${h ? 'ok' : ''}">要（${FSL[f.key]}に${RO[k][0]}）：${b}${h ? '　成立！' : ''}</p>${fmLv(k) < 3 ? `<small>この陣であと${FMX[fmLv(k)] - (G.fm.x[k] || 0)}回勝つとLv${fmLv(k) + 1}</small>` : '<small>最大まで育った</small>'}</div>${btn('fmr', 'おすすめの並びにする', 'go w')}<h4>敵の陣</h4><p>島の敵も、ときどき陣を組む。「陣の要」と出ている1体を先に倒すと、残りは総くずれになって1回動けない。</p>`, { k: '#ff7a59', stay: 1, keep: 1 });
}
A.fmk = k => { G.fm.k = k; fmS = -1; save(); formMenu(); }; A.fms = s => { s = +s; if (fmS < 0) fmS = s; else { if (fmS !== s) { const o = fmOrd(); [o[s], o[fmS]] = [o[fmS], o[s]]; G.fm.o = o; save(); sfx('ok'); } fmS = -1; } formMenu(); };
/* おすすめ：今の隊で要が成立する陣をさがす。今の陣で成立するなら、陣は変えない */
const fmBest = k => { const o = fmOrd(), M = fmMem(), j = o.findIndex(q => fmRo(M[q]) === k), s = FORM[k].key; if (j < 0 || s >= o.length) return null; [o[s], o[j]] = [o[j], o[s]]; return o; };
A.fmr = () => { const K = [G.fm.k, ...Object.keys(FORM).sort((a, b) => fmLv(b) - fmLv(a))]; for (const k of K) { const o = fmBest(k); if (o) { G.fm.k = k; G.fm.o = o; break; } } fmS = -1; save(); sfx('make'); formMenu(); };
/* --- 画面：食べた力 --- */
let prW = 'u'; function preyMenu() {
  const T0 = [G.hero, ...G.party.map(mo)].filter(Boolean); if (prW !== 'u' && !mo(+prW)) prW = 'u'; const m = U(prW), p = m.pr || {};
  sheet('食べた力', `<p>HPが40%以下の敵を「捕食」できる。食べた相手の役目に合った技が身につき、属性は最後に食べた相手のものになる。1回の戦いで、ひとり2体まで。</p>${chips('prw', T0.concat(T0.includes(m) ? [] : [m]).map(q => [q === G.hero ? 'u' : String(q.id), `${esc(q === G.hero ? G.name : nmOf(q))}<small>${Object.keys(PRS).filter(r => q.pr?.[r]).length}／6</small>`, '#22a884']), prW)}${Object.keys(PRS).map(ro => { const q = p[ro], v = prLv(q), s = prSk(ro, q || { el: 'mu', n: 1 }); return `<div class="tw jb" style="--c:${PRC[ro]}"><b>${s.n}${v ? `　Lv${v}` : ''}</b><small>${RO[ro][0]}を食べると覚える</small>${v ? `<small>${skD(s)}</small><small>最後に食べた：${SP[q.id]?.n || '？'}　全部で${q.n}体${v < 3 ? `　あと${PRX[v] - q.n}体でLv${v + 1}` : ''}</small>` : '<small>まだ食べていない</small>'}</div>`; }).join('')}<h4>気をつけること</h4><p>大喰らいの森では、敵どうしも食べあう。弱った敵を残しておくと、別の敵がのみこんで強くなる。</p>`, { k: '#22a884', stay: 1, keep: 1 });
}
A.prw = i => { prW = i; preyMenu(); }; A.prh = ro => { const p = U(prW).pr; if (prLv(p?.[ro]) < 3) return; p.h = p.h === ro ? null : ro; sfx('ok'); save(); preyMenu(); };
MNU.push(['form', '陣形', '#e8604a', 6], ['prey', '食べた力', '#1a8a6a', 11]);
{ const M0 = migrate; migrate = g => { g = M0(g); g.fm ||= { k: 'atk', o: [0, 1, 2, 3], x: {} }; return g; }; const N0 = newGame; newGame = (n, g) => ({ ...N0(n, g), fm: { k: 'atk', o: [0, 1, 2, 3], x: {} } }); }
