/* ===== 特別枠のランク・クエストの難易度・高難易度クエスト ===== */
/* --- 特別枠：通常ランク（G〜∞∞）とは別に、それだけで名のるランク。数字は中で使う強さの目安 --- */
const FRM = {
  verse: ['VERSE級', '#2b6cb0', '活躍する舞台の広さで呼ばれる', ['STREET', 'ENHANCED', 'HERO', 'COSMIC', 'CELESTIAL', 'ABSTRACT'], [1, 3, 6, 10, 14, 18]],
  dis: ['災害級', '#a8480a', 'あばれた時に起こることで呼ばれる', ['嵐級', '天変級', '星砕級', '極光級', '破滅級', '崩壊級', '滅亡級'], [2, 4, 8, 10, 12, 15, 18]],
  myth: ['神話級', '#8a6200', '語りつがれてきた存在', ['英雄級', '半神級', '古龍級', '神格級', '竜種級', '原初級', '君主級', '支配者級'], [5, 7, 9, 11, 13, 15, 17, 19]],
  taboo: ['禁忌級', '#5b2a86', 'ふれてはならないもの', ['封印級', '奈落級', '終極級', '無限超越級'], [6, 10, 15, 20]],
  demon: ['魔神級', '#9b1c3a', '魔の頂に立つもの', ['魔神級', '真魔神級'], [11, 17]],
  world: ['世界級', '#0b6e63', 'ひとつの世界と同じ重さ', ['世界級'], [18]],
  ex: ['EX級', '#3a4650', '通常の物差しでは測れない、分類不能な存在。並びに上下はない', ['NULL', 'MICRO', 'VOID', 'CONCEPT', 'LAW', 'ABSOLUTE', 'END'], [2, 1, 9, 12, 14, 17, 20]],
  gen: ['創世級', '#b0246e', '世界を作り、ルールを書きかえる存在', ['開闢級', '創造級', '創世級', '全能級'], [15, 17, 19, 21]]
};
const SPL = {};
/* 枠|世界|名前|体|属性|役目|色3つ|サイズ|飾り|くらしぶり|姿のもと|こだわり1|こだわり2 */
`verse:0|gate|ロジウラボス|beast|mu|fast|6a5a4a|e8d8c0|f0a030|1|12|路地のゴミ箱の上がなわばり。通る人の足音を、ぜんぶ覚えている。|路地裏の野良|夕方になると、街灯をひとつずつ見回る|魚屋の前だけ、歩き方がおとなしい
verse:0|yok|ガードレイル|serpent|mu|wall|f0f0f0|b8c0c8|e04a3a|1|4|曲がり角で車を止める、白くて長いやつ。へこみの数だけ人を助けた。|道のガードレール|春になると、根もとに花を巻く|ぶつかられても、先に相手を心配する
verse:1|gate|ブーストレイン|mech|li|fast|2a8ae0|e0f4ff|ffb020|1|15|自分で自分を改造しつづける走り屋。昨日の自分には、絶対に負けない。|強化された足の機械|ねじが余ると、だれかにあげる|止まり方だけ、まだ研究中
verse:1|rpg|ツギタシヨロイ|golem|ki|wall|7a8a5a|d8e0b8|c06a2a|2|24|負けるたびに板を一枚足してきた鎧。今では城門より厚い。|つぎはぎの鎧|足した板に、日付を書いている|雨の日は、少しだけきしんで歌う
verse:2|gate|アカマントオー|bird|hi|atk|d83030|ffe8d0|2a3a8a|1|16|泣き声が聞こえると、どこからでも飛んでくる赤い鳥。名前は聞いても教えない。|なびく赤い布|助けたあと、必ず角を曲がって転ぶ|貸した傘の数を忘れている
verse:2|rpg|ヒロバノ銅像|cent|li|atk|b08a3a|f4e0a0|3a7a6a|2|17|街を守った英雄の像。夜になると台からおりて、ほんとうに街を守っている。|広場の騎馬像|朝までに、同じ姿勢へもどる練習をした|頭の上の鳩には、名前がある
verse:3|gate|コスモドリフト|ufo|mi|mage|1a2a6a|a8d0ff|ff6ab0|2|24|星と星のあいだを流れる、まいごの灯台。光をたどれば、だれでも帰れる。|流れる宇宙灯台|自分の帰り道だけ、忘れてしまった|一億年に一回、くしゃみで星座がずれる
verse:3|mix|ギンガクラゲ|jelly|ya|heal|3a1a6a|d0a8ff|6af0e0|2|4|傘の内側に、小さな銀河をひとつ飼っている。眠る前に、やさしくかき混ぜる。|銀河のうずとくらげ|こぼした星は、ちゃんと数えて戻す|さわると、遠い拍手の音がする
verse:4|rpg|テンキュウノ守リ|angel|li|heal|f4f0ff|ffd880|6a8af0|3|21|天球を回す羽。一枚ぬけるたびに、地上では季節がひとつ進む。|星をはめこんだ天球|ぬけた羽で、しおりを作る|夏だけ、少しゆっくり回す
verse:4|eat|テンノカワカモ|boat|mi|fast|2a4aa0|e0ecff|ffe06a|3|9|天の川を、上流へだけ進む舟。乗った者は、会いたい人の名前を思い出す。|星の川の渡し舟|岸につくと、乗客より先に泣く|流れ星には道をゆずる
verse:5|mix|カタチノナイコ|cloud|mu|jam|e8e8f0|ffffff|b0a0c0|4|11|形という考えが生まれる前からいる。見る人が決めた形を、少し照れて着る。|まだ決まっていない形|ほめられた形は、翌日も着てくる|鏡の前では、もやもやしている
verse:5|gate|トイノカケラ|cube|ya|mage|1a1a2a|e0e0ff|f0e04a|4|16|「なぜ」だけでできた立体。答えると、面がひとつ増える。|角の数が変わる立体|答えを知っていても、だまって聞いている|「なんとなく」が大好物
dis:0|eat|ツムジノコゾウ|bird|ki|fast|5aa89a|e0fff0|f0c040|1|17|つむじ風から生まれた、落ちつきのない鳥。洗濯物を集めて巣にする。|つむじ風|盗んだ靴下は、片方だけ返す|無風の日は、ふてくされて寝る
dis:0|mix|ナミアラシ|fish|mi|atk|1a6ac0|d0f0ff|ffffff|2|9|港に嵐を連れてくる魚。本人は、ただ遊びに来ているだけ。|荒れる大波|舟が転ばないよう、少し離れて跳ねる|雷の音に合わせて尾を打つ
dis:1|rpg|サカサゾラ|manta|li|jam|f0a860|fff0d0|4a6ae0|2|4|飛んだあとの空は、上下がさかさまになる。鳥が地面を見上げて困っている。|さかさまの夕焼け空|雲に足あとをつけて歩く|まちがえて、海を空に貼ったことがある
dis:1|yok|ヨルヒルカエシ|wheel|ya|mage|2a2a5a|ffe090|e05a3a|2|15|ひとまわりすると、昼と夜が入れかわる車輪。時計屋とは仲が悪い。|昼夜の車輪|止まる時は、必ず夕方|朝寝坊した子の味方
dis:2|eat|ホシクダキ|theropod|hi|atk|8a2a1a|ffb060|ffe8a0|3|9|ひと踏みで、山が平らになる。足のうらに、小さな花をかばっている。|落ちてくる星と恐竜|くしゃみをがまんするのが上手|歩く前に、三回たしかめる
dis:2|gate|メテオアンカー|golem|mu|wall|4a4a5a|c0c8d8|ff7a2a|3|15|空へ打ちこまれた巨大ないかり。ぬけると、月が流されてしまう。|星をつなぐいかり|さびを気にして、雨宿りする|月とは、毎晩目が合う
dis:3|rpg|キョッコウノ幕|ghost|li|mage|3ae0a0|e0c8ff|4a6aff|3|21|空いっぱいの光の幕。おりた土地では、三日間、影が七色になる。|夜空のオーロラ|幕のすそを踏まれると、くすぐったがる|終演のあいさつが長い
dis:3|mix|ヒカリノツノ|deer|li|atk|f0fff4|a0ffe0|ff8ad0|3|21|角から極光をあふれさせる鹿。暗い冬の村へ、明かりを配って歩く。|極光をまとった鹿|角にひっかかった雲を、そのままにする|足音のかわりに、鈴の音がする
dis:4|gate|オワリノサイレン|trai|hi|fast|a01a1a|ffe0c0|ffd020|4|12|破滅の朝にだけ鳴る、走る警報。鳴りおわるまでは、だれも負けていない。|最後の警報|ふだんは、子守歌を小さく鳴らす|鳴らさずに済んだ日を、手帳につける
dis:4|eat|ハラノナカノ火山|elep|hi|wall|5a2a2a|ff8a3a|ffe080|4|9|腹の中に火山を七つ持つ巨獣。七つぜんぶがしずかな日は、百年に一度。|歩く火山帯|げっぷの前に、森へ知らせて回る|温泉が好き。というより、温泉のもと
dis:5|rpg|クズレルトウ|hous|ya|jam|4a3a5a|d0c0e0|f05a8a|4|24|くずれつづけている塔。一段落ちるたび、上に一段生まれるので、高さは変わらない。|くずれる塔|落ちたれんがは、村の家になっている|「あと少し」が口ぐせ
dis:5|mix|ヒビワレタマゴ|egg|ya|atk|3a3a44|ff5a5a|ffe0a0|4|8|割れ目が世界じゅうに広がる卵。中にいるものは、出てくる気がない。|ひびの入った卵|割れ目を、金色の絵の具でなおす|ノックされると、二回返す
dis:6|yok|ダレモイナイ祭|drum|ya|mage|3a0a1a|f0d0a0|ff3a3a|4|5|すべてが終わったあとの祭りを、ひとりで続けている太鼓。まだ客を待っている。|終わった祭りの太鼓|一人でも来たら、世界は終わらないと決めた|綿あめの作り方も覚えた
dis:6|eat|ムクロノ大樹海|tree|ki|wall|1a2a1a|a8b890|d04a4a|4|4|ほろんだ星をまるごと包んだ森。根の下で、次の芽がもう準備をしている。|滅んだ星の森|枯れ葉の一枚ずつに、昔の街の名がある|芽が出た日は、森じゅうが息をとめる
myth:0|rpg|ムメイノ剣歌|skel|li|atk|e8e0d0|d8b060|3a5ac0|1|17|歌にだけ残った英雄の骨。自分の歌の、まちがった歌詞を気に入っている。|語りつがれた剣士|実は剣より、料理がうまかった|二番の歌詞で、いつも照れる
myth:0|eat|ハジメノ狩人狼|beast|ki|fast|5a6a4a|e8f0c8|f09030|2|12|人といっしょに狩りをした、最初の狼。今も、焚き火の外側で見張っている。|狩人と歩いた狼|名前は、焚き火の数だけある|骨より、焼きいもが好き
myth:1|yok|ハンブンノ月童|star|ya|heal|3a3a8a|fff0b0|f0a0c0|2|21|半分が神で、半分は人の子。満月の日は働き、新月の日は遊ぶ。|半月のこども|半分こが、世界一うまい|転ぶと、両方の親を呼ぶ
myth:1|rpg|カタツバサノ竜子|dragon|li|fast|f0d8a0|ffffff|8a5ad0|2|16|竜の母と、人の父を持つ子。翼は片方だけなので、飛ぶ時はだれかと手をつなぐ。|片翼の竜の子|飛べた高さより、つないだ手の数を自慢する|もう片方の翼は、影の中にある
myth:2|mix|コケノ古龍ムーア|dragon|ki|wall|4a6a3a|c8d8a0|e0b040|3|4|動かなくなって千年。背中に村ができ、祭りができ、方言まで生まれた。|苔に埋もれた竜|まばたきは、村の記念日になる|村の子の名前は、全員知っている
myth:2|eat|フルキバノ王|theropod|mu|atk|8a8070|f0e8d8|a03a2a|3|9|牙が一本、時代に一本。今の牙は、四つめの時代のもの。|化石になりきらない王|ぬけた牙は、山になっている|硬い物は、孫に割ってもらう
myth:3|yok|ミズカガミ大明神|serpent|mi|heal|2a9ad0|e8ffff|f0d060|3|21|湖の底から、願いごとを読む神。字が下手な願いほど、ていねいに読む。|水鏡の神|お供えの団子は、半分返してくる|返事は、波の数で伝える
myth:3|rpg|カジノ大神ヒノマガネ|golem|hi|atk|a04a20|ffd070|fff0d0|3|24|世界で最初の釘を打った鍛冶の神。今もその釘が、空をとめている。|火の神と金床|なまくらな剣ほど、かわいがる|打つ音で、雲が起きる
myth:4|rpg|リュウノハハ|hydr|li|heal|f0e0c0|fff8e8|d08a3a|4|21|すべての竜に、飛び方を教えた竜。どの子の卵の殻も、まだ持っている。|竜たちの母|首ごとに、ちがう子守歌を歌う|巣立った日を、空の色で覚えている
myth:4|gate|テンガイリュウ|dragon|mu|mage|20283a|8ab0ff|ff5a3a|4|15|門の外の空を泳ぐ竜。うろこの一枚が、ひとつの街の空になっている。|空の外側の竜|うろこを替える日は、街に雪がふる|見上げてくれた人に、こっそり晴れを送る
myth:5|mix|サイショノシズク|blob|mi|heal|8ad8ff|f0fcff|3a7ae0|3|18|世界にいちばん初めに落ちた水。海は、この子がさびしがって作った。|最初の一滴|雨の日は、親戚の集まりだと思っている|ぬれるのは、ちょっと苦手
myth:5|eat|ヒトツメノ火|candle|hi|mage|ff6a2a|fff0b0|6a1a1a|3|16|世界で最初についた火。すべての焚き火を、自分の孫だと思っている。|最初の火|消えそうな火を見ると、遠くから息をとめる|焼きすぎは、わざとではない
myth:6|rpg|ギョクザノ獅子王|deer|li|atk|d8a020|fff4c0|8a1a3a|4|10|すべての王が、王になる前に会う王。「向いていない」と言われた者だけが、よい王になる。|玉座の獣|冠は重いので、昼寝の枕にしている|頭を下げられると、もっと低く下げる
myth:6|yok|ヨイヤミノ大殿|bat|ya|jam|2a1030|e0b0f0|f0c030|4|10|夜に生きるすべての者の主君。命令したことは、一度もない。|夜の城の主|家来の名前を、寝言で全員言える|朝帰りの者に、みそ汁を出す
myth:7|gate|ソラヲスベルモノ|manta|mu|mage|f0f0ff|6a7af0|f0b0ff|4|21|空という空をすべる、いちばん静かな支配者。影に入った者は、少しだけ飛べる。|天をおおう翼|降りる場所がないので、だれかに止まりたい|雲の形を決める仕事は、気分
myth:7|mix|ネムリノ大君|snail|ya|wall|4a3a7a|f0e0ff|ffd070|4|21|この世の眠りをすべて治める。殻の中には、まだだれも見ていない夢が積んである。|夢を背負う殻|悪い夢は、自分で食べる|寝坊の言いわけを、全部信じてくれる
taboo:0|yok|シメナワサマ|thing|ya|wall|e8e0c8|ffffff|c02a2a|2|13|何かを封じている縄。封じられた本人とは、もう長い友だち。|結ばれたしめ縄|ほどけかけると、自分で結びなおす|中の子に、毎日天気を教えている
taboo:0|rpg|アカズノ書|bookm|ya|mage|3a1a1a|e8d0a0|d0a030|2|24|鎖で巻かれた本。読むと不幸になると言われるが、中身は料理の本。|鎖の禁書|題名だけは、こわそうに書いた|しょうゆの染みが、いちばんのひみつ
taboo:1|eat|ソコナシノ呼ビ声|fish|ya|jam|0a1a2a|4ad0c0|f0f0a0|3|16|奈落の底から、名前を呼ぶ魚。落ちた人を、いつも押し上げている。|深い穴の灯り|呼び声は、じつは「あぶないよ」|底に落ちた物で、小さな店を開いている
taboo:1|gate|ラクジツノ底|spider|ya|atk|2a0a2a|e05a7a|ffb050|3|15|沈んだ太陽を、糸でつるしている蜘蛛。朝になると、そっと引き上げる。|奈落につられた夕日|重いので、休みの日がほしい|糸が切れた日は、夜が長くなった
taboo:2|mix|サイゴノ一輪|plant|ya|mage|1a1a1a|f0f0f0|e02a5a|3|3|すべてが終わる日に咲く花。咲かないように、毎朝みんなが水をやりすぎる。|終わりの花|つぼみのまま、とても長生き|実は、咲くのがこわい
taboo:2|rpg|トジタ目|ghost|ya|jam|2a2a3a|c0b0d8|ff4a4a|4|8|ひらくと終わると言われる、大きなまぶた。眠っているふりが、世界一うまい。|開いてはいけない目|薄目で、みんなを見ている|まつげに、鳥の巣がある
taboo:3|gate|ムゲンノ向コウ|wheel|ya|fast|0a0a1a|b060ff|40ffe0|4|15|無限を数え終わってしまった者。することがないので、もう一度はじめから数えている。|ねじれた輪|途中で話しかけられるのを、待っている|好きな数は、いつも「次の数」
taboo:3|eat|クラヤミノ皿|chest|ya|atk|0a0a0a|e0e0e0|a02aff|4|23|何をのせても消える皿。消えたものは、裏がわの食卓で、だれかが食べている。|底のない皿|おかわりの声が、かすかに聞こえる|のこさず食べる者には、とても親切
demon:0|rpg|ヨツデノ魔将|scor|hi|atk|7a1020|ffb080|2a1a2a|3|10|四本の腕で、四つの戦を同時にこなす魔神。五つめの用事は、いつも忘れる。|四つ腕の魔将|左下の手は、編み物をしている|負けた相手に、傷薬を送る
demon:0|yok|ワライ面ノ魔|skel|ya|jam|f0e8e0|2a1a2a|e02a4a|2|13|笑いの面をかぶった魔神。面の下は、もっと笑っている。|祭りの笑い面|泣いている子の前では、面をはずす|冗談がすべると、山がひとつ消える
demon:1|eat|オオグイ魔天|octo|hi|atk|4a0a0a|ff7040|ffe0a0|4|9|魔神たちが、そろって頭を下げる魔神。理由は、食事代をぜんぶ払ってくれるから。|魔の宴の主|きらいな物は、こっそり隣の皿へ|いただきますの声が、雷より大きい
demon:1|gate|シンクノ羽王|angel|ya|mage|1a0a1a|e02a3a|ffd060|4|16|落ちた天使が、落ちた先で王になった姿。空に帰る道は知っているが、ここが気に入っている。|真紅の六枚羽|羽のそうじに、半日かかる|昔の仲間と、今も手紙を出しあう
world:0|mix|セカイガメノ子|shell|ki|wall|3a8a5a|d0f0c0|3a8ae0|4|18|甲らの上に、まだ小さな世界がひとつのっている。転ばないことだけを考えて歩く。|世界を背負う亀|甲らの海で、ときどき波が立つ|世界の朝が来ると、目をさます
world:0|gate|チイサナ世界|ufo|mi|mage|2a7ad0|8ae08a|ffffff|4|24|手のひらにのる、本物の世界。中の人たちも、こちらを「小さい」と思っている。|手のひらの星|中で雨がふると、少し重くなる|のぞきこむと、だれかが手をふる
ex:0|gate|ヌル|ghost|mu|jam|d8d8d8|ffffff|a0a0a0|1|15|測ると「なし」と出る。いるのに、いない。返事だけは、いつも早い。|空っぽの記録|名簿では、いつも空白の行|呼ばれると「はい」と二回言う
ex:0|mix|カラッポウ|egg|mu|wall|e8ecf0|ffffff|b8c0c8|1|24|中身が何もない卵。何もないことが、本人の自慢。|空の殻|ふると、しずかな音がする|だいじな物を、あずかってくれる
ex:1|mix|ミクロン|bug|ki|fast|8ad05a|f0ffd8|ff6a8a|1|4|小さすぎて、測る前に見失う。実は、いつも肩の上にいる。|目に見えない虫|くしゃみ一回で、となりの国まで行く|大きな声がとくい。聞こえないけれど
ex:1|eat|ツブノツブ|star|li|heal|ffe890|ffffff|f0a050|1|4|粉のひと粒の、そのまたひと粒。集まっても、やっぱりひと粒。|光るほこり|日なたで、ゆっくり踊っている|そうじの日は、全力で逃げる
ex:2|gate|ヴォイドリップ|blob|ya|jam|0a0a20|4a4a9a|e0e0ff|2|15|したたり落ちた、何もない場所。ふれた音が、三秒だけ遅れて聞こえる。|空間のしずく|水たまりのふりをして休む|落とし物を、別の日に返す
ex:2|rpg|スキマノ主|chest|ya|wall|14141e|8a8ab0|ff9a4a|2|23|本だなと壁のすきまに住む虚無。なくした物は、だいたいここにある。|家具のすきま|返してほしい時は、三回お願いする|ほこりには、くわしい
ex:3|yok|「オナジ」|cube|mu|jam|f0f0f0|e04a8a|3a3a3a|2|15|「同じ」という考えそのもの。二つならべると、どちらが本人か、本人も迷う。|そっくりな二つ|まちがい探しが、いちばん苦手|双子には、先にあいさつする
ex:3|mix|「ハンブン」|candle|li|heal|fff0f4|ffb0c8|7ac0ff|2|21|「はんぶんこ」という考えが、姿を持ったもの。何でも、ちょうど半分にしてくれる。|分けあう灯り|余りが出ると、相手にあげる|ひとりの時は、少しうすくなる
ex:4|rpg|ラクカノ法|elep|mu|wall|7a7a8a|e0e0e8|f0c040|3|24|「物は下へ落ちる」を決めている。休むと、りんごが空へのぼってしまう。|落ちるという決まり|風船のことは、大目に見ている|階段は、きちんと一段ずつ
ex:4|gate|ジュンバンノ法|trai|li|fast|e0e8f0|4a8af0|ff5a4a|3|15|「先に来た者が先」を守る法則。割りこむと、時間が一分もどされる。|ならぶ列車|ゆずり合いには、とても弱い|いちばん後ろの人を、よく見ている
ex:5|rpg|ゼッタイノ盾|shell|li|wall|ffffff|ffe070|2a4ad0|4|24|絶対に割れない盾。「絶対に割る矛」とは、親友なので会ったことがない。|矛盾のかたほう|会う約束は、ずっと先にしている|自分をたたく雨の音が好き
ex:5|eat|ゼッタイノ矛|kang|hi|atk|e02a2a|ffffff|ffd040|4|17|絶対につらぬく矛をかかえた獣。「絶対に割れない盾」には、手紙だけを送っている。|矛盾のもうかたほう|手紙には、よく穴があく|当てる前に、必ず声をかける
ex:6|gate|エンドロール|bookm|mu|mage|101010|f8f8f8|8ad0ff|4|16|終わりにだけ流れる、長い名前の列。最後に、読んでいる人の名前がある。|終わりの字幕|まちがえた字は、一つもない|流れ終わると、もう一度はじめる
ex:6|yok|「マタネ」|peng|li|heal|f8f0e0|ffd0a0|5a8ae0|3|21|お別れの最後に言うことば。終わりなのに、いちばん続きのにおいがする。|手をふる影|ふり返ると、まだ手をふっている|「さよなら」とは、遠い親戚
gen:0|eat|ヒラキノ双葉|plant|ki|heal|6ae06a|f4ffe0|f0d040|3|3|何もない所に最初の芽を出す。のびた分だけ、世界がひらいていく。|地をひらく双葉|右の葉は空を、左の葉は地面を決めた|水やりは、自分でする
gen:0|rpg|トビラビラキ|hous|li|atk|f0e8d8|ffd060|4a8ae0|4|24|「はじまり」と書かれた扉。開けた回数だけ、世界に朝がある。|世界のはじめの扉|ノックの音で、相手の気分が分かる|閉めるのは、いつも最後の人にまかせる
gen:1|mix|ネンドノ手|golem|ki|mage|c89a6a|f8e8d0|5ab0a0|4|24|生きものの形を、粘土で作ってきた大きな手。耳の長さで、いつも迷う。|形を作る手|失敗作ほど、長くとっておく|最後の仕上げは、くすぐること
gen:1|gate|ホシヲ描ク筆|bird|li|mage|f8f8ff|ffe04a|ff5a9a|3|16|飛んだあとに、星が描かれる鳥。下書きの星は、昼に光っている。|星を描く筆|インクが切れると、雨になる|端っこの星ほど、ていねいに描く
gen:2|yok|ヨヲツムグモノ|spider|li|jam|f0f0ff|d0a0ff|ffd04a|4|21|世界を一本の糸で編んでいる。結び目のひとつひとつが、だれかの出会い。|世界を編む糸|ほつれた所は、わざと残す|結び目をほどいたことは、一度もない
gen:2|eat|ハジマリノ鍋|drum|hi|heal|8a4a2a|fff0c0|f05a3a|4|20|海も山も、この鍋から出てきた。かくし味は、まだだれにも言っていない。|世界を煮こんだ鍋|ふたをあけると、昔の匂いがする|おかわりの数だけ、世界が広がる
gen:3|rpg|ナンデモデキルコ|mush|li|mage|ffffff|ffe8f0|f0c040|2|21|何でもできる。だから今日は、何をしないかを考えている。|全能の小さなきのこ|できないふりが、少し上手|だれかと一緒にやるのが、いちばん好き
gen:3|mix|ルールブレイカ|star|hi|atk|f0f4ff|ff5ab0|5affd0|3|15|決まりを書きかえる消しゴムと鉛筆。消した決まりの中に、「ひとりぼっち」がある。|決まりを書きかえる星|書く前に、必ずみんなに聞く|消しかすは、雪になってふる`.split('\n').forEach((s, i) => { const [f, k, n, a, el, ro, c0, c1, c2, gz, om, eco, mt, o1, o2] = s.split('|'), [c, j] = f.split(':'), r = FRM[c][4][+j], t = i % 5, id = 'x' + (101 + i), big = c === 'gen' || c === 'world' || r > 14;
  const look = L(a, '#' + c0, '#' + c1, '#' + c2, { eye: ['vg', 'o', 'v', 'g', 'c'][(i * 3) % 5][0], om: +om, ot: big ? 3 : 2, sz: [1, .9, 1.1, 1.3, 1.45][+gz] }); if (r > 8) look.gem = 1; if (big) look.orb = 1; if (c === 'myth' && +j > 5) look.crown = 1; if (c === 'demon') look.horn = 4; if (['dis', 'taboo'].includes(c) && !['hous', 'trai', 'drum', 'chest'].includes(a)) look.spike = 3 + i % 3; if (c === 'verse' && r > 9 || c === 'gen' && t < 2) look.wing = 'feather';
  const d = { id, n, k, r, fr: [c, +j], el, ro, look, gz: +gz, eco, mo: [mt + 'をかたどった姿', `${FRM[c][3][+j]}の名にふさわしい、ひと目で分かる形`, '動きのひとつに、その格の気配がある'], or: [o1, o2], vb: ['神秘', '変な', 'かっこいい', '不気味', 'かわいい'][t], tm: '朝昼夕夜', wx: '', nw: 5, gt: 'sp', hm: false, no: DEX.length + 1 }; if (k === 'yok') Object.assign(d, { tr: Object.keys(TRB)[i % 9], pl: '番外の門', kd: 'fam' }); DEX.push(d); SP[id] = d; (SPL[f] ||= []).push(id); });
