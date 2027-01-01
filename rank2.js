/* ===== 特別枠（格の種類）・クエストの難易度・高難易度クエスト ===== */
/* --- 特別枠：通常ランクとは別に、格の種類を示す --- */
const FRM = {
  verse: ['VERSE級', '#2b6cb0', '活躍する舞台の広さ', ['STREET', 'ENHANCED', 'HERO', 'COSMIC', 'CELESTIAL', 'ABSTRACT'].map(x => x + '級')],
  dis: ['災害級', '#a8480a', 'あばれた時に起こること', ['嵐級', '天変級', '星砕級', '極光級', '破滅級', '崩壊級', '滅亡級']],
  myth: ['神話級', '#8a6200', '語りつがれてきた存在', ['英雄級', '半神級', '古龍級', '神格級', '竜種級', '原初級', '君主級', '支配者級']],
  taboo: ['禁忌級', '#5b2a86', 'ふれてはならないもの', ['封印級', '奈落級', '終極級', '無限超越級']],
  demon: ['魔神級', '#9b1c3a', '魔の頂に立つもの', ['魔神級', '真魔神級']],
  world: ['世界級', '#0b6e63', 'ひとつの世界と同じ重さ', ['世界級']],
  ex: ['EX級', '#3a4650', '通常の物差しでは測れない、分類不能な存在。並びに上下はない', ['NULL', 'MICRO', 'VOID', 'CONCEPT', 'LAW', 'ABSOLUTE', 'END'].map(x => 'EX・' + x)],
  gen: ['創世級', '#b0246e', '世界を作り、ルールを書きかえる存在', ['開闢級', '創造級', '創世級', '全能級']]
};
/* 名のある者は、ひとりずつ決める */
const FRH = Object.fromEntries(`t91 myth 3|t92 taboo 0|t93 myth 5|t94 myth 1|t95 ex 2|t96 myth 2|t101 gen 1|t102 demon 0|t103 dis 3|t104 ex 4|t105 verse 2|t106 dis 1|t111 world 0|t112 demon 1|t113 dis 6|t114 myth 4|t115 verse 4|t116 verse 5|t121 gen 0|t122 taboo 1|t123 dis 2|t124 myth 6|t125 ex 5|t126 verse 3|t131 world 0|t132 taboo 3|t133 ex 3|t134 gen 3|t135 ex 6|t136 gen 2|gaou demon 0|zetsu ex 4|kaosu myth 7|omokage taboo 2|harumo ex 3|jigen world 0|mugenou ex 6|tenmon myth 2|platia ex 5|ryuou myth 2|glato dis 5|ootokei ex 4|mochi ex 1|ichimaru ex 0|maousei demon 0|yamiyo taboo 1|senya myth 3|kyubi myth 1|bakuran dis 4|kantei ex 0|shisomochi myth 5|chito verse 3`.split('|').map(s => { const [i, c, n] = s.split(' '); return [i, [c, +n]]; }));
const frCh = s => { let h = 7; for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0; return h; };
function frOf(d) {
  if (d.fr) return d.fr; if (FRH[d.id]) return d.fr = FRH[d.id];
  const r = d.r0 ?? d.r, a = d.look.a, h = frCh(d.id), S = (...x) => d.fr = x, up = (...t) => t.filter(x => r >= x).length;
  if (d.mt) return S('ex', r <= 3 ? 1 : r <= 5 ? 4 : r <= 7 ? 2 : 5);
  if (isH(d)) { if (r >= 3 && d.k === 'rpg') return S('myth', r >= 8 ? 3 : r >= 7 ? 1 : 0); if (r >= 5 && d.el === 'ya') return S('taboo', r >= 7 ? 1 : 0); return S('verse', up(3, 5, 8)); }
  if (r <= 1) return ['cube', 'thing', 'blob', 'egg'].includes(a) && d.el === 'mu' ? S('ex', h % 2) : S('verse', 0);
  if (['dragon', 'theropod', 'serpent', 'hydr', 'seah'].includes(a)) return r >= 5 ? S('myth', 2) : S('dis', 0);
  if (['bat', 'scor', 'skel', 'spider', 'ghost'].includes(a) || d.el === 'ya') return r >= 7 && d.el === 'ya' ? S('demon', 0) : S('taboo', up(6, 8));
  if (['angel', 'deer', 'tree', 'cent', 'candle'].includes(a)) return S('myth', r >= 7 ? 3 : r >= 6 ? 1 : 0);
  if (['cube', 'wheel', 'bookm', 'chest', 'drum', 'hous'].includes(a)) return S('ex', r <= 4 ? h % 2 : [2, 3, 4][h % 3]);
  if (['mech', 'ufo', 'trai', 'boat'].includes(a)) return S('verse', up(3, 5, 7));
  if (szOf(d) >= 2 || h % 2) return S('dis', r <= 4 ? 0 : r - 4);
  return S('verse', up(3, 5, 7));
}
const frN = d => { const [c, i] = frOf(d); return FRM[c][3][i]; }, frB = (d, solo) => `<span class="fr" style="--c:${FRM[frOf(d)[0]][1]}">${solo ? '' : '・'}${frN(d)}</span>`;
const frHit = (d, v) => { const [c, i] = v.split(':'), f = frOf(d); return f[0] === c && (i === undefined || f[1] === +i); }, frOpt = () => [['', '特別枠'], ...Object.keys(FRM).flatMap(c => [[c, `【${FRM[c][0]}】すべて`], ...FRM[c][3].map((n, i) => [`${c}:${i}`, '　' + n])])];
/* 図鑑の1体ずつの画面：ふたつの格を並べる */
const frCard = d => { const [c, i] = frOf(d), F = FRM[c], n = F[3].length; return `<div class="frc"><div><small>通常ランク（強さ）</small>${rkB(d.r)}<em>${RK.length}段の${d.r + 1}番目</em><div class="pg"><i style="width:${(d.r + 1) / RK.length * 100}%"></i></div></div><div><small>特別枠（格の種類）</small>${frB(d, 1)}<em>${F[0]}${c === 'ex' ? '：測定できない' : n > 1 ? `の${n}段中${i + 1}番目` : ''}</em>${c === 'ex' || n < 2 ? '' : `<div class="pg" style="--c:${F[1]}"><i style="width:${(i + 1) / n * 100}%"></i></div>`}</div><p>${F[2]}。</p></div>`; };
/* 図鑑の「ランク表」：通常ランク・特別枠・見比べる表 */
let frT = 0; A.frt = i => { frT = +i; dexMenu(); };
A.frg = a => { const [k, ...v] = a.split(':'); Object.assign(dF, { q: '', r: '', fr: '', el: '', o: '', vb: '', hu: '', ro: '', gz: '' }); dF[k] = v.join(':'); dK = 'all'; dN = 60; dT = 'mon'; dexMenu(); $('#sh .bd').scrollTop = 0; };
function rankTab() {
  const N = {}, M = {}; DEX.forEach(d => { const o = G.dex[d.id]?.o ? 1 : 0, [c, i] = frOf(d); for (const k of ['r' + d.r, c + i, d.r + c]) { const q = (k.startsWith(d.r + c) ? M : N)[k] ||= [0, 0]; q[0]++; q[1] += o; } });
  const cell = k => N[k] || [0, 0]; let h = `<p><b>通常ランク</b>は強さ、<b>特別枠</b>は格の種類。「Ω・COSMIC級」のように、ふたつを並べて表す。</p>${chips('frt', [[0, '通常ランク'], [1, '特別枠'], [2, '見比べる']], frT)}`;
  if (frT === 0) h += `${G.rk.map((r, i) => `<div class="li">${rkB(RK.length + i)}<span class="tx"><small>${esc(r.d || '主人公だけが作れる、新しい段')}</small></span></div>`).reverse().join('')}${RK.map((r, i) => `<button class="li rkl" data-a="frg:r:${i}">${rkB(i)}<span class="tx"><small>${fmt(cell('r' + i)[0])}種　仲間にした ${fmt(cell('r' + i)[1])}</small></span><span class="r">見る</span></button>`).reverse().join('')}`;
  if (frT === 1) h += Object.keys(FRM).map(c => `<div class="frs" style="--c:${FRM[c][1]}"><h4>${FRM[c][0]}</h4><p>${FRM[c][2]}。</p>${FRM[c][3].map((n, i) => `<button data-a="frg:fr:${c}:${i}"><b>${n}</b><small>${fmt(cell(c + i)[0])}種・仲間 ${fmt(cell(c + i)[1])}</small></button>`).join(c === 'ex' ? '' : '<i>→</i>')}</div>`).join('');
  if (frT === 2) h += `<p>たてが強さ、よこが格の種類。数は種類の数。横に動かせる。</p><div class="scx"><table><tr><th>通常</th>${Object.keys(FRM).map(c => `<th style="color:${FRM[c][1]}">${FRM[c][0]}</th>`).join('')}</tr>${RK.map((r, i) => `<tr><th>${rkB(i)}</th>${Object.keys(FRM).map(c => `<td>${M[i + c] ? fmt(M[i + c][0]) : '<span class="nn">−</span>'}</td>`).join('')}</tr>`).reverse().join('')}</table></div>`;
  return h;
}
/* ===== クエスト・依頼の難易度（モンスターのランクとは別の物差し） ===== */
const DIF = [['初級', '#3f8a3a'], ['中級', '#2b7a8a'], ['上級', '#2b62c4'], ['超級', '#6a48c8'], ['G級', '#a85a08'], ['マスターランク', '#8a6200'], ['超絶', '#c2410c'], ['超絶・廻', '#b83280'], ['地獄級', '#b91c1c'], ['超地獄級', '#a31515'], ['絶地獄級', '#8f1010'], ['超絶地獄級', '#7a0c0c'], ['極', '#4c1d95'], ['究極', '#431a86'], ['激究極', '#3a1676'], ['壊滅級', '#374151'], ['絶壊滅級', '#2b3340'], ['超絶壊滅級', '#1f2630'], ['爆絶', '#9d174d'], ['轟絶', '#1e3a8a'], ['黎絶', '#0f4c5c'], ['滅絶', '#450a0a'], ['∞級', '#000000']];
const difB = i => `<span class="df" style="--c:${DIF[i][1]}">${DIF[i][0]}</span>`, difW = i => i < 2 ? '下位クエスト' : i < 4 ? '上位クエスト' : '高難易度';
const difQ = q => q.ch < 2 ? 0 : q.ch === 2 ? q.boss ? 1 : 0 : q.ch === 3 ? 1 : q.ch === 4 ? 2 : q.ch === 5 ? q.boss ? 3 : 2 : 3, difS = s => ({ mix: 0, yok: 0, eat: 1 })[s[1]] ?? 2, difM = m => { const x = MIS.find(q => q[0] === m.k)?.[3] || 1; return x >= 2 ? 2 : x >= 1.4 ? 1 : 0; }, difG = g => g.over || g.r >= 7 ? 3 : g.r >= 5 ? 2 : g.r >= 3 ? 1 : 0;
/* --- しかけ --- */
const HGM = { rage: ['激昂', '毎ターン、攻撃が6%ずつ上がる'], regen: ['再生', '毎ターン、HPが4%もどる。毒か、構えが崩れている間は止まる'], shift: ['変転', '3ターンごとに属性が変わる'], rev: ['廻生', '倒しても一度だけ、HP60%で起き上がる'], heavy: ['重圧', '味方の回復が半分になる'], wall: ['護衛', '手下がいる間、ボスはほとんど傷つかない'], dry: ['枯渇', '毎ターン、味方のMPが8%へる'], doom: ['終焉', 'ターンが尽きると全滅する'], twice: ['連撃', 'ボスは1ターンに2回動く'], cap: ['不落', ''] };
/* 段が上がるほど：硬く・重く・激しく */
const HQC = i => 1 / (1.1 + .04 * i), HQK = [1.2, 1.2, 1.05, 1.2, 1.5, 1.4, 1.5, 1.2, 1.9, 1.5, 2, 1.15, 1.05, 1.7, 1.1, 1.45, 1, .78, 1.6], HQD = { 4: 1.3, 10: 1.35, 13: 1.5, 15: 1.15, 18: 1.25 }, HQR = i => (.36 - .009 * i) / (HQD[i] || 1), HQA = i => (1.7 + .13 * i) * HQK[i], HQB = i => 1.15 + .025 * i;
/* 難易度|名前|ボス|ランク|Lv|手下|しかけ|全滅までの番数|疾風の番数|称号の言葉|前口上 */
const HQ = `gaou|牙の王、ふたたび立つ|8|55||rage||4|牙折り|塔で敗れた魔将が、王の顔で帰ってきた。二度目の名乗りは、ない。
kyubi|覇道の頂・九つの灯が消える時|8|60|senya|wall||5|灯守り|千夜の宿が、客を帰さなくなった。灯が九つとも消える前に、止めろ。
t92|天を裂く、ふたつの雷鳴|9|64||regen shift||6|雷裂き|祭りの前の晩、空が二度割れた。落ちてくるものを、迎え撃て。
t91|廻る骸・百年目の朝は来ない|9|68||rev regen||8|廻り断ち|倒した者は、みな言った。「また、立った」と。
t95|地獄行き終電・乗客は還らず|10|71||heavy rage||6|地獄還り|時刻表にないホームに、灯がついた。切符は片道しか売っていない。
t102|業火千里・帰り道は焼け落ちた|11|74|t92|wall rage||6|業火渡り|三つの首が吐いた火は、まだ一度も消えたことがない。
t103|無間の空・墜ちつづける者たち|11|77||shift dry||7|無間破り|地面のない空で、落ちつづける。足をつけた者から、負ける。
t104|八大地獄、総がかり|12|80|t95 t102|wall rev||12|獄門閉じ|八つの地獄が、いちどに門を開けた。逃げる先も、地獄だ。
t105|極ノ一・退けば世界が終わる|12|82||heavy regen||10|極ノ一太刀|うしろには、もうだれもいない街だけがある。
t112|究極ノ問・百人の夜叉に挑め|13|84||shift rage heavy||7|究極の答え|合わせ鏡の奥で、百人目が顔を上げた。
t111|激震ノ果・海が立ち上がる日|13|86||regen rage dry||6|海割り|島だと思っていた。大陸だと思っていた。それは、動いた。
t114|国、消ゆ|14|88||rev rage||9|国守り|竜が地図の上をなぞる。なぞられた国の名を、思い出せる者はいない。
t122|大陸、沈む|15|90|t114|wall shift regen||11|大陸支え|百話目の灯が消えた夜、大陸がひとつ、話の中へ沈んだ。
t124|星、墜つ|16|92||heavy rage dry||8|星受け|聖剣の守り手が、ついに剣をぬいた。切っ先は、この星を向いている。
t123|爆ぜる天蓋・夜空の最期|16|94|t113|wall rage doom|28|10|天蓋支え|空が、食べられていく。星がひとつ消えるたび、音がひとつ消える。
t125|轟く滅び・数は尽き、声も尽きる|17|96||shift heavy rage doom|26|10|滅び止め|数えられないものが、数えられる世界を押しつぶしに来た。
t132|黎明を喰らうもの|19|97||rev shift dry doom|36|19|黎明守り|朝は来ない。朝というものが、もう食べられてしまったからだ。
t134|すべての物語の葬列|20|98|t135|wall rev heavy doom|38|18|葬列返し|最後の一行が書かれた。書いた手は、次に、あなたの名を消す。
t131|∞・終わらない終わり|21|99||rage regen shift heavy doom|30|14|終わりの先へ行く者|それはただ、そこにいる。勝った者がいないのではない。終わった戦いが、ないのだ。`.split('\n').map((s, i) => { const [b, n, r, lv, ad, g, dm, tn, tt, tx] = s.split('|'); return { i, dn: i + 4, b, n, r: +r, lv: +lv, ad: ad ? ad.split(' ') : [], g: g.split(' ').concat(i >= 4 ? 'twice' : [], 'cap'), dm: +dm || 0, tn: +tn, tt, tx, bh: 6 + i * .12 }; });
const hqN = () => Object.values(G?.hq || {}).filter(x => x.c).length, hqG = k => !!B?.o.hq && B.o.hq.g.includes(k), hqOn = i => i === 0 ? G.q >= 22 : !!G.hq[i - 1]?.c;
const HTT = [['c', '初クリア', q => `【${DIF[q.dn][0]}】${q.tt}`, () => 'クリアする'], ['t', '疾風', q => `【${DIF[q.dn][0]}・疾風】${q.tt}`, q => `${q.tn}ターン以内にクリア`], ['a', '不倒', q => `【${DIF[q.dn][0]}・不倒】${q.tt}`, () => 'だれも倒れずにクリア'], ['z', '無傷', q => `【${DIF[q.dn][0]}・無傷】${q.tt}`, () => 'ノーダメージでクリア（守りの盾で受けた分は数えない）']];
const hqT = t => { const m = /^【(.+?)(?:・(疾風|不倒|無傷))?】/.exec(t || ''); return m ? [DIF.findIndex(d => d[0] === m[1]), m[2]] : null; };
const tiB = t => { const m = hqT(t); return m && m[0] >= 0 ? `<span class="tib ${m[1] ? 'x' : ''}" style="--c:${DIF[m[0]][1]}">${esc(t)}</span>` : `「${esc(t)}」`; };
{ const T0 = TTL, H = HQ.flatMap(q => HTT.map(h => [h[2](q), `「${q.n}」を${h[3](q).replace('クリアする', 'クリア')}`])); window.TTLH = H; window.TTL0 = T0; }
/* 戦いの中のしかけ */
{ const b0 = bossEnd; bossEnd = () => {
  const q = B?.o.hq; if (!q || B.hqd === B.rd) return b0(); B.hqd = B.rd; const u = B.en[0], A0 = alive(B.al); if (A0.length < B.al.length) B.fell = 1;
  if (u.hp > 0) { if (hqG('rage')) { u.at *= 1.06; u.mg *= 1.06; } if (hqG('regen') && !(u.dn > 0) && !u.st.some(x => x.k === 'psn')) mend(u, u.mhp * .04); if (hqG('shift') && B.rd % 3 === 0) { const E = ['hi', 'mi', 'ki', 'li', 'ya'].filter(e => e !== u.el); u.el = E[(B.rd / 3 + q.i) % E.length]; const w = u.lb?.querySelector('.wk'); if (w) w.innerHTML = `弱点 ${weakOf(u.el).map(elB).join('') || 'なし'}`; const e0 = u.lb?.querySelector('small .el'); if (e0) e0.outerHTML = elB(u.el); say(`${u.n}の 属性が「${EL[u.el][0]}」に変わった！`); } }
  if (hqG('dry')) A0.forEach(a => a.mp = Math.max(0, a.mp - a.mmp * .08)); if (q.dm && u.hp > 0) { const n = q.dm - B.rd; if (n <= 0) { say('終焉の時が来た……'); A0.forEach(a => a.hp = 0); B.fell = 1; } else if (n <= 5) say(`終焉まで、あと${n}ターン`); } b0(); };
  const s0 = startBattle; startBattle = async (es, o = {}) => { const p = s0(es, o); if (o.hq && B && inB) { const u = B.en[0]; B.en.forEach(f => { f.skp = 1; f.at *= HQA(o.hq.i) * (f === u ? 1 : .6); f.mg *= HQA(o.hq.i) * (f === u ? 1 : .6); }); } return p; };
  const t0 = subTurn; subTurn = async () => { const u = B?.o.hq && hqG('twice') ? B.en[0] : null; if (u && u.hp > 0 && !(u.dn > 0) && !u.tel && !u.pz && B.rd > 1 && alive(B.al).length) { B.cur = u; say(`${u.n}の 二度目の動き！`); await wait(300); if (Math.random() < .6) await useSk(u, pick(u.sk), null); else await basic(u, null); await reap(); B.cur = null; } return t0(); };
  const r0 = reap; reap = async () => { if (B?.o.hq && hqG('rev') && !B.rvd && B.en[0].hp <= 0) { const u = B.en[0]; B.rvd = 1; u.hp = Math.round(u.mhp * .6); u.stc = u.stm; u.dn = 0; u.tel = null; u.skp = 0; if (u.lb) u.lb.hidden = false; burst(u.o, '#b06aff', 40, 1.8, 3); sfx('crit'); say(`${u.n}は 起き上がった！`); await wait(900); } if (B && B.al.some(a => a.hp <= 0)) B.fell = 1; return r0(); };
  const h0 = hit; hit = (a, d, p, o) => { const v = d.hp, x = h0(a, d, p, o); if (!d.foe && d.hp < v && B?.al.includes(d)) B.hurt = 1; return x; };
  const g0 = bigHit; bigHit = async u => { const H0 = B.al.map(a => a.hp); if (B.o.hq && u.tel) u.tel.p *= HQB(B.o.hq.i); await g0(u); if (B && B.al.some((a, i) => a.hp < H0[i])) B.hurt = 1; };
  const e0 = endBattle; endBattle = async (r, es, o) => { if (o.hq) o.hqr = { rd: B.rd, fell: !!B.fell || B.al.some(a => a.hp <= 0), hurt: !!B.hurt }; return e0(r, es, o); };
  const a0 = afterWin; afterWin = async (es, o) => { if (!o.hq) return a0(es, o); await hqWin(o.hq, o.hqr); }; }
