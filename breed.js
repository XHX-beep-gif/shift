/* ===== 配合：親の「題材」と「体」をかけ合わせて、新しい子が生まれる =====
   同じ組み合わせなら、いつも同じ候補が出る（順番は関係ない） */
const bdBi = d => d._bi ??= d.nw === 3 ? d.bi : (() => { const t = clamp(szOf(d) - 1, 0, 3), L = BODS.map((b, i) => i).filter(i => BODS[i].a === d.look.a), M = L.length ? L : BODS.map((b, i) => i).filter(i => BODS[i].t === t); return M.slice().sort((x, y) => Math.abs(BODS[x].t - t) - Math.abs(BODS[y].t - t))[0]; })();
const bdMo = d => d._mo ??= d.m || (() => { const k = MOI[d.k] ? d.k : MWK[hs2(d.id) % MWK.length], L = MOI[k].filter(m => m.el === d.el), M = L.length ? L : MOI[k]; return M[hs2(d.id) % M.length]; })();
const mkId = (m, bi) => `w${m.k[0]}${String(m.mi).padStart(2, '0')}b${bi}`, tB = [0, 1, 2, 3].map(t => BODS.map((b, i) => i).filter(i => BODS[i].t === t));
const BRH = new Set(BR.flatMap(([x, y]) => [x, y]).filter(i => SP[i] && isH(SP[i]))), OLD = {}; DEX.forEach(d => { if (d.nw !== 3 && !isH(d) && !d.mt && !BOSSID.includes(d.id) && d.r < 8) (OLD[d.k + d.r] ||= []).push(d.id); });
/* 人は、モンスターを相手にえらぶと「手伝い」になる。手伝った人は、旅立たずに残る */
const canB = m => !!SP[m.sp];
/* 親の格：生まれつきのランク（受けついだ分もふくむ）。子は、これに見合うランクで生まれる */
const bR0 = m => Math.min(7, SP[m.sp].r + (m.hr || 0)), bOLD = (k, r) => OLD[k + r] || ['mix', 'yok', 'eat', 'rpg', 'gate'].map(q => OLD[q + r]).find(Boolean);
/* 親のレベルの条件は、なし（lk はいつも0） */
const bNeed = (d, A, B0) => { const u = d.r - Math.max(A.r, B0.r); return u <= 0 ? 20 : u === 1 ? 24 + d.r * 4 : u === 2 ? 40 + d.r * 6 : 60 + u * 12; };
/* SSより上の親どうしなら、塔の主が生まれることがある */
const KW = { tp: ['頂', '#2a2452'], sp: ['特別', '#c0392b'], mx: ['かけ合わせ', '#1f7fc4'], up: ['進化', '#b8600a'], fm: ['一族', '#2f8a4e'], rk: ['ランク上', '#7a3ab8'], ch: ['変わり種', '#b83a7a'], eq: ['親と同じ', '#566a74'] };
kids = (a, b) => {
  const A = SP[a.sp], B0 = SP[b.sp], o = [], sum = a.lv + b.lv, ra = bR0(a), rb = bR0(b), hh = isH(A) !== isH(B0), rm = isH(A) ? rb : ra, av = hh ? Math.max(rm, Math.min(Math.round((ra + rb) / 2), rm + 1)) : Math.round((ra + rb) / 2 + .01), ad = (id, w, nd) => { const d = SP[id]; if (!d || o.some(x => x.id === id)) return; const n = nd ?? bNeed(d, A, B0), T = d.r > 7 ? d.r : w === 'eq' ? id === a.sp ? ra : rb : Math.min(7, w === 'up' ? av + 1 : w === 'ch' ? av - 1 : w === 'rk' ? Math.max(ra, rb) + 1 : av), rk = Math.max(d.r, T); o.push({ id, w, nd: n, lk: 0, nw: G.dex[id]?.o ? 0 : 1, rk, hr: rk - d.r }); };
  BR.forEach(([x, y, z]) => { if ((x === a.sp && y === b.sp) || (y === a.sp && x === b.sp)) ad(z, 'sp', 20); });
  if (!isH(A) && !isH(B0)) {
    const [P, Q] = [A, B0].sort((x, y) => x.id < y.id ? -1 : 1), h = hs2(P.id + '+' + Q.id), mp = bdMo(P), mq = bdMo(Q), bp = bdBi(P), bq = bdBi(Q), t = Math.max(BODS[bp].t, BODS[bq].t), nt = Math.min(3, t + 1), same = (id, d) => id === d.id;
    [[mp, bq], [mq, bp]].forEach(([m, i]) => { const id = mkId(m, i); if (!same(id, P) && !same(id, Q)) ad(id, 'mx'); });
    [P, Q].forEach(d => { if (d.fam && d.gt !== 'h') { const n = DEX.find(x => x.fam === d.fam && x.st === d.st + 1); if (n) ad(n.id, 'fm'); } });
    ad(mkId(mp, tB[nt][h % tB[nt].length]), 'up'); ad(mkId(mq, tB[nt][(h >>> 5) % tB[nt].length]), 'up');
    const r = Math.min(7, Math.max(ra, rb) + 1), L = OLD[P.k + r] || OLD[Q.k + r] || bOLD(P.k, r); if (L) ad(L[(h >>> 3) % L.length], 'rk');
    { const u = Math.min(uRank(a), uRank(b)), R = Math.min(21, u + 1); if (u >= 8) ad(TOP[R][(h >>> 2) % TOP[R].length], 'tp', 120 + (R - 9) * 6); }
    const k = (h >>> 7) % 2 ? mp.k : mq.k, c = MOI[k][(mp.mi + mq.mi + 1 + (h >>> 4) % 9) % 62]; ad(mkId(c, (h >>> 6) % 2 ? bp : bq), 'ch');
  }
  if (hh) { const H = isH(A) ? A : B0, M = isH(A) ? B0 : A, h = hs2(H.id + '+' + M.id), mh = bdMo(H), mm = bdMo(M), bm = bdBi(M), t = BODS[bm].t, nt = Math.min(3, t + 1); [[mh, bm, 'mx'], [mh, tB[nt][h % tB[nt].length], 'up'], [mm, tB[nt][(h >>> 5) % tB[nt].length], 'up'], [MOI[mh.k][(mh.mi + mm.mi + 1 + (h >>> 4) % 9) % 62], bm, 'ch']].forEach(([m, i, w]) => { const id = mkId(m, i); if (id !== M.id) ad(id, w); }); if (M.fam && M.gt !== 'h') { const n = DEX.find(x => x.fam === M.fam && x.st === M.st + 1); if (n && !isH(n)) ad(n.id, 'fm'); } }
  /* 何も生まれない組み合わせは作らない：いちばん条件のやさしい1体は、かならず生まれる */
  if (o.length && o.every(k => k.lk)) { const k = o.slice().sort((x, y) => x.nd - y.nd || SP[x.id].r - SP[y.id].r)[0]; k.lk = 0; k.nd = 20; }
  if (!isH(A)) ad(a.sp, 'eq', 20); if (!isH(B0)) ad(b.sp, 'eq', 20); return o;
};
/* --- 画面 --- */
let bQ = { q: '', s: 'lv', el: '', gz: '', rk: '', box: 0, asc: 0 }, bSide = 'A', bLim = 40, bAll = 0;
const bPar = (m, s) => `<button class="bpk" data-a="bp:${s}" style="--c:${m ? rkC(uRank(m)) : '#9fb0b8'}">${m ? `${thumb(monLook(m, null))}<b>${esc(nmOf(m))}</b><small>${rkB(uRank(m), SP[m.sp])}${szB(mSz(m))}${elB(SP[m.sp].el)}</small><small>Lv${m.lv}${m.pl ? '　+' + m.pl : ''}</small><em>えらび直す</em>` : `<span class="bpp">＋</span><b>親${s === 'A' ? '1' : '2'}をえらぶ</b>`}</button>`;
brdV = () => {
  const a = mo(bA), b = mo(bB); let h = `<div class="bpr">${bPar(a, 'A')}<i>×</i>${bPar(b, 'B')}</div>`, ft = '';
  if (a && b) {
    const K0 = kids(a, b), ok = K0.filter(k => !k.lk); if (!K0.length) { h += '<p class="bad">この組み合わせからは生まれない。人どうしでは生まれないので、もう1体はモンスターをえらぼう。</p>'; return sheet('配合', h, { keep: 1, stay: 1, k: '#e0604a' }); }
    if (!K0.some(k => k.id === bK)) { bK = (ok.find(k => k.nw) || ok[0] || K0[0]).id; bAll = 0; } const c = K0.find(k => k.id === bK), d = SP[bK], S0 = allSk(a).concat(allSk(b)).filter((s, i, L0) => L0.findIndex(x => x.n === s.n) === i), sum = a.lv + b.lv;
    h += `<h4>生まれる子をえらぶ<small class="sr">新しい子 ${K0.filter(k => k.nw).length}体</small></h4><div class="bkg">${K0.map(k => { const q = SP[k.id]; return `<button class="bkc${k.lk ? ' lk' : ''}" data-a="bk:${k.id}" aria-pressed="${bK === k.id}"><i class="bkw" style="background:${KW[k.w][1]}">${KW[k.w][0]}</i>${k.nw ? '<i class="bkn">NEW</i>' : ''}${thumb(q.look)}<b>${q.n}</b><small>${rkB(k.rk, k.hr ? undefined : q)}${szB(szOf(q))}${elB(q.el)}</small>${k.lk ? `<small class="bkl">合計Lv${k.nd}から</small>` : ''}</button>`; }).join('')}</div>`;
    h += `<div class="card"><b>${d.n}</b>　<small>${RO[d.ro][0]}・${szB(szOf(d))}${SZT[szOf(d)]}</small><p>${d.eco}</p>${c.lk ? `<p class="bad">親のレベルの合計が${c.nd}になると生まれる（今は${sum}）。</p>` : ''}</div>`;
    h += `<h4>受けつぐ技<small class="sr">${bS.length}／4</small></h4><div class="rw">${btn('bau', 'おまかせで選ぶ')}${bS.length ? btn('bcl', '選び直す') : ''}</div><div class="bsk">${S0.slice().sort((x, y) => bS.includes(y.n) - bS.includes(x.n)).slice(0, bAll ? 99 : 8).map(s => `<button data-a="bs:${esc(s.n)}" aria-pressed="${bS.includes(s.n)}"><b>${esc(s.n)}</b><small>${skD(s)}</small></button>`).join('')}</div>${S0.length > 8 && !bAll ? btn('bal', `技をもっと見る（あと${S0.length - 8}）`, 'w') : ''}`;
    ft = `<div class="bft">${btn('bgo', c.lk ? `合計Lv${c.nd}で生まれる` : `${d.n}を配合する`, 'go w', c.lk)}</div>`;
  } else h += `<p>親を2体えらぶと、生まれる子の候補が出る。${brFr() ? 'はじめての1回だけは、親も手元に残る。' : '親は技を託して旅立つ。'}</p><div class="card"><b>生まれる子の決まり方</b><p>・かけ合わせ：片方の題材と、もう片方の体がまざる<br>・進化：もっと大きな姿になる<br>・一族：同じ一族の次の姿になる<br>・ランク上：親より上のランクの子<br>・特別：決まった二体だけの組み合わせ</p><p>子のランクは、親2体のランクに見合う高さになる。</p><p>人をえらぶと「手伝い」になる。手伝った人は、旅立たずに残る。</p><p>親のレベルは、いくつでもいい。</p></div>`;
  sheet('配合', h + ft, { keep: 1, stay: 1, k: '#e0604a' });
};
/* 親えらび：名前で探す・並べかえ・しぼりこみ */
const BSO = [['lv', 'レベル'], ['rk', 'ランク'], ['pw', '強さ'], ['nw', '新しい子が多い'], ['id', '手に入れた順'], ['nm', '名前']];
const bList = () => {
  const o = mo(bSide === 'A' ? bB : bA), q = kana(bQ.q), L = G.mo.filter(m => { const d = SP[m.sp]; return m !== o && canB(m) && (!o || !isH(d) && !isH(SP[o.sp]) || kids(m, o).length) && (!bQ.el || d.el === bQ.el) && (!bQ.gz || szOf(d) === +bQ.gz) && (bQ.rk === '' || !SP[m.sp].fr && uRank(m) === +bQ.rk) && (!bQ.box || !inTm(m.id)) && (!q || kana(nmOf(m) + d.n).includes(q)); }), C = new Map(), nk = m => { if (!o) return 0; if (!C.has(m)) C.set(m, kids(m, o).filter(k => k.nw && !k.lk).length); return C.get(m); };
  const K = { lv: m => m.lv, rk: m => uRank(m) * 100 + m.lv, pw: m => powr(m), nw: m => nk(m) * 1e3 + m.lv, id: m => m.id }, k = K[bQ.s]; if (bQ.s === 'nm') L.sort((a, b) => kana(nmOf(a)).localeCompare(kana(nmOf(b)), 'ja')); else { const V = new Map(L.map(m => [m, k(m)])); L.sort((a, b) => V.get(b) - V.get(a)); } if (bQ.asc) L.reverse(); return [L, nk, o];
};
const bListR = () => { const e = $('#bpl'); if (!e) return; const [L, nk, o] = bList(); $('#bpn').textContent = `${fmt(L.length)}体`; e.innerHTML = L.slice(0, bLim).map(m => { const n = nk(m), t = m.lv < 10 ? 'Lv10から' : o ? n ? `<i class="bkn s">新${n}</i>` : '' : ''; return mLi(m, m.lv < 10 ? 'no10' : `bq:${bSide}:${m.id}`, t + (inTm(m.id) ? `<small>${G.party.includes(m.id) ? 'スタメン' : '控え'}</small>` : '')); }).join('') + (L.length > bLim ? btn('bpm', `もっと見る（あと${fmt(L.length - bLim)}体）`, 'w') : '') || '<p>あてはまる仲間がいない。</p>'; };
const bPick = () => { const s = (k, O) => `<select data-bq="${k}" aria-label="${O[0][1]}">${O.map(([v, n]) => `<option value="${v}" ${String(bQ[k]) === String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select>`, o = mo(bSide === 'A' ? bB : bA); sheet(`親${bSide === 'A' ? '1' : '2'}をえらぶ`, `${o ? `<p>相手：<b>${esc(nmOf(o))}</b>　「新」は、まだ仲間にしていない子が生まれる数。</p>` : ''}<div class="bfl"><input id="bpq" type="search" placeholder="名前で探す" value="${esc(bQ.q)}" autocomplete="off" aria-label="名前で探す"><div class="bfs">${s('s', BSO.filter(x => o || x[0] !== 'nw').map(([v, n]) => [v, n + '順']))}<button class="bt" data-a="bpa">${bQ.asc ? '↑ 低い順' : '↓ 高い順'}</button></div><div class="bfs3">${s('el', [['', '属性'], ...Object.keys(EL).map(k => [k, EL[k][0]])])}${s('gz', [['', 'サイズ'], [1, 'S'], [2, 'M'], [3, 'G'], [4, '超']])}${s('rk', [['', 'ランク'], ...Array.from({ length: maxR() + 1 }, (_, i) => [i, rkN(i)])])}</div><div class="rw">${btn('bpb', bQ.box ? '✓ ボックスの子だけ' : 'ボックスの子だけ', bQ.box ? 'go' : '')}<span id="bpn"></span></div></div><div id="bpl"></div>`, { keep: 1, k: '#e0604a' }); bListR(); };
A.bp = s => { stackS.push(brdV); bSide = s; bLim = 40; const o = mo(s === 'A' ? bB : bA); if (!o && bQ.s === 'nw') bQ.s = 'lv'; bPick(); };
A.bpa = () => { bQ.asc ^= 1; bPick(); }; A.bpb = () => { bQ.box ^= 1; bPick(); }; A.bpm = () => { bLim += 40; bListR(); }; A.bal = () => { bAll = 1; brdV(); }; A.bcl = () => { bS = []; brdV(); };
A.bau = () => { const a = mo(bA), b = mo(bB), L = allSk(a).concat(allSk(b)).filter((s, i, X) => X.findIndex(x => x.n === s.n) === i), d = SP[bK], v = s => (s.pw || .5) * (s.el === d.el ? 1.3 : 1) * (s.all ? 1.5 : 1), h = L.filter(s => s.fx === 'heal').sort((x, y) => v(y) - v(x))[0], O = L.filter(s => s !== h).sort((x, y) => v(y) - v(x)); bS = [...(h && d.ro === 'heal' ? [h] : []), ...O, ...(h ? [h] : [])].filter((s, i, X) => X.indexOf(s) === i).slice(0, 4).map(s => s.n); brdV(); };
{ const g0 = A.bgo; A.bgo = async () => { const a = mo(bA), b = mo(bB), k = a && b && kids(a, b).find(x => x.id === bK); if (!k || k.lk) return toast('まだ生まれない。親のレベルを上げよう'); await g0(); }; }
document.addEventListener('input', e => { if (e.target.id === 'bpq') { bQ.q = e.target.value.trim(); bLim = 40; bListR(); } }); document.addEventListener('change', e => { const k = e.target.dataset?.bq; if (k) { bQ[k] = e.target.value; bLim = 40; bListR(); } });