DXM = DEX.length - DXH;
const SPA = Object.values(SPL).flat(), frN = d => FRM[d.fr[0]][3][d.fr[1]], frC = (c, n) => `<span class="rk sp" style="--c:${FRM[c][1]}">${n}</span>`;
rkB = (r, d) => d?.fr ? frC(d.fr[0], frN(d)) : `<span class="rk" style="--c:${rkC(r)}">${esc(rkN(r))}</span>`;
const frHit = (d, v) => { const [c, i] = v.split(':'); return !!d.fr && d.fr[0] === c && (i === undefined || d.fr[1] === +i); }, frOpt = () => [['', '特別枠'], ...Object.keys(FRM).flatMap(c => [[c, `【${FRM[c][0]}】すべて`], ...FRM[c][3].map((n, i) => [`${c}:${i}`, '　' + n])])];
const frEq = (c, i) => c === 'ex' ? '強さは測定不能' : `強さの目安は ${RK[FRM[c][4][i]]} くらい`;
const frCard = d => { if (!d.fr) return ''; const [c, i] = d.fr, F = FRM[c]; return `<div class="frc" style="--c:${F[1]}"><small>特別枠のランク</small><p>${rkB(0, d)}<b>${F[0]}</b>　${F[2]}。</p><p class="lad">${F[3].map((n, j) => j === i ? `<b>${n}</b>` : n).join(c === 'ex' ? '・' : ' → ')}</p><small>${frEq(c, i)}</small></div>`; };
/* 図鑑の「ランク表」：通常ランク・特別枠・見比べる */
let frT = 0; A.frt = i => { frT = +i; dexMenu(); };
A.frg = a => { const [k, ...v] = a.split(':'); Object.assign(dF, { q: '', r: '', fr: '', el: '', o: '', vb: '', hu: '', ro: '', gz: '' }); dF[k] = v.join(':'); dK = 'all'; dN = 60; dT = 'mon'; dexMenu(); $('#sh .bd').scrollTop = 0; };
function rankTab() {
  const N = {}; DEX.forEach(d => { const q = N[d.fr ? d.fr.join(':') : d.r] ||= [0, 0]; q[0]++; if (G.dex[d.id]?.o) q[1]++; }); const cell = k => N[k] || [0, 0];
  let h = `<p>ランクは2種類ある。強さの順に並ぶ<b>通常ランク</b>と、それとは別に名のる<b>特別枠</b>。どのモンスターも、どちらかひとつを持つ。</p>${chips('frt', [[0, '通常ランク'], [1, '特別枠'], [2, '見比べる']], frT)}`;
  if (frT === 0) h += `${G.rk.map((r, i) => `<div class="li">${rkB(RK.length + i)}<span class="tx"><small>${esc(r.d || '主人公だけが作れる、新しい段')}</small></span></div>`).reverse().join('')}${RK.map((r, i) => `<button class="li rkl" data-a="frg:r:${i}">${rkB(i)}<span class="tx"><small>${fmt(cell(i)[0])}種　仲間にした ${fmt(cell(i)[1])}</small></span><span class="r">見る</span></button>`).reverse().join('')}`;
  if (frT === 1) h += Object.keys(FRM).map(c => `<div class="frs" style="--c:${FRM[c][1]}"><h4>${FRM[c][0]}</h4><p>${FRM[c][2]}。</p>${FRM[c][3].map((n, i) => `<button data-a="frg:fr:${c}:${i}"><b>${n}</b><small>${cell(c + ':' + i)[0]}種・仲間 ${cell(c + ':' + i)[1]}</small></button>`).join(c === 'ex' ? '' : '<i>→</i>')}</div>`).join('');
  if (frT === 2) h += `<p>左の通常ランクと、同じくらいの強さの特別枠を並べた表。上ほど強い。</p>${RK.map((r, i) => { const S = Object.keys(FRM).filter(c => c !== 'ex').flatMap(c => FRM[c][4].map((v, j) => v === i ? `<button class="rkx" data-a="frg:fr:${c}:${j}">${frC(c, FRM[c][3][j])}</button>` : '')).join(''); return `<div class="cmp">${rkB(i)}<div>${S || '<span class="nn">−</span>'}</div></div>`; }).reverse().join('')}<div class="cmp"><b>測定不能</b><div>${FRM.ex[3].map((n, j) => `<button class="rkx" data-a="frg:fr:ex:${j}">${frC('ex', n)}</button>`).join('')}</div></div>`;
  return h;
}
/* --- 番外の門：特別枠のランクを持つモンスターに会う --- */
const spLv = r => r < 9 ? Math.round(7 + r * 6) : TOPL[r - 9][0], spW = f => (SPL[f] || []).filter(i => G.spx?.[i]).length, spOn = (c, i) => c === 'ex' || i === 0 || spW(`${c}:${i - 1}`) > 0 || spW(`${c}:${i}`) > 0; let spT = 'verse'; A.spt = c => { spT = c; spMenu(); $('#sh .bd').scrollTop = 0; };
function spMenu() { const F = FRM[spT]; sheet('番外の門', `<p>通常ランクでは呼べない者たちの門。勝つと必ず仲間になる（2回目からは3回に1回）。${spT === 'ex' ? 'EX級は、どこからでも挑める。' : '1体に勝つと、次のランクが開く。'}</p>${chips('spt', Object.keys(FRM).map(c => [c, FRM[c][0], FRM[c][1]]), spT)}<p><b>${F[0]}</b>　${F[2]}。</p>${F[3].map((n, i) => { const f = spT + ':' + i, o = spOn(spT, i); return `<h4>${frC(spT, n)}Lv${spLv(F[4][i])}<small class="sr">${spW(f)}／${SPL[f].length}</small></h4>${o ? `<div class="bkg">${SPL[f].map(id => { const d = SP[id]; return `<button class="bkc" data-a="spx:${id}">${G.spx?.[id] ? '<i class="bkw" style="background:#2f8a4e">撃破</i>' : ''}${thumb(d.look)}<b>${d.n}</b><small>${szB(szOf(d))}${elB(d.el)}</small></button>`; }).join('')}</div>` : `<p>${F[3][i - 1]}に1回勝つと開く。</p>`}`; }).join('')}`, { k: F[1], stay: 1, keep: stackS.length }); }
A.spx = async id => { const d = SP[id], lv = spLv(d.r); if (!d?.fr || !spOn(...d.fr)) return; if (DG) return toast('部屋から出てから挑もう'); const wk = weakOf(d.el).filter(x => EL[x]).map(elB).join(''); if (!await ask(`${d.n}に挑む？`, `${rkB(0, d)} Lv${lv}　弱点 ${wk || 'なし'}<br>${d.eco}`, '挑む')) return; shutAll(); startBattle([{ id, lv, rk: d.r }], { boss: 1, bh: d.r < 9 ? 4 + d.r * .35 : TOPL[d.r - 9][1], spx: id }); };
{ const a0 = afterWin; afterWin = async (es, o) => { if (!o.spx) return a0(es, o); const id = o.spx, d = SP[id], [c, i] = d.fr, f = !(G.spx ||= {})[id], n0 = i + 1 < FRM[c][3].length && c !== 'ex' && !spOn(c, i + 1); G.spx[id] = (G.spx[id] || 0) + 1; const g = give({ gold: 300 * (d.r + 1) * (d.r > 8 ? 4 : 1), mana: 10 + d.r * 12, mat: { star: f ? 1 + (d.r >> 2) : 1 } }); if (f || Math.random() < 1 / 3) { join(newMon(id, Math.min(50, Math.max(5, spLv(d.r) - 5)), { pl: 3 })); save(); sfx('rare'); await dlg(`<div class="sf" style="--c:${FRM[c][1]}">${live(d.look, 'xl')}<h3>${d.n}</h3><p>${rkB(0, d)} が仲間になった！</p></div><button class="bt go w" data-r="1">よろしくね</button>`); } save(); await note('番外の門　突破！', g.join('\n') + (n0 ? `\n\n「${FRM[c][3][i + 1]}」が開いた！` : '')); }; }
MNU.push(['sp', '番外の門', '#4a2a6a', 4]);
ACH.push(...[[1, { mat: { star: 2 } }], [20, { cns: { t: 3 }, mat: { star: 10 } }], [39, { cns: { t: 10, s: 3 }, mat: { star: 30 } }]].map(([n, r]) => ['sx' + n, `番外のランク${n}`, `特別枠のランク${n}種類に、番外の門で勝つ`, n, () => Object.keys(SPL).filter(f => spW(f)).length, r, n === 39 ? '番外を知りつくした者' : undefined]));
/* 世界を歩いていても、ごくまれに会える（強すぎる者は出ない） */
{ const s0 = spawnMon; spawnMon = (id, lv, r, x, z, o = {}) => { if (G.q >= 4 && !DG && !SP[id].mt && Object.keys(o).every(k => k === 'col') && Math.random() < .04) { const L0 = SPA.filter(i => SP[i].k === W.k && SP[i].r <= 8 && Math.abs(SP[i].r - r) <= 1); if (L0.length) { id = pick(L0); r = SP[id].r; o = {}; } } return s0(id, lv, r, x, z, o); }; }
/* ===== クエスト・依頼の難易度（モンスターのランクとは別の物差し） ===== */
const DIF = [['初級', '#3f8a3a'], ['中級', '#2b7a8a'], ['上級', '#2b62c4'], ['超級', '#6a48c8'], ['G級', '#a85a08'], ['マスターランク', '#8a6200'], ['絶境', '#c2410c'], ['輪廻', '#b83280'], ['地獄級', '#b91c1c'], ['超地獄級', '#a31515'], ['絶地獄級', '#8f1010'], ['超絶地獄級', '#7a0c0c'], ['極', '#4c1d95'], ['究極', '#431a86'], ['神究極', '#3a1676'], ['壊滅級', '#374151'], ['絶壊滅級', '#2b3340'], ['超絶壊滅級', '#1f2630'], ['天絶', '#9d174d'], ['界絶', '#1e3a8a'], ['冥絶', '#0f4c5c'], ['滅絶', '#450a0a'], ['∞級', '#000000']];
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
/* 前の難易度名で取った称号を、今の名前へ */
{ const R = { '超絶・廻': '輪廻', '超絶': '絶境', '激究極': '神究極', '爆絶': '天絶', '轟絶': '界絶', '黎絶': '冥絶' }, f = t => { const k = Object.keys(R).find(k => t?.startsWith(`【${k}】`) || ['疾風', '不倒', '無傷'].some(x => t?.startsWith(`【${k}・${x}】`))); return k ? t.replace(k, R[k]) : t; }, m0 = migrate; migrate = g => { g = m0(g); g.spx ||= {}; g.titles = [...new Set(g.titles.map(f))]; g.title = f(g.title); return g; }; }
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
  await dlg(`<div class="hqw" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}　突破</small><h3>${q.n}</h3>${nw.length ? `<p>称号を手に入れた</p>${nw.map(t => `<div>${tiB(t)}</div>`).join('')}` : ''}<ul>${HTT.slice(1).map(h => `<li class="${ok[h[0]] ? 'ok' : ''}">${ok[h[0]] ? '✓' : '・'} ${h[1]}：${h[3](q)}</li>`).join('')}</ul><p>${R.rd}ターン（自己最短 ${H.b}ターン）</p><div class="p">${g.join('\n')}</div>${H.n === 1 ? `<p>${HQX[q.i][3]}</p><p>主人公の力が、一段上がった。${HQ[q.i + 1] ? `<br><b>${DIF[q.dn + 1][0]}の依頼が開いた。</b>` : ''}</p>` : ''}</div>${nw.length ? `<div class="rw"><button class="bt" data-r="0">あとで</button><button class="bt go" data-r="1">称号をつける</button></div>` : '<button class="bt go w" data-r="0">つづける</button>'}`).then(v => { if (v && nw.length) { G.title = nw.at(-1); save(); toast('称号をつけた'); } });
}
/* --- クエスト画面 --- */
let qbT = 0, qbH = null; A.qbt = i => { qbT = +i; qbMenu(); $('#sh .bd').scrollTop = 0; };
const qbRow = (b, s, r = '', a = '') => `<${a ? 'button' : 'div'} class="li" ${a ? `data-a="${a}"` : ''}><span class="tx"><b>${b}</b><small>${s}</small></span>${r ? `<span class="r">${r}</span>` : ''}</${a ? 'button' : 'div'}>`;
function qbMenu() {
  newDay(); const reg = G.q >= 19; if (G.cnt.reg) fillMis(); let h = chips('qbt', [[0, '下位'], [1, '上位'], [2, '高難易度'], [3, '記録と称号']], qbT);
  if (qbT < 2) { const R = {}, ad = (i, x) => (R[i] ||= []).push(x); QST.slice(0, G.q + 1).forEach((q, i) => ad(difQ(q), qbRow(q.n, `物語　第${q.ch}章　${q.gl || ''}`, i < G.q ? '<span class="ok">達成</span>' : '今の目的', i < G.q ? '' : 'qlog2')));
    SQ.filter(s => G.q >= Math.max(WQ[s[1].startsWith('r:') ? 'gate' : s[1]] || 0, s[4].q || 0)).forEach(s => ad(difS(s), qbRow(SQT[s[0]] || `${SP[s[0]].n}の頼みごと`, `依頼人：${SP[s[0]].n}　${sqD(s[0])}　${s[1].startsWith('r:') ? RM[s[1].slice(2)].n : WD[s[1]].n}`, { 1: '進行中', 2: '<span class="ok">達成</span>' }[G.sq[s[0]]] || '受けられる')));
    G.day0.l.forEach((m, i) => ad(difM(m), qbRow(misN(m)[0], `今日の日課　${misText(m)}`, G.day0.got.includes(i) ? '<span class="ok">達成</span>' : `${m.p}／${m.n}`, 'qbl'))); if (reg) { G.mis.forEach(m => ad(difM(m), qbRow(misN(m)[0], `ギルドの依頼　${misText(m)}`, `${m.p}／${m.n}`, 'qbg'))); G.gates.forEach(g => ad(difG(g), qbRow(`${RKT.gate[g.r]}の門を閉じる`, '門都カナメ', g.done ? '<span class="ok">達成</span>' : '開いている'))); }
    h += `<p>${qbT ? '<b>上位クエスト</b>　上級 → 超級' : '<b>下位クエスト</b>　初級 → 中級'}。難易度は依頼のむずかしさで、モンスターのランクとは別の物差し。</p>` + (qbT ? [2, 3] : [0, 1]).map(i => `<h4>${difB(i)}<small class="sr">${(R[i] || []).length + QB.filter(q => q.d === i && qbOpen(q)).length}件</small></h4>${QB.filter(q => q.d === i).map(q => { const S = G.qn?.[q.id] || {}; return qbOpen(q) ? `<button class="qcd" style="--c:${QTY[q.t][1]}" data-a="qn:${q.id}">${thumb(SP[q.lk].look, 's')}<span>${qbT1(q.t)}<b>${q.n}</b><small>依頼人 ${q.by}　${KT[q.w].w}</small></span><em>${S.ok ? '達成' : S.on ? '途中' : ''}</em></button>` : ''; }).join('')}${(R[i] || []).reverse().slice(0, 30).join('') || '<p>まだない。物語を進めると増える。</p>'}`).join(''); }
  if (qbT === 2) { h += `<p>G級から始まる、命がけの依頼。ひとつ突破すると次が開き、主人公も強くなる。</p>${HQ.map(q => { const o = hqOn(q.i), H = G.hq[q.i] || {}; return o ? `<button class="hq" style="--c:${DIF[q.dn][1]}" data-a="hq:${q.i}"><small>${DIF[q.dn][0]}</small><b>${q.n}</b><span>${HTT.map(t => `<i class="${H[t[0]] ? 'on' : ''}">${t[1]}</i>`).join('')}</span></button>` : `<div class="hq no" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}</small><b>${q.n}</b><span>${q.i ? `${DIF[q.dn - 1][0]}を突破すると開く` : '第5章をクリアすると開く'}</span></div>`; }).join('')}`; }
  if (qbT === 3) h += `<div class="card ct"><small>今の称号</small><p>${tiB(G.title)}</p>${btn('dxt2', 'ほかの称号を選ぶ', 's')}</div><h4>高難易度の記録　${hqN()}／${HQ.length}</h4>${HQ.filter(q => G.hq[q.i]?.c).reverse().map(q => { const H = G.hq[q.i]; return `<div class="hqr" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}</small><b>${q.n}</b><small>勝利 ${H.n}回　最短 ${H.b}ターン　初クリア ${H.c}</small>${HTT.map(t => { const n = t[2](q); return H[t[0]] ? `<button data-a="tiq:${q.i}:${t[0]}" aria-pressed="${G.title === n}">${tiB(n)}<em>${G.title === n ? '表示中' : 'つける'}</em></button>` : `<div><span>${t[1]}：${t[3](q)}</span><em>未達成</em></div>`; }).join('')}</div>`; }).join('') || '<p>まだ記録はない。</p>'}`;
  sheet('クエスト', h, { k: qbT === 2 ? '#3a1020' : '#b0481a', stay: 1, keep: stackS.length });
}
A.qlog2 = () => nav(questLog, qbMenu); A.qbl = () => nav(() => liveMenu('mis'), qbMenu); A.qbg = () => nav(() => guildMenu(1), qbMenu); A.dxt2 = () => { dT = 'ttl'; ttG = hqN() ? 1 : 0; nav(dexMenu, qbMenu); };
A.tiq = a => { const [i, k] = a.split(':'), q = HQ[+i]; if (!G.hq[+i]?.[k]) return; G.title = HTT.find(t => t[0] === k)[2](q); sfx('make'); save(); qbMenu(); };
A.hq = i => { qbH = +i; nav(hqMenu, qbMenu); };
function hqMenu() { const q = HQ[qbH], d = SP[q.b], H = G.hq[q.i] || {}, T = [...G.party.map(mo).filter(Boolean)], av = Math.round([G.hero.lv, ...T.map(m => m.lv)].reduce((a, b) => a + b, 0) / (T.length + 1)); sheet(DIF[q.dn][0], `<div class="hqh" style="--c:${DIF[q.dn][1]}"><small>${DIF[q.dn][0]}</small><h3>${q.n}</h3><p>${q.tx}</p></div><div class="card"><small style="display:block">依頼人</small><b>${HQX[q.i][0]}</b><p>${HQX[q.i][1]}</p>${H.c ? `<p class="ok">そのあと：${HQX[q.i][3]}</p>` : ''}</div><div class="hv">${live(d.look)}<div><b>${d.n}</b><small>${rkB(q.r, d)}</small><small>${elB(d.el)}Lv${q.lv}　弱点 ${weakOf(d.el).map(elB).join('') || 'なし'}</small>${q.ad.length ? `<small>手下：${q.ad.map(x => SP[x].n).join('、')}</small>` : ''}</div></div><p class="${av < q.lv - 8 ? 'bad' : ''}">自分たちの平均 Lv${av}${av < q.lv - 8 ? '　このままでは、まず勝てない' : ''}</p><h4>しかけ</h4><ul>${q.g.map(g => `<li><b>${HGM[g][0]}</b>　${g === 'doom' ? `${q.dm}ターンで全滅する` : g === 'cap' ? `ボスが1ターンに受けるダメージは、最大HPの${Math.round(HQR(q.i) * 100)}%まで` : HGM[g][1]}</li>`).join('')}</ul><p><b>完全防御</b>　守りの盾がある仲間が「防御」した番は、ダメージを受けない。「無傷」をねらう時の切り札。最初のターン、敵は動かない。</p><h4>もらえる称号</h4>${HTT.map(t => `<div class="li"><span class="tx">${tiB(t[2](q))}<small>${t[3](q)}</small></span><span class="r ${H[t[0]] ? 'ok' : ''}">${H[t[0]] ? '取得済み' : '未取得'}</span></div>`).join('')}<p>負けても、失うものはない。</p>${btn('hqg:' + q.i, '挑む', 'go w')}`, { k: DIF[q.dn][1], stay: 1, keep: stackS.length }); }
const hqES = q => [{ id: q.b, lv: q.lv, rk: q.r, dm: q.pm || 1 }, ...q.ad.map(id => ({ id, lv: q.lv - 6, rk: Math.max(6, q.r - 2), dm: 1.6 }))];
A.hqg = async i => { const q = HQ[+i]; if (!hqOn(q.i) || DG) return DG && toast('部屋から出てから挑もう'); if (!await ask(`<small>${DIF[q.dn][0]}</small><br>${q.n}`, '逃げることはできない。挑む？', '挑む')) return; shutAll(); startBattle(hqES(q), { boss: 1, bh: q.bh, hq: q }); };
MNU.push(['qb', 'クエスト', '#b0481a', 2]);
/* --- 称号の一覧：ふつう／高難易度 --- */
let ttG = 0; A.ttg = i => { ttG = +i; dexMenu(); };
const ttlTab = () => { const L0 = ttG ? TTLH : TTL0(), h = L0.filter(t => G.titles.includes(t[0])).length; return `<div class="card ct"><small>今の称号</small><p>${tiB(G.title)}</p></div>${chips('ttg', [[0, 'ふつうの称号'], [1, '高難易度の称号']], ttG)}<p>手に入れた称号 ${h}／${L0.length}。押すと名のれる。</p>${L0.map(([t, c], i) => { const o = G.titles.includes(t), m = hqT(t), op = !ttG || o || hqOn(i >> 2); return `<button class="li" data-a="${o ? 'ti2:' + t : 'x'}" aria-pressed="${G.title === t}"><span class="tx"><b>${o ? tiB(t) : m ? `${DIF[m[0]][0]}${m[1] ? '・' + m[1] : ''}` : '？？？'}</b><small>${op ? c : 'まだ開いていない'}</small></span><span class="r ${o ? 'ok' : ''}">${o ? G.title === t ? '使用中' : '取得済み' : '未取得'}</span></button>`; }).join('')}`; };