async function hqWin(q, R) {
  const H = G.hq[q.i] ||= { n: 0 }, nw = [], W0 = [], g = []; H.n++; H.b = Math.min(H.b || 99, R.rd); const ok = { c: 1, t: R.rd <= q.tn, a: !R.fell, z: !R.hurt };
  HTT.forEach(([k, , f]) => { if (!ok[k] || H[k]) return; H[k] = dayK(); const t = f(q); if (!G.titles.includes(t)) G.titles.push(t); nw.push(t); W0.push(k === 'c' ? { gold: 8000 * (q.i + 1), mana: 200 + q.i * 60, mat: { star: 6 + q.i * 2, crys: 10 + q.i } } : { mat: { star: 3 + q.i }, med: ['b', 2] }); });
  if (!nw.includes(HTT[0][2](q))) W0.push({ gold: 2500 * (q.i + 1), mana: 60 + q.i * 15, mat: { star: 1 + (q.i >> 2) } });
  const S = { gold: 0, mana: 0, mat: {} }; W0.forEach(w => { S.gold += w.gold || 0; S.mana += w.mana || 0; for (const k in w.mat) S.mat[k] = (S.mat[k] || 0) + w.mat[k]; if (w.med) S.med = ['b', (S.med?.[1] || 0) + w.med[1]]; }); g.push(...give(S)); save(); sfx('rare');
  await dlg(`<div class="hqw" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}　突破</small><h3>${q.n}</h3>${nw.length ? `<p>称号を手に入れた</p>${nw.map(t => `<div>${tiB(t)}</div>`).join('')}` : ''}<ul>${HTT.slice(1).map(h => `<li class="${ok[h[0]] ? 'ok' : ''}">${ok[h[0]] ? '✓' : '・'} ${h[1]}：${h[3](q)}</li>`).join('')}</ul><p>${R.rd}ターン（自己最短 ${H.b}ターン）</p><div class="p">${g.join('\n')}</div>${H.n === 1 ? `<p>主人公の力が、一段上がった。${HQ[q.i + 1] ? `<br><b>${DIF[q.dn + 1][0]}の依頼が開いた。</b>` : ''}</p>` : ''}</div>${nw.length ? `<div class="rw"><button class="bt" data-r="0">あとで</button><button class="bt go" data-r="1">称号をつける</button></div>` : '<button class="bt go w" data-r="0">つづける</button>'}`).then(v => { if (v && nw.length) { G.title = nw.at(-1); save(); toast('称号をつけた'); } });
}
/* --- クエスト画面 --- */
let qbT = 0, qbH = null; A.qbt = i => { qbT = +i; qbMenu(); $('#sh .bd').scrollTop = 0; };
const qbRow = (b, s, r = '', a = '') => `<${a ? 'button' : 'div'} class="li" ${a ? `data-a="${a}"` : ''}><span class="tx"><b>${b}</b><small>${s}</small></span>${r ? `<span class="r">${r}</span>` : ''}</${a ? 'button' : 'div'}>`;
function qbMenu() {
  newDay(); const reg = G.q >= 19; if (G.cnt.reg) fillMis(); let h = chips('qbt', [[0, '下位'], [1, '上位'], [2, '高難易度'], [3, '記録と称号']], qbT);
  if (qbT < 2) { const R = {}, ad = (i, x) => (R[i] ||= []).push(x); QST.slice(0, G.q + 1).forEach((q, i) => ad(difQ(q), qbRow(q.n, `物語　第${q.ch}章`, i < G.q ? '<span class="ok">達成</span>' : '今の目的', i < G.q ? '' : 'qlog2')));
    SQ.filter(s => G.q >= Math.max(WQ[s[1].startsWith('r:') ? 'gate' : s[1]] || 0, s[4].q || 0)).forEach(s => ad(difS(s), qbRow(`${SP[s[0]].n}の頼みごと`, `${sqD(s[0])}　${s[1].startsWith('r:') ? RM[s[1].slice(2)].n : WD[s[1]].n}`, { 1: '進行中', 2: '<span class="ok">達成</span>' }[G.sq[s[0]]] || '受けられる')));
    G.day0.l.forEach((m, i) => ad(difM(m), qbRow(misText(m), '今日の日課', G.day0.got.includes(i) ? '<span class="ok">達成</span>' : `${m.p}／${m.n}`, 'qbl'))); if (reg) { G.mis.forEach(m => ad(difM(m), qbRow(misText(m), 'ギルドの依頼', `${m.p}／${m.n}`, 'qbg'))); G.gates.forEach(g => ad(difG(g), qbRow(`${RKT.gate[g.r]}の門を閉じる`, '門都カナメ', g.done ? '<span class="ok">達成</span>' : '開いている'))); }
    h += `<p>${qbT ? '<b>上位クエスト</b>　上級 → 超級' : '<b>下位クエスト</b>　初級 → 中級'}。難易度は依頼のむずかしさで、モンスターのランクとは別の物差し。</p>` + (qbT ? [2, 3] : [0, 1]).map(i => `<h4>${difB(i)}<small class="sr">${(R[i] || []).length}件</small></h4>${(R[i] || []).reverse().slice(0, 30).join('') || '<p>まだない。物語を進めると増える。</p>'}`).join(''); }
  if (qbT === 2) { h += `<p>G級から始まる、命がけの依頼。ひとつ突破すると次が開き、主人公も強くなる。</p>${HQ.map(q => { const o = hqOn(q.i), H = G.hq[q.i] || {}; return o ? `<button class="hq" style="--c:${DIF[q.dn][1]}" data-a="hq:${q.i}"><small>${DIF[q.dn][0]}</small><b>${q.n}</b><span>${HTT.map(t => `<i class="${H[t[0]] ? 'on' : ''}">${t[1]}</i>`).join('')}</span></button>` : `<div class="hq no" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}</small><b>${q.n}</b><span>${q.i ? `${DIF[q.dn - 1][0]}を突破すると開く` : '第5章をクリアすると開く'}</span></div>`; }).join('')}`; }
  if (qbT === 3) h += `<div class="card ct"><small>今の称号</small><p>${tiB(G.title)}</p>${btn('dxt2', 'ほかの称号を選ぶ', 's')}</div><h4>高難易度の記録　${hqN()}／${HQ.length}</h4>${HQ.filter(q => G.hq[q.i]?.c).reverse().map(q => { const H = G.hq[q.i]; return `<div class="hqr" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}</small><b>${q.n}</b><small>勝利 ${H.n}回　最短 ${H.b}ターン　初クリア ${H.c}</small>${HTT.map(t => { const n = t[2](q); return H[t[0]] ? `<button data-a="tiq:${q.i}:${t[0]}" aria-pressed="${G.title === n}">${tiB(n)}<em>${G.title === n ? '表示中' : 'つける'}</em></button>` : `<div><span>${t[1]}：${t[3](q)}</span><em>未達成</em></div>`; }).join('')}</div>`; }).join('') || '<p>まだ記録はない。</p>'}`;
  sheet('クエスト', h, { k: qbT === 2 ? '#3a1020' : '#b0481a', stay: 1, keep: stackS.length });
}
A.qlog2 = () => nav(questLog, qbMenu); A.qbl = () => nav(() => liveMenu('mis'), qbMenu); A.qbg = () => nav(() => guildMenu(1), qbMenu); A.dxt2 = () => { dT = 'ttl'; ttG = hqN() ? 1 : 0; nav(dexMenu, qbMenu); };
A.tiq = a => { const [i, k] = a.split(':'), q = HQ[+i]; if (!G.hq[+i]?.[k]) return; G.title = HTT.find(t => t[0] === k)[2](q); sfx('make'); save(); qbMenu(); };
A.hq = i => { qbH = +i; nav(hqMenu, qbMenu); };
function hqMenu() { const q = HQ[qbH], d = SP[q.b], H = G.hq[q.i] || {}, T = [...G.party.map(mo).filter(Boolean)], av = Math.round([G.hero.lv, ...T.map(m => m.lv)].reduce((a, b) => a + b, 0) / (T.length + 1)); sheet(DIF[q.dn][0], `<div class="hqh" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}</small><h3>${q.n}</h3><p>${q.tx}</p></div><div class="hv">${live(d.look)}<div><b>${d.n}</b><small>${rkB(q.r, d)}</small><small>${elB(d.el)}Lv${q.lv}　弱点 ${weakOf(d.el).map(elB).join('') || 'なし'}</small>${q.ad.length ? `<small>手下：${q.ad.map(x => SP[x].n).join('、')}</small>` : ''}</div></div><p class="${av < q.lv - 8 ? 'bad' : ''}">自分たちの平均 Lv${av}${av < q.lv - 8 ? '　このままでは、まず勝てない' : ''}</p><h4>しかけ</h4><ul>${q.g.map(g => `<li><b>${HGM[g][0]}</b>　${g === 'doom' ? `${q.dm}ターンで全滅する` : g === 'cap' ? `ボスが1ターンに受けるダメージは、最大HPの${Math.round(HQR(q.i) * 100)}%まで` : HGM[g][1]}</li>`).join('')}</ul><p><b>完全防御</b>　守りの盾がある仲間が「防御」した番は、ダメージを受けない。「無傷」をねらう時の切り札。最初のターン、敵は動かない。</p><h4>もらえる称号</h4>${HTT.map(t => `<div class="li"><span class="tx">${tiB(t[2](q))}<small>${t[3](q)}</small></span><span class="r ${H[t[0]] ? 'ok' : ''}">${H[t[0]] ? '取得済み' : '未取得'}</span></div>`).join('')}<p>負けても、失うものはない。</p>${btn('hqg:' + q.i, '挑む', 'go w')}`, { k: DIF[q.dn][1], stay: 1, keep: stackS.length }); }
const hqES = q => [{ id: q.b, lv: q.lv, rk: q.r, dm: q.pm || 1 }, ...q.ad.map(id => ({ id, lv: q.lv - 6, rk: Math.max(6, q.r - 2), dm: 1.6 }))];
A.hqg = async i => { const q = HQ[+i]; if (!hqOn(q.i) || DG) return DG && toast('部屋から出てから挑もう'); if (!await ask(`<small>${DIF[q.dn][0]}</small><br>${q.n}`, '逃げることはできない。挑む？', '挑む')) return; shutAll(); startBattle(hqES(q), { boss: 1, bh: q.bh, hq: q }); };
MNU.push(['qb', 'クエスト', '#b0481a', 2]);
/* --- 称号の一覧：ふつう／高難易度 --- */
let ttG = 0; A.ttg = i => { ttG = +i; dexMenu(); };
const ttlTab = () => { const L0 = ttG ? TTLH : TTL0(), h = L0.filter(t => G.titles.includes(t[0])).length; return `<div class="card ct"><small>今の称号</small><p>${tiB(G.title)}</p></div>${chips('ttg', [[0, 'ふつうの称号'], [1, '高難易度の称号']], ttG)}<p>手に入れた称号 ${h}／${L0.length}。押すと名のれる。</p>${L0.map(([t, c], i) => { const o = G.titles.includes(t), m = hqT(t), op = !ttG || o || hqOn(i >> 2); return `<button class="li" data-a="${o ? 'ti2:' + t : 'x'}" aria-pressed="${G.title === t}"><span class="tx"><b>${o ? tiB(t) : m ? `${DIF[m[0]][0]}${m[1] ? '・' + m[1] : ''}` : '？？？'}</b><small>${op ? c : 'まだ開いていない'}</small></span><span class="r ${o ? 'ok' : ''}">${o ? G.title === t ? '使用中' : '取得済み' : '未取得'}</span></button>`; }).join('')}`; };
