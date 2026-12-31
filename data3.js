/* ===== 追加の仲間と敵 ===== */
/* id|名前|系統|ランク|属性|役割|見た目|生態|モチーフ/…|オリジナル/…|入手|方向性|時間帯|天気
   入手 s:場所(スカウト) b:配合 e:卵 g:ガチャ v:イベント q:クエスト n:元の種(名付け進化) a:因子(吸収生成) l:場所(伝説) k:鍵や門 */
const RAWX = `
awamaru|アワマル|mix|1|mi|wall|crab ff8a7a ffe8d0 ff5a4a eye=o cheek=1|泡で巣を作り、中に小さな貝を住まわせる。|横に広い甲殻と大きなはさみ/波打ちぎわで最初に会う守り役/守備が高く動きは遅い|はさみが洗濯ばさみの形/泡の巣を貸し出す|s:浜辺|かわいい||
tobiuo|トビウーナ|mix|2|mi|fast|fish 4ab0e8 ffffff ffd040 eye=v|風の強い日だけ、海から三十歩ぶん飛んでくる。|ひれを広げて飛ぶ魚の体/素早さで先手をとる役割/特定の天気でだけ現れる条件|飛んだ距離を砂に書き残す/着地がいつも下手|s:浜辺|変な||風
hoshiko|ホシノコ|mix|2|li|heal|star ffe05a fffbe0 ff9a4a eye=o cheek=1|夜の砂浜に落ちてくる。願いごとは三つまで聞く。|五つの角をもつ星型の小さな体/回復で仲間を支える役割/夜の浜でだけ会える出会い|願いを砂に書いて覚える/朝になると石のふりをする|s:浜辺|かわいい|夜|
saikoron|サイコロン|mix|1|mu|jam|cube f8f4ec ffffff e0483a eye=o|転がって出た目の数だけ、友だちに親切にする。|角ばった立方体の珍しい輪郭/運まかせの行動をする妨害役/草原の低ランクの変わり者|出た目で性格が変わる/一の目だけ赤くて自慢|s:ひだまり草原|変な||
kerotan|ケロッタン|mix|1|mi|atk|frog 6ac85a f4ffd0 ff9a3a eye=o cheek=1|雨の日の合唱の、いちばん低い音を担当する。|頭の上に飛び出た大きな目/雨の日に増える水辺の生き物/跳ねてぶつかる単純な攻撃|水たまりの深さを当てる名人/低音で草を揺らす|s:ひだまり草原|かわいい||雨
tamagoro|タマゴロ|mix|1|mu|wall|egg fff0d0 ffffff ff9a7a eye=o cheek=1|割れた殻のまま一生すごすと決めた、のんびり屋。|殻をかぶったままの丸い体/卵からしか生まれない入手方法/どの系統とも配合しやすい素材役|殻の模様が毎朝変わる/殻の中にお茶を置いている|e|かわいい||
hachimiru|ハチミール|mix|3|ki|heal|bug ffc83a fff4c8 5a3a2a eye=o band=1 wing=insect cheek=1|花の蜜より、だれかの笑い声を集めて巣に貯める。|しま模様と透明な羽の虫の姿/蜜で仲間を回復する役割/虫と植物の配合で生まれる|笑い声から蜜を作る/おしりの先がスプーン|b|かわいい||
rousokun|ロウソクン|mix|3|hi|mage|candle f4ecd8 ffffff c88a3a eye=c|溶けたぶんだけ昔のことを忘れ、固まると思い出す。|炎をのせた燭台の体/炎の魔法を使う後衛/暗い時間にだけ歩きだす|溶けると物忘れする体/誕生日の歌に弱い|s:奥の林|神秘|夕夜|
takotsumi|タコツミ|mix|4|ya|jam|octo a84a8a ffc8e0 ffd8a0 eye=v|八本の足で八つの将棋を同時に指し、全部いい勝負。|丸い頭と八本の足/足を使った多彩な妨害/夜の海辺に出る中ランクの強敵|八面指しが趣味/墨で棋譜を残す|s:浜辺|変な|夕夜|
hanajika|ハナジカ|mix|5|ki|heal|deer d8a878 fff4e0 8a6a4a eye=o antler=1 bloom=1|角に咲く花で季節が分かる。朝つゆを飲みに来る。|枝角をもつ長い脚の獣/朝の森にだけ立つ美しい姿/上位の回復役になる格付け|角の花が季節で変わる/花びらを手紙にする|s:奥の林|美しい|朝|
fuusen|フウセンクジラ|mix|6|li|wall|fish 8ab8ff ffffff ffb0d0 eye=c spout=1 sz=1.45|空を泳ぐ。しぼむと手のひらに乗るほど小さくなる。|空に浮かぶ巨大な鯨の影/体力がとても高い大型の壁役/高ランクの配合でたどりつく目標|ため息で体がしぼむ/潮のかわりに紙ふぶきを吹く|b|神秘||
bagetto|ドラバゲット|mix|5|hi|atk|dragon c8803a ffe8b8 7a3a1a eye=v horn=2 wing=bat plate=1 sz=1.1|焼き上がりを知らせる鳴き声が、島の目覚まし。|小竜が大きく育った進化後の姿/甲殻のような硬い背中/炎と体当たりの両方を使う|背中が焼きたての皮の模様/尾で生地をこねる|n:dorako|かっこいい||
shisomochi|始祖モチルン・オウ|mix|7|li|wall|blob fff4e0 ffffff ffc040 eye=c leaf=1 stack=1 crown=1 gem=1 sz=1.3|島ができた朝から、同じ場所で伸び縮みしている。|全ての丸い種族の始まりとされる存在/最弱の種と同じ形で最上位の強さ/隠された場所で条件を満たすと会える|体の中に島の地図が見える/モチルンの前でだけ笑う|l:モチモチの洞|神秘|夜|
rio|島の剣士リオ|mix|4|mi|atk|human 3a9ac8 f0c8a0 ff7a4a eye=v hair=e8e0c0 hs=3 wep=sword|木刀一本で島を泳いで渡る。船酔いがひどい。|片刃を構える身軽な剣士/島の頼みごとを解決すると加わる/序盤で手に入る人型の攻撃役|船酔いのため全部泳ぐ/剣の名前が昼寝丸|q|かっこいい||
mugi|料理人ムギ|mix|3|hi|heal|human fffaf0 e8b890 e05a3a eye=o hair=5a3a28 hs=2 wep=hammer hat=cap fem=1|「おいしい」の一言で、三日は寝ないで動ける。|白い服とフライパンの料理人/料理で仲間を回復する役割/食材を届けると仲間になる|泣く子に合わせて味を変える/鍋に名札をつける|q|かわいい||
minto|旅の手なずけ師ミント|mix|4|ki|jam|human 5ac8a0 ffe0c8 ffd84a eye=o hair=3a8a70 hs=1 cape=1 wep=spear fem=1|どんな魔物にも、まず自分の失敗談から話しかける。|魔物を連れて旅する調教師の姿/敵の力を弱める補助役/イベントの期間に会える旅人|失敗談で心を開く/連れの名を全部暗唱する|v|かわいい||
kenshi|放浪の剣士カイル|rpg|4|li|atk|human 3a4a8a f0c8a8 d84a3a eye=v hair=8a5a3a hs=3 armor=1 cape=1 wep=sword|王道の三叉路で、いつも真ん中を選んで迷う。|剣と肩当ての旅の剣士/主人公の好敵手のような立場/単体への重い一撃|分かれ道は必ず真ん中/磨きすぎて剣が細い|q|かっこいい||
pirika|見習い魔女ピリカ|rpg|3|hi|mage|human 7a4ac0 ffe0d0 ffb03a eye=o hair=ffb0c8 hs=1 hat=wiz robe=1 wep=staff fem=1|呪文を一文字だけ間違える。でも結果はだいたい良い。|大きなとんがり帽子の少女/全体に広がる炎の魔法/薬草集めの頼みで仲間になる|一文字違いの新しい呪文/帽子の中に非常食|q|かわいい||
kurotsugu|義賊クロツグ|rpg|4|ya|fast|human 2a3040 e8c0a0 5ac8d8 eye=v hair=2a2a3a hs=0 hat=mask wep=dagger cape=1|盗むのは鍵だけ。翌朝には新しい鍵を置いて帰る。|覆面と短剣の盗賊/夜の街に現れる素早い相手/連続攻撃で手数を稼ぐ|鍵だけを盗んで直して返す/足跡をわざと残す|s:城下の草原|かっこいい|夜|
robina|狩人ロビナ|rpg|3|ki|atk|human 4a8a4a f4d0b0 c89040 eye=o hair=c86a3a hs=2 wep=bow cape=1 fem=1|外した矢の数だけ、木を植えている。|弓と外套の森の狩人/遠くから連射する攻撃役/朝の草原で出会う|外した矢のぶん植樹する/鳥の声で会話する|s:城下の草原|かっこいい|朝昼|
gantetsu|鍛冶屋ガンテツ|rpg|4|hi|wall|human 5a4a44 d8a080 ff8a2a eye=v beard=1 bald=1 wep=hammer sz=1.12|打つ音で、鉄の機嫌が分かるらしい。|槌を持つ大柄な職人/硬い体で仲間を守る役割/鉄を届けると力を貸してくれる|鉄の機嫌を聞く/失敗作で鐘を作る|q|変な||
yomogi|薬師ヨモギ|rpg|2|ki|heal|human 8ab87a ffe4cc 5a7a4a eye=c hair=6a8a5a hs=1 robe=1 wep=book fem=1|苦い薬しか作れない。飴を必ず添える。|薬草かごと本の薬師/序盤から頼れる回復役/薬草を届ける頼みごとで加わる|薬の苦さを五段階で書く/おまけの飴が本体と噂|q|美しい||
mimikku|タカラバコン|rpg|4|ya|jam|chest a8602c e0b060 ffcf3a eye=v|宝箱のふりが上手すぎて、中に本物の宝がたまった。|宝箱に化けた魔物の定番の姿/油断した冒険者をしびれさせる/古い戦場の宝にまぎれる|本物の宝を抱えて困っている/鍵を渡すと照れる|s:古戦場|変な||
gakudan|ホネノ楽団員|rpg|3|ya|atk|skel 4a3a5a f4eee0 d8a83a wep=sword cape=1|夜の戦場跡で、終わらなかった行進曲を練習している。|骨の体で動きつづける兵士/夜の古戦場に出る定番の敵/群れると手ごわい|剣が指揮棒/肋骨で木琴をたたく|s:古戦場|怖い|夜|
komori|コウモリ番|rpg|2|ya|fast|bat 5a3a6a e0b0c8 ff8a5a eye=v wing=bat|塔の見張り番。居眠りするとさかさまに落ちる。|大きな耳と羽の夜の生き物/塔のまわりを飛ぶ素早い敵/血を吸って体力を取り戻す|見張り日誌をさかさまに書く/居眠りの常習犯|s:塔のふもと|不気味|夕夜|
harupy|カゼキリハーピ|rpg|3|li|fast|bird f0e0ff ffffff 5a8ad8 eye=v leaf=0 crown=1|風車が回る速さで、その日の機嫌が決まる。|翼と鋭い足の鳥の種族/風の強い丘を飛びまわる/連続の急降下で攻める|風車と早回しを競う/羽根で占いをする|s:風車の丘|美しい||風
gurifo|グリフォレオ|rpg|6|li|atk|beast e0b050 fff4d8 8a4a2a eye=v wing=feather crown=0 tail=1 spike=4 sz=1.4|塔のてっぺんの景色を守る。写真を撮らせてくれる。|獅子の体と鷲の翼の聖獣/晴れた日だけ降りてくる強敵/高い攻撃と空からの一撃|決め顔を三つ持つ/たてがみが向日葵の香り|s:塔のふもと|かっこいい|朝昼|晴
ginpachi|ギンパチ|rpg|4|mu|fast|bug c8d4e0 f4fbff 6a7a90 eye=o band=1 wing=insect sz=.75|王国の銀貨にまぎれて数えられるのを待っている。|金属でできた硬い小さな体/経験値が多いがすぐ逃げる/草原にまれに現れる希少な系統|銀貨のふりで財布に住む/逃げる音が小銭|m1:rpg|変な||
sorano|天馬ソラノオ|rpg|7|li|fast|deer ffffff f0f4ff 9ab8ff eye=o mane=1 wing=feather gem=1 sz=1.2|雲の切れ間から来る。乗せるのは、道をゆずった者だけ。|白い体と翼の伝説の馬/特別な笛がないと会えない/最速の素早さをもつ|道をゆずる人を覚えている/蹄の跡に虹が残る|l:風車の丘|美しい|朝|晴
kokkishi|黒騎士ノクト|rpg|6|ya|atk|human 1c1c2c 3a3a50 a83ae0 eye=g hat=helm armor=1 cape=1 wep=sword shield=2 flame=1 sz=1.2|待ちつづけた主が、自分の名を呼んだ夜に目を覚ます。|黒い全身鎧の上位の騎士/空の鎧が名を得て進化した姿/攻めと守りを両立する|兜の中に小さな灯/名を呼ばれるとひざまずく|n:kageyoroi|かっこいい||
ramia|舞姫ラミリア|rpg|5|mi|jam|serpent d86a9a ffe8f0 5ac8c0 eye=o crown=1 gem=1 fin=1|雨の夜の廃墟で、だれもいない客席に踊る。|長い尾をもつ妖しい舞姫/見とれた相手を動けなくする/雨の夜だけの出会い|客席の椅子を毎晩ふく/拍手に弱く攻撃をやめる|s:古戦場|美しい|夜|雨
totonoe|王国書記トトノエ|rpg|3|li|jam|human f4ecd8 ffe0c8 3f6fc8 eye=c hair=4a5a7a hs=0 robe=1 wep=book|勇者の失敗だけを、きれいな字で残している。|本と羽ペンの記録係/弱点を書き留めて敵を弱らせる/行事のたびに現れる役人|勇者の失敗談の専門家/字がきれいすぎて読めない|v|変な||
kinokohei|キノコ歩兵|eat|1|ki|atk|mush d85a4a fff0dc ffffff eye=v|三列に並ぶのが好き。列が乱れると全員で直す。|傘をかぶった小さな兵の群れ/森の入り口に出る弱い種族/数でおしてくる戦い方|整列の美しさで隊長を決める/胞子で狼煙を上げる|s:苔の広場|かわいい||
numagaeru|ヌマガエル長|eat|3|mi|jam|frog 4a7a5a c8d890 e0b03a eye=c crown=1 sz=1.2|舌を出したまま考えごとをする。結論は明日になる。|沼を治める大きな蛙の種族/動きをしばる妨害役/雨の沼で力を増す|会議がいつも翌日に延びる/頭に蓮の議事録|s:光る沼|変な||雨
togekabu|トゲカブト|eat|3|ki|wall|bug 3a5a3a 6a7a4a c89a3a eye=v jaw=1 horn=1 spike=5|相撲で決まった順番に、樹液を分け合う。|角と硬い殻の甲虫/力比べを好む森の戦士/硬い殻で攻撃を受けとめる|負けた相手に先を譲る/殻の裏に星取表|s:大根の森|かっこいい||
haetori|ハエトリ夫人|eat|4|ki|mage|plant c83a6a 5a8a4a ffe07a eye=c crown=0 spike=4 sz=1.2|お茶会に招かれたら、花の内側には座らないこと。|甘い香りで獲物を待つ花/美しさと怖さをあわせもつ/深い森にだけ咲く上位の植物|お茶会の招待状を根で書く/食べる前に自己紹介する|s:深部|怖い||霧
kumonui|クモヌイ|eat|4|ya|jam|bug 4a3a5a c8a8d8 ff5a8a eye=1 jaw=1|破れた服を見ると、こっそり縫ってしまう。|多くの脚と糸を使う虫の種族/糸で相手の動きを止める/暗い木の上で待ちぶせる|縫い物の腕が王宮級/糸に音符を編む|s:大根の森|不気味|夕夜|
oonamazu|オオグチナマズ|eat|4|mi|wall|fish 5a6a6a c8c8a0 8a5a3a eye=c sz=1.3|地面の揺れを予言する。だいたい自分が原因。|大きな口とひげの沼の主/体力の高い水の壁役/沼の奥に住む中ランクの強敵|揺れの予言は自分の寝返り/口の中が図書室|s:光る沼|変な||
rampkurage|ランプクラゲ|eat|3|li|mage|octo 8ae0f0 e0fbff ffd86a eye=c glow=1 wing=0|沼の上をただよう灯り。ついて行くと必ず出口に着く。|光る傘とゆれる足/暗い沼を照らす神秘の生き物/光の魔法を使う後衛|迷子だけを選んで導く/灯りの色で返事をする|s:光る沼|神秘|夜|
morinonushi|モリノヌシ|eat|7|ki|wall|deer 3a6a5a c8e8c0 e8d08a eye=c antler=1 bloom=1 mane=1 gem=1 sz=1.5|歩いたあとに森ができる。止まると山になる。|森そのものと言われる巨大な獣/一定の数を吸収した者の前に現れる/圧倒的な体力をもつ伝説の格|背中に小さな村がある/百年に一度だけまばたきする|l:深部|神秘|朝|霧
shirufa|弓の森人シルファ|eat|5|ki|fast|human 4aa87a ffe8d4 e8e0a0 eye=o hair=f0e8a8 hs=1 ear=1 wep=bow cape=1 fem=1|千年生きているのに、朝がとても弱い。|長い耳と弓の森の種族/素早い連射で先手をとる/森の困りごとを解くと加わる|二度寝の記録が四十年/矢羽根を木の葉で作る|q|美しい||
ren|獣人の斥候レン|eat|3|mu|fast|human 8a6a4a e8b890 5ab0a0 eye=v hair=c88a4a hs=3 ear=2 wep=claw|鼻で天気を当てる。くしゃみの日は大嵐。|獣の耳と身のこなしの斥候/仲間のために危険を知らせる役/爪で連続攻撃する|鼻で天気予報をする/足跡で手紙を書く|s:苔の広場|かっこいい||
kobagiou|コバギ大将|eat|5|ki|atk|human 4a8a3a b8d87a c84a2a eye=v ear=2 bald=1 armor=1 cape=1 crown=1 wep=sword|百人の部下の誕生日を、全部おぼえている。|小さな種族が名を得て王になった姿/群れを率いて全体を強化する/弱い種から大きく化ける見本|部下の誕生日を忘れない/冠がどんぐり製|n:kobagi|かっこいい||
soyogiou|ハヤテノオオカミ|eat|6|ki|fast|beast 2a4a5a f0ffff 7affd0 eye=v tail=3 horn=2 spike=6 wing=0 flame=1 sz=1.35|群れの声を、風に乗せて森の外まで届ける。|名を授かった狼の上位種/嵐をまとって駆ける姿/群れで追いつめる連撃|風に伝言を預ける/背中に乗ると音が消える|n:ookami|かっこいい||
sumiwatari|スミワタリ|eat|5|mi|heal|ghost a0f0f0 ffffff 3aa0c8 eye=c gem=1 wing=insect|池にとけこみ、のぞいた人の昔の笑顔を映す。|透明な体が人に近い形へ進化/触れたものを癒す水の力/弱い種から守り神になる流れ|昔の笑顔を映す体/濁ると歌で澄ませる|n:purin|美しい||
kimera|ツギハギキメラ|eat|5|hi|atk|theropod c8704a ffe0a8 4a7ac8 eye=1 horn=2 wing=feather spike=4|混ぜた因子どうしが、体の中で仲良くけんかする。|いくつもの獣を合わせた姿/因子を合わせて生み出す入手方法/攻撃の手数と重さをもつ|頭と尾で好物が違う/縫い目がしおり紐|a:kiba,hane,hi|変な||
doronta|ドロンタ|eat|2|ki|wall|golem 7a5a3a a88a5a 5ab86a eye=o|こねた人の手の形を、背中にずっと残している。|泥と石から作られた人形/吸収した因子から生まれる/こわれにくい素直な壁役|背中に作り手の手形/雨の日は傘をさしたがる|a:iwa,ki|かわいい||
hinoko|ヒノコマイ|eat|3|hi|mage|ghost ff7a3a ffe08a ffffff eye=o flame=1 cheek=1|消えそうになると、拍手でまた燃えあがる。|小さな炎の精霊/因子から生まれる魔法の生き物/感情で火の大きさが変わる|拍手で火力が上がる/踊りの型が四十八|a:hi,ma|かわいい||
koganebi|コガネムシノミコ|eat|5|li|wall|bug f0b81c fff4b0 a8641a eye=v horn=1 crown=1 sz=.9|地面に小判を埋め、場所を忘れて新しい森ができる。|金色に光る希少な虫/倒すと大金が手に入る/硬くてすぐ逃げる|埋めた小判から木が育つ/忘れっぽい金持ち|m2:eat|美しい||
ryujin|竜人の姫カグツ|eat|6|hi|mage|human a82a2a ffe0d4 f0c040 eye=v hair=3a1a2a hs=1 horn=2 wing=bat robe=1 wep=staff fem=1|怒ると湯が沸く。村の温泉は、だいたい彼女のおかげ。|角と翼をもつ竜の血の姫/高ランクどうしの配合で生まれる/炎の大魔法を使う切り札|怒りで温泉を沸かす/敬語が古すぎる|b|美しい||
nagi|新人狩人ナギ|gate|1|mu|atk|human 5a7ab0 ffe0c8 ffd040 eye=o hair=5a4a3a hs=0 wep=sword|初めて閉じた門の写真を、毎日ながめている。|等級の低い新人の狩人/努力で大きく伸びる立場/初めての依頼を手伝うと加わる|退勤の時刻だけは正確/剣に反省文を貼る|q|かわいい||
reiji|A級剣士レイジ|gate|6|hi|atk|human 2a2a38 f0d0b8 ff4a2a eye=v hair=c8c8d8 hs=3 armor=1 cape=1 wep=sword flame=1|「余裕だ」が口ぐせ。帰り道でいつもひざが笑う。|上位等級の看板となる剣士/炎をまとう高火力の攻撃/ギルドで名を上げると手合わせできる|強がりが全部顔に出る/予備の剣が三十本|q|かっこいい||
honoka|治癒師ホノカ|gate|4|li|heal|human ffffff ffe4d8 ff8ab0 eye=o hair=f0a0b8 hs=2 robe=1 wep=staff fem=1|傷より先に、心配そうな顔のほうを治しにくる。|隊を支える数の少ない回復役/白い上着と杖の姿/駅前で仲間を探している|心配顔を先に治す/包帯の結び目がうさぎ|s:駅前通り|美しい|朝昼|
kurou|探偵クロウ|gate|4|ya|jam|human 4a3a30 f0d0b4 8a6a4a eye=c hair=1a1a22 hs=0 hat=cap cape=1 wep=book|犯人より先に、落とし物の持ち主を当てる。|外套と帽子の探偵/手がかりを集めて弱点を見抜く/街の調査を手伝うと加わる|落とし物専門の名探偵/推理の前に必ず昼寝|q|かっこいい||
enju|術師エンジュ|gate|5|mi|mage|human 2a3a6a e8d0c0 5ad0ff eye=c hair=a8c0e8 hs=1 robe=1 wep=staff orb=1|雨の日は術の調子が良すぎて、傘が浮く。|術で門を制圧する後衛の狩人/全体をおおう水の魔法/雨の屋上でだけ会える|傘が勝手に浮く/術式を折り紙で組む|s:屋上庭園|神秘||雨
mimi|受付補佐ミミ|gate|2|li|heal|human f0c8e0 ffe4d4 6a55d8 eye=o hair=8a6ab0 hs=3 ear=2 robe=1 wep=book fem=1|依頼書に、手描きの地図と小さな応援を書きそえる。|ギルドの窓口で働く職員/依頼をこなす人を支える役割/行事の案内役として現れる|応援の絵が毎回違う/印鑑の押し方が達人|v|かわいい||
shadoru|影兵シャドル|gate|3|ya|atk|skel 2a2448 f4eee0 5ae0ff wep=spear lit=5ae0ff flame=1|命令がないと、道ばたの花に水をやっている。|倒れた者が影の兵となった姿/青く光る目と黒い体/夜の封鎖区を巡回する|命令がない日は花の世話/影だけ敬礼がずれる|s:封鎖区|不気味|夜|
monbuta|モンブタ衛兵|gate|3|hi|wall|human 8a5a4a e89a8a 4a5a6a eye=v ear=2 bald=1 armor=1 shield=2 wep=hammer sz=1.25|門の前で通行人の荷物を持ってあげる力持ち。|大きな体と牙の門の種族/鎧と盾でおしよせる敵兵/集団で出る中くらいの等級|荷物運びが得意/盾の裏に漬物石|s:工業区|変な||
dorone|ドローンホーク|gate|3|mu|fast|bird 6a7a8a c8d4e0 ff6a3a eye=g jet=0 orb=1 wing=metal|高い所から街を見張る。洗濯物の取りこみも知らせる。|機械でできた鳥の偵察役/高い所から素早くおそう/門の遺物で動きだした機械|洗濯物の番をする/充電中は寝言を言う|s:屋上庭園|かっこいい||
neosasori|ネオンサソリ|gate|4|ya|jam|crab 2a1a3a 5a3a7a ff3ab0 eye=g spike=6 tail=1|看板の光を食べる。夜ごと店の名前が一文字減る。|暗い体に光る線の毒虫/毒と光で敵をまどわす/夜の工業区に出る危険な相手|食べた文字が背中に光る/好物は「営業中」|s:工業区|怖い|夜|
arizo|蟻兵アリゾー|gate|4|ki|atk|bug 3a2a2a 8a3a2a ffb03a eye=g jaw=1 plate=1|隊列の最後の一匹が、いつも道を間違える。|硬い顎と集団で攻める虫の兵/一つの門を巣にして増える/等級のわりに数が手ごわい|迷子係が一匹決まっている/顎で栓抜きをする|s:封鎖区|怖い||
hyosho|氷晶のグレイス|gate|5|mi|wall|golem a8d8f0 ffffff 5a9ad8 eye=g gem=1 spike=5 sz=1.2|とける前に会いたい人がいて、門の外へ出たがる。|氷の結晶でできた巨人/寒さで相手の力をうばう/霧の日の封鎖区にあらわれる|胸の中に凍った手紙/手をつなぐと少しとける|s:封鎖区|美しい||霧
mihari|監視眼ミハリ|gate|2|li|jam|ghost 5a4a8a c8c0f0 ff4a6a eye=1 gem=0 horn=2|目が合った回数を、うれしそうに数えている。|宙に浮かぶ大きな一つ目/見つめて動きをにぶらせる/門の近くを見張る低い等級|目が合うと友だち扱い/まばたきの練習中|s:駅前通り|不気味||
hakkin|ハッキンガギ|gate|6|li|mage|metal eaf4f8 ffffff 8a7aff eye=v gear=1 crown=1 orb=1 sz=.9|どの門にも合う鍵の体。だから、どの門にも入れない。|白金に光る最も希少な系統/特別な門や鍵の部屋にだけ出る/倒すと鍵づくりの芯を落とす|全部の門に合うのが悩み/首を回すと音階が鳴る|m3:gate|美しい||
kagerou|カゲロウ騎士長|gate|5|ya|atk|human 1a1830 3a3870 6affff eye=g hat=helm cape=1 armor=1 wep=scythe flame=1 sz=1.2|足音をまねるのをやめ、自分の足音で歩きはじめた。|影の兵が名を得て長になった姿/影の軍団を率いる役割/黒と青の炎をまとう|自分の足音を大切にする/部下の影に日傘をさす|n:kageru|かっこいい||
zagido|竜骨ザギド|gate|7|ya|atk|theropod e8e0d0 a89a8a 7a3ae0 eye=g spike=9 plate=1 horn=2 flame=1 sz=1.45|博物館から消えた骨。夜だけ、昔の海を思い出す。|骨だけで動く巨大な竜/高い等級の門の奥にひそむ主/影の炎で体をつなぐ|展示名の札を首に下げる/昔の海の音がする|k:gate|怖い||
hakobu|配達機ハコブ|gate|2|mu|wall|mech e8a03a fff4d8 3a5ac8 eye=g cheek=0 belt=1 sz=.9|門の中へも、時間どおりに弁当を届ける。|四角い体のはたらく機械/荷物で仲間を守る役割/街で配達を手伝うと心を開く|弁当の温度を守る/遅れると土下座の角度が正確|s:駅前通り|かわいい||
tenmon|天門龍ギアナ|gate|8|li|mage|serpent f4f0ff c8b8ff ffd86a eye=v horn=3 crown=1 gem=1 fin=1 flame=1 sz=1.5|開いた門の数だけ鱗をもつ。閉じるたび一枚くれる。|門を作った古い龍と言われる存在/門を多く閉じた者だけが会える/規格外の魔力をもつ伝説の格|鱗が小さな扉になっている/閉め忘れにうるさい|l:屋上庭園|神秘|夜|
`;
const RAWY = `
kor|朝昼|路地||getan|ゲタノスケ|1|ki|fast|thing b07840 f4d8b0 e0405a kind=geta eye=o cheek=1|片方しかない下駄。もう片方を探して、天気を占う。|履き物に命が宿った昔ながらの妖怪/軽い音で走る素早い種族/朝の路地でよく会う低い格|転がり方で天気が分かる/相方の足音だけは聞き分ける|かわいい|
dos|昼夕|神社||darumasa|ダルマサン|3|hi|wall|thing d8302a fff0dc f0c040 kind=daruma eye=1|にらめっこで百年負けなし。笑うと片目が入る。|倒れても起き上がる縁起物の体/どっしりした守りの種族/願いがかなうと目が増える|笑わせた人の願いを聞く/転ぶ練習を毎朝する|変な|
his|夕夜|商店街||rajio|ラジオノ爺|3|mu|jam|thing 8a5a3a e8c890 c84a3a kind=radio eye=c|今日の番組を、四十年前の声で読みあげる。|古い家電に宿った現代の付喪神/声で相手をまどわせる/夕方の商店街で鳴っている|昔の天気予報が当たる/好きな曲の前で息をのむ|不気味|
iku|朝|学校||houki|ホウキ之介|2|ki|atk|thing e0b050 ffe4c8 3a5ac8 kind=broom eye=v|廊下のはしからはしまで、一息で掃く。|掃除道具が武士になった姿/まっすぐ突っこむ武闘派/朝の学校という日常の場所|ちりとりを盾と呼ぶ/落ち葉で家紋を作る|かっこいい|
kor|昼夕|川辺||fuurin|フウリンコ|2|mi|heal|thing c8f0ff ffffff ff7a9a kind=bell eye=c cheek=1|鳴るたびに、まわりが一度だけ涼しくなる。|軒先の風鈴がそのまま体/涼しい音で仲間を癒す/川風のふく時間に会える|短冊に昨日の俳句/風がない日は自分で揺れる|美しい|
fus|朝昼夕夜|神社||ameko|アメフリギツネ|5|mi|mage|beast f4f0ff c8d8ff 5a7ad8 eye=c tail=5 ear=1 gem=1 flame=1|天気雨の行列の先頭。傘を持たない人だけに見える。|晴れと雨の境に現れる狐/多くの尾と妖しい火/雨の日の神社だけの出会い|嫁入り行列の交通整理役/尾の先に小さな提灯|美しい|雨
zok|夕夜|路地||kirihara|霧の車掌キリハラ|5|ya|jam|human 2a3a4a c8d0d8 c8a03a eye=g hair=4a5a6a hs=0 hat=cap cape=1 wep=book|霧の夜だけの列車。切符は「言えなかった一言」。|あるはずのない駅の都市伝説/顔の見えない制服の男/霧の夜に人をさそう怖い話|切符のかわりに言葉を集める/降りる客に忘れ物を渡す|怖い|霧
nag|夜|川辺||hotarumaru|ホタルブネ|4|li|heal|fish 3a5a6a c8ffd0 e0ff5a eye=c crown=0 orb=1|灯籠の光を食べて、川の流れる先を照らす。|夏の川を下る光の舟/水の種族らしい長い体/夜の水辺でだけ光る|背に小さな船頭がいる/消えた願いを岸に返す|神秘|
yok|夜|商店街|m2|zeniusa|ゼニウサギ|4|li|fast|beast f4c030 fff6d0 c8302a eye=v ear=2 tail=1 gem=1 sz=.75|閉めたレジの中で、おつりの一円玉を枕にしている。|お金にまつわる縁起物の獣/倒すと大金になる金色の体/まれに現れてすぐ逃げる|一円玉の枕でないと眠れない/跳ねた数だけ利子がつく|かわいい|
kor|||e|tamatebako|タマテバコン|3|li|heal|chest 3a2a4a f0c0d0 e0a030 eye=o cheek=1|開けると煙が出る。少しだけ若返る煙らしい。|昔話の開けてはいけない箱/卵のように中身が分からない楽しみ/煙で仲間を癒す|若返る煙の量をまちがえる/組みひもがあいさつする|かわいい|
dos|||v|toshigami|トシガミ様の門松丸|6|ki|atk|plant 3a8a4a e8f0c0 e0303a eye=v crown=1 horn=3 spike=4 sz=1.2|一年のはじまりに、町じゅうの玄関をノックしてまわる。|正月を運ぶ神と門松の姿/期間限定の行事で会える特別枠/竹のような鋭い一撃|ノックの回数で運勢を知らせる/松の葉で筆を作る|かっこいい|
pok|||q|suzu|見える子スズ|3|li|heal|human f0f0ff ffe4d4 e0559a eye=o hair=3a2a3a hs=2 wep=book fem=1|妖怪が見えることを、だれにも話せずにいた女の子。|妖怪と話せる少女/人と妖怪の間をとりもつ役割/妖怪の困りごとを解くと加わる|妖怪の愚痴を帳面に書く/鈴の音で嘘が分かる|かわいい|
zok|夜|神社|l|kyubi|九灯ノ大女将|7|hi|mage|human a81a3a fff0e4 ffc040 eye=c hair=f4e0b0 hs=1 robe=1 fem=1 ear=2 tail=1 crown=1 flame=1 wing=feather sz=1.2|千夜の宿の主。泊まった客の夢を、朝食の小鉢に出す。|人に化けた狐の頂点に立つ女主人/一定の条件で現れる伝説枠/妖しい炎の大魔法|夢を小鉢に盛りつける/尾の数だけ予約帳がある|美しい|
`;
const lookOf = s => { const [a, c1, c2, c3, ...o] = s.split(' '), l = L(a, '#' + c1, '#' + c2, '#' + c3); o.forEach(x => { let [k, v] = x.split('='); if (['hair', 'fc', 'lit'].includes(k)) v = '#' + v; else if (!isNaN(+v)) v = +v; if (v !== 0) l[k] = v; }); return l; };
const TIMES4 = '朝昼夕夜';
RAWX.trim().split('\n').forEach(s => { const [id, n, k, r, el, ro, lk, eco, mo, or, gt, vb, tm, wx] = s.split('|'), d = { id, n, k, r: +r, el, ro, look: lookOf(lk), eco, mo: mo.split('/'), or: or.split('/'), vb, tm: tm || TIMES4, wx: wx || '', nw: 1 }; const [g, v] = gt.split(':'); d.gt = g[0]; d.gv = v; if (g[0] === 'm') d.mt = +g[1]; d.no = DEX.length + 1; DEX.push(d); SP[id] = d; });
RAWY.trim().split('\n').forEach(s => { const [tr, tm, pl, kd, id, n, r, el, ro, lk, eco, mo, or, vb, wx] = s.split('|'), d = { id, n, k: 'yok', r: +r, el, ro, look: lookOf(lk), eco, mo: mo.split('/'), or: or.split('/'), vb, tr, tm: tm || TIMES4, pl, kd: kd === 'l' ? 'leg2' : kd || '', wx: wx || '', nw: 1, gt: kd ? kd[0] : 's', gv: pl }; if (kd === 'm2') d.mt = 2; d.no = DEX.length + 1; DEX.push(d); SP[id] = d; });
Object.assign(SPF, { crab: 'iwa', fish: 'haya', star: 'mochi', frog: 'mura', cube: 'iwa', egg: 'mochi', bug: 'hagane', candle: 'ma', octo: 'doku', deer: 'hane', chest: 'kage', skel: 'kage', bat: 'kage', mush: 'doku' });
SP.metako.mt = 1; SP.goldgo.mt = 2; SP.platia.mt = 3;
/* 既存の種の方向性 */
'mochi可 paku変 korori可 fuwa可 nemori可 dorako可 tatemaru変 kumonoko可 garumaru格 metako変 goldgo変 platia美 tsunoby可 kageyoroi格 honoji変 ishiban格 ryuou格 inori美 gaou怖 purin神 kobagi変 ookami格 onihime美 doronko変 glato怖 honoryu神 kageru不 garigari不 tatehira格 shirube美 akamon怖 kurogane格 zetsu怖'.split(' ').forEach(s => SP[s.slice(0, -1)].vb = { 可: 'かわいい', 格: 'かっこいい', 不: '不気味', 怖: '怖い', 神: '神秘', 美: '美しい', 変: '変な' }[s.at(-1)]);
DEX.forEach(d => { d.vb ||= d.r > 5 ? 'かっこいい' : d.k === 'yok' ? '変な' : 'かわいい'; d.wx ||= ''; });
/* ===== 固有の技（形ごとに攻撃方法が変わる） ===== */
const ARS = { blob: ['はずむ体当たり', 'phys', 1.3, 4], beast: ['追いかけ牙', 'multi', .5, 5], bird: ['急降下', 'pierce', 1.3, 5], dragon: ['竜の息', 'mag', 1.15, 10, 1], theropod: ['尾の大回し', 'phys', 1.05, 9, 1], serpent: ['しめつけ', 'stun', 1, 7], golem: ['地ならし', 'phys', 1, 9, 1], human: ['構え直し', 'buff', .9, 6], plant: ['吸い根', 'drain', 1.2, 6], ghost: ['すり抜け', 'pierce', 1.2, 5], mech: ['一斉射', 'multi', .52, 7], shell: ['甲羅返し', 'guard', 1.1, 5], angel: ['羽の矢', 'multi', .52, 6], metal: ['きらめき', 'mag', 1.1, 5], thing: ['おどかし', 'debuff', 1, 5, 1], crab: ['大ばさみ', 'pierce', 1.4, 6], fish: ['はね波', 'mag', 1.05, 9, 1], star: ['星くずの雨', 'mag', 1, 9, 1], frog: ['舌のばし', 'drain', 1.15, 6], cube: ['出た目の技', 'multi', .5, 6], egg: ['殻のかけら', 'guard', 1.2, 6], bug: ['毒針', 'poison', 1.1, 7], candle: ['火の粉', 'poison', 1, 6], octo: ['すみ吹き', 'debuff', 1.1, 6, 1], deer: ['駆けぬけ', 'phys', 1.1, 9, 1], chest: ['かみつき', 'phys', 1.75, 8], skel: ['骨投げ', 'multi', .5, 5], bat: ['吸血', 'drain', 1.25, 6], mush: ['しびれ胞子', 'stun', .8, 8, 1] };
{ const S0 = spSkills; spSkills = d => { const a = ARS[d.look.a] || ARS.blob; return S0(d).concat({ n: a[0], fx: a[1], pw: a[2], mp: a[3], all: a[4] || 0, el: d.el, sig: 1 }); }; }
/* ===== 敵のしかけ（中盤以降。仲間やコンボで攻略する） ===== */
const GIM = { kou: ['剛殻', '主人公の攻撃は4分の1。仲間の攻撃かクロスコンボで殻が3回で割れる'], han: ['反射', '打撃を2割はね返す。魔法や貫通なら安全'], sai: ['再生', '毎ターンHPを回復。毒の間は止まる'], maboroshi: ['幻影', '単体攻撃をよくかわす。全体技か、まひが有効'], yobu: ['仲間呼び', '3ターン目に味方を呼ぶ'], ikari: ['激怒', 'HPが半分を切ると攻撃が1.5倍'] };
{ const m = { kou: ['kageyoroi', 'ishiban', 'tatehira', 'togekabu', 'hyosho', 'monbuta', 'hiedon', 'gantetsu', 'darumasa'], han: ['kurogane', 'neosasori', 'utsushi', 'mimikku', 'takotsumi'], sai: ['onihime', 'oonamazu', 'haetori', 'honoryu', 'akamon', 'kimera'], maboroshi: ['garumaru', 'kurotsugu', 'enju', 'ameko', 'ramia', 'kumonui', 'kirihara', 'shadoru'], yobu: ['arizo', 'gakudan', 'kinokohei', 'numagaeru', 'harupy'], ikari: ['gurifo', 'taiiku', 'zagido', 'gaou', 'glato', 'soumen'] }; for (const k in m) m[k].forEach(i => SP[i].gm = k); }
const dropOf = d => { const o = [{ blob: 'herb', beast: 'hide', bird: 'hide', plant: 'herb', golem: 'stone', human: 'iron', mech: 'iron', dragon: 'hide', ghost: 'crys', serpent: 'crys', shell: 'stone', thing: 'crys', crab: 'stone', fish: 'hide', star: 'star', frog: 'herb', cube: 'wood', egg: 'herb', bug: 'hide', candle: 'crys', octo: 'crys', deer: 'hide', chest: 'iron', skel: 'stone', bat: 'hide', mush: 'herb', theropod: 'hide' }[d.look.a] || 'herb']; if (d.mt) o.unshift(['', 'ms', 'gd', 'wh'][d.mt]); if (d.r >= 5 && !d.mt) o.push('star'); return [...new Set(o)]; };
const weakOf = el => Object.keys(WIN).filter(a => WIN[a] === el);
/* ===== 世界の区域と出現（通常・強敵・希少） ===== */
const ZN = {
  mix: [['ひだまり草原', 2, 18, 13, [1, 5], ['mochi', 'paku', 'korori', 'ichimaru', 'saikoron', 'kerotan'], 6], ['浜辺', 30, 14, 12, [4, 9], ['awamaru', 'tobiuo', 'hoshiko', 'takotsumi', 'odama', 'tatemaru'], 5], ['きのこ丘', -28, 4, 12, [5, 10], ['nemori', 'fuwa', 'dorako', 'paku'], 5], ['奥の林', -6, -26, 14, [8, 14], ['rousokun', 'hanajika', 'kumonoko', 'dorako', 'garumaru', 'fuwa'], 5]],
  rpg: [['城下の草原', 14, 16, 13, [15, 19], ['tsunoby', 'robina', 'kurotsugu', 'honoji'], 5], ['風車の丘', -28, 14, 12, [16, 21], ['harupy', 'tsunoby', 'inori', 'honoji'], 5], ['古戦場', -16, 38, 13, [19, 24], ['gakudan', 'mimikku', 'ramia', 'kageyoroi'], 5], ['塔のふもと', 34, 14, 12, [20, 26], ['komori', 'gurifo', 'ishiban', 'kageyoroi'], 4]],
  eat: [['苔の広場', 0, 22, 13, [9, 13], ['kinokohei', 'kobagi', 'purin', 'ren'], 6], ['大根の森', -28, 6, 13, [12, 17], ['togekabu', 'kumonui', 'ookami', 'doronko'], 5], ['光る沼', 28, 0, 13, [13, 18], ['numagaeru', 'rampkurage', 'oonamazu', 'purin'], 5], ['深部', -4, -28, 13, [16, 22], ['haetori', 'onihime', 'kageru', 'ookami', 'tomoneko'], 5]],
  gate: [['駅前通り', 0, 22, 10, [18, 22], ['mihari', 'hakobu', 'honoka', 'garigari'], 4], ['工業区', -26, 14, 10, [21, 26], ['monbuta', 'neosasori', 'garigari', 'kageru'], 4], ['屋上庭園', 27, 14, 10, [22, 27], ['dorone', 'enju', 'shirube', 'kageru'], 4], ['封鎖区', 24, -22, 11, [25, 31], ['shadoru', 'arizo', 'hyosho', 'tatehira'], 4]]
};
/* 強敵：決まった場所に一体ずつ。一日一回、倒すと追加の宝 */
const TOUGH = { mix: [['garumaru', 18, 5, 18, -28]], rpg: [['ishiban', 30, 6, 30, 30], ['kurotsugu', 32, 6, 40, -12]], eat: [['onihime', 24, 6, 34, -20], ['togekabu', 23, 5, -36, 20]], gate: [['akamon', 34, 6, 31, -25], ['kurogane', 36, 7, -34, -20]], yok: [['taiiku', 18, 5, 37, 4], ['darumasa', 20, 5, -36, -14]] };
const placeOf = d => { const o = []; for (const w in ZN) ZN[w].forEach(z => z[5].includes(d.id) && o.push([w, z[0]])); return o; };
/* 伝説：場所と条件 [世界, x, z, 種, Lv, ランク, 条件文, 条件, 再会文] */
const LEGS = [
  ['mix', -30, -30, 'shisomochi', 32, 6, 'モチルンを連れて、夜の「苔の石碑」を調べる', () => G.time === 3 && G.party.some(i => mo(i)?.sp === 'mochi')],
  ['rpg', -30, 30, 'sorano', 38, 7, '朝、「風の笛」を持って風車の丘の祠を調べる（笛は城の本棚に手がかり）', () => G.time === 0 && G.flg.fue],
  ['eat', -22, -38, 'morinonushi', 40, 7, 'ものを30回以上吸収して、朝の深部の大樹を調べる', () => G.time === 0 && (G.cnt.abs || 0) >= 30],
  ['gate', 27, 17, 'tenmon', 48, 8, '門を8つ以上閉じて、夜の屋上の観測台を調べる', () => G.time === 3 && (G.cnt.gate || 0) >= 8],
  ['yok', -33, -24, 'kyubi', 40, 7, '妖怪メダルを12種以上集め、夜の「奥の鳥居」を調べる', () => G.time === 3 && Object.keys(G.medal).length >= 12]
];
/* 進化で姿が変わる種 [必要な段] */
const EVO = { dorako: ['bagetto', 2], kageyoroi: ['kokkishi', 2], kobagi: ['kobagiou', 2], ookami: ['soyogiou', 2], purin: ['sumiwatari', 2], kageru: ['kagerou', 2] };
/* 吸収した因子からの生成 [因子, 種, 魔素] */
const GENM = DEX.filter(d => d.gt === 'a').map(d => [d.gv.split(','), d.id, 40 + d.r * 40]);
/* 追加の配合 */
BR.push(['fuwa', 'nemori', 'hachimiru'], ['nemori', 'saikoron', 'hachimiru'], ['kumonoko', 'tatemaru', 'fuusen'], ['garumaru', 'hanajika', 'fuusen'], ['dorako', 'onihime', 'ryujin'], ['bagetto', 'inori', 'ryujin'], ['awamaru', 'korori', 'odama'], ['rousokun', 'chochin', 'hinoko'], ['harupy', 'ookami', 'gurifo'], ['kerotan', 'purin', 'numagaeru'], ['togekabu', 'kageyoroi', 'kurogane'], ['hoshiko', 'fuwa', 'tokuten'], ['getan', 'houki', 'darumasa'], ['rajio', 'chochin', 'utsushi'], ['shadoru', 'kageyoroi', 'chito'], ['oonamazu', 'jihan', 'soumen'], ['tobiuo', 'fuurin', 'hotarumaru'], ['kinokohei', 'nemori', 'nobiru'], ['dorone', 'hakobu', 'sorobot'], ['mimikku', 'tamatebako', 'goldgo']);
/* 卵 */
const EGGP = { mix: ['tamagoro', 'mochi', 'korori', 'kerotan', 'saikoron', 'awamaru', 'dorako'], rpg: ['tsunoby', 'komori', 'harupy', 'inori'], eat: ['kinokohei', 'purin', 'numagaeru', 'ookami'], gate: ['mihari', 'hakobu', 'dorone', 'kageru'], yok: ['tamatebako', 'musubi', 'getan', 'fuurin', 'kickle'] };
/* 強化ガチャの顔ぶれ */
GACHA.nor.pool.push('getan', 'rajio', 'houki', 'fuurin'); GACHA.lim.pool.push('darumasa', 'hotarumaru'); GACHA.lim.top.push('toshigami'); GACHA.evt.pool.push('shadoru', 'neosasori', 'kumonui'); GACHA.evt.top.push('kirihara');
Object.assign(GEX, { toshigami: 130, kirihara: 100, darumasa: 40, hotarumaru: 50 });
/* 思い出の交換所（闘技メダル）：終わった行事の仲間もここで取れる */
const MEMX = [['m', 'minto', 24], ['m', 'totonoe', 18], ['m', 'mimi', 14], ['m', 'toshigami', 40], ['m', 'fukuhitsu', 40], ['m', 'kagamimaru', 34], ['m', 'tokuten', 20], ['r', '限定コイン', 6, { med: ['l', 1] }], ['r', '卵（どこかの世界）', 8, { egg: 'rand' }], ['r', '育ちの実 ×3', 5, { it: ['exp', 3] }], ['r', '星くず ×2', 5, { mat: { star: 2 } }], ['e', '思い出の弓', 30, ['w', '思い出の弓', 5, { at: 70, mg: 40 }, 'bow']]];
