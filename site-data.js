// Flute Library 共通データ
// 作曲家一覧・曲一覧・トップ検索は、すべてこのファイルを参照します。
// ページを追加したら、ここに1件追加してください。
window.FLUTE_LIBRARY_DATA = {
  composers: [
    { name: "ヨハン・ゼバスティアン・バッハ", nameEn: "Johann Sebastian Bach", kana: "ばっは", era: "baroque", eraLabel: "バロック", years: "1685–1750", link: "composers/bach-js.html" },
    { name: "ゲオルク・フリードリヒ・ヘンデル", nameEn: "Georg Friedrich Händel", kana: "へんでる", era: "baroque", eraLabel: "バロック", years: "1685–1759", link: "composers/handel.html" },
    { name: "ゲオルク・フィリップ・テレマン", nameEn: "Georg Philipp Telemann", kana: "てれまん", era: "baroque", eraLabel: "バロック", years: "1681–1767", link: "composers/telemann.html" },
    { name: "アントニオ・ヴィヴァルディ", nameEn: "Antonio Vivaldi", kana: "ゔぃゔぁるでぃ", era: "baroque", eraLabel: "バロック", years: "1678–1741", link: "composers/vivaldi.html" },
    { name: "テオバルト・ベーム", nameEn: "Theobald Böhm", kana: "べーむ", era: "romantic", eraLabel: "ロマン派", years: "1794–1881", link: "composers/boehm.html" },
    { name: "フランツ・ドップラー", nameEn: "Franz Doppler", kana: "どっぷらー", era: "romantic", eraLabel: "ロマン派", years: "1821–1883", link: "composers/f_doppler.html" },
    { name: "カール・ドップラー", nameEn: "Karl Doppler", kana: "どっぷらー", era: "romantic", eraLabel: "ロマン派", years: "1825–1900", link: "composers/k_doppler.html" },
    { name: "カール・ライネッケ", nameEn: "Carl Reinecke", kana: "らいねっけ", era: "romantic", eraLabel: "ロマン派", years: "1824–1910", link: "composers/reinecke.html" },
    { name: "ジョルジュ・ビゼー", nameEn: "Georges Bizet", kana: "びぜー", era: "romantic", eraLabel: "ロマン派", years: "1838–1875", link: "composers/bizet.html" },
    { name: "エドヴァルド・グリーグ", nameEn: "Edvard Grieg", kana: "ぐりーぐ", era: "romantic", eraLabel: "ロマン派", years: "1843–1907", link: "composers/grieg.html" },
    { name: "マルセル・モイーズ", nameEn: "Marcel Moyse", kana: "もいーず", era: "modern", eraLabel: "20世紀", years: "1889–1984", link: "composers/moise.html" },
    { name: "八木澤 教司", nameEn: "Satoshi Yagisawa", kana: "やぎさわ", era: "contemporary", eraLabel: "現代", years: "1975–", link: "composers/yagisawa.html" },
    { name: "ヴォルフガング・アマデウス・モーツァルト", nameEn: "Wolfgang Amadeus Mozart", kana: "もーつぁると", era: "classical", eraLabel: "古典派", years: "1756–1791", link: "composers/mozart.html" },
    { name: "フェリックス・メンデルスゾーン", nameEn: "Felix Mendelssohn", kana: "めんでるすぞーん", era: "romantic", eraLabel: "ロマン派", years: "1809–1847", link: "composers/mendelssohn.html" },
    { name: "クロード・ドビュッシー", nameEn: "Claude Debussy", kana: "どびゅっしー", era: "impressionist", eraLabel: "近代", years: "1862–1918", link: "composers/debussy.html" },
    { name: "ジャック・イベール", nameEn: "Jacques Ibert", kana: "いべーる", era: "modern", eraLabel: "20世紀", years: "1890–1962", link: "composers/ibert.html" },
    { name: "ポール・タファネル", nameEn: "Paul Taffanel", kana: "たふぁねる", era: "romantic", eraLabel: "ロマン派", years: "1844–1908", link: "composers/taffanel.html" },
    { name: "フィリップ・ゴーベール", nameEn: "Philippe Gaubert", kana: "ごーべーる", era: "modern", eraLabel: "20世紀", years: "1879–1941", link: "composers/gaubert.html" },
    { name: "エルネスト・ケーラー", nameEn: "Ernesto Köhler", kana: "けーらー", era: "romantic", eraLabel: "ロマン派", years: "1849–1907", link: "composers/kohler.html" },
    { name: "ヨアヒム・アンデルセン", nameEn: "Joachim Andersen", kana: "あんでるせん", era: "romantic", eraLabel: "ロマン派", years: "1847–1909", link: "composers/andersen.html" },
    { name: "ジュゼッペ・ガリボルディ", nameEn: "Giuseppe Gariboldi", kana: "がりぼるでぃ", era: "romantic", eraLabel: "ロマン派", years: "1833–1905", link: "composers/gariboldi.html" },
    { name: "ガブリエル・フォーレ", nameEn: "Gabriel Fauré", kana: "ふぉーれ", era: "impressionist", eraLabel: "近代", years: "1845–1924", link: "composers/faure.html" },
    { name: "ピョートル・チャイコフスキー", nameEn: "Pyotr Ilyich Tchaikovsky", kana: "ちゃいこふすきー", era: "romantic", eraLabel: "ロマン派", years: "1840–1893", link: "composers/tchaikovsky.html" }

  ],
  works: [
    { title: "フルート・ソナタ ロ短調 Op.1-9 HWV 367b", composer: "ゲオルク・フリードリヒ・ヘンデル", kana: "ふるーとそなた", era: "baroque", eraLabel: "バロック", link: "works/handel_sonata_b_minor_page.html", genres: ["sonata"], aliases: ["ヘンデル ソナタ ロ短調", "Handel Sonata B minor"] },
    { title: "6つのソナタ Op.2 第1巻 TWV 40:101, 104, 102", composer: "ゲオルク・フィリップ・テレマン", kana: "むっつのそなた", era: "baroque", eraLabel: "バロック", link: "works/telemann_sonatas_page.html", genres: ["duo", "sonata"], aliases: ["テレマン ソナタ", "Telemann Sonatas Op.2"] },
    { title: "フルート協奏曲 ヘ長調《海の嵐》RV 433", composer: "アントニオ・ヴィヴァルディ", kana: "うみのあらし", era: "baroque", eraLabel: "バロック", link: "works/Vivaldi_uminoarasi_page.html", genres: ["concerto"], aliases: ["海の嵐", "La tempesta di mare", "Vivaldi RV 433"] },
    { title: "24のカプリス・エチュード Op.26", composer: "テオバルト・ベーム", kana: "かぷりす", era: "romantic", eraLabel: "ロマン派", link: "works/boehm_24caprices_op26_page.html", genres: ["solo-etude", "method"], aliases: ["24 Caprices Op.26", "ベーム カプリス"] },
    { title: "アンダンテとロンド Op.25", composer: "フランツ・ドップラー", kana: "あんだんてとろんど", era: "romantic", eraLabel: "ロマン派", link: "works/doppler_andanterondo_page.html", genres: ["duo", "piano"], aliases: ["Andante and Rondo Op.25"] },
    { title: "ハンガリー小二重奏曲 Op.36", composer: "フランツ・ドップラー", kana: "はんがりーしょうにじゅうそうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/doppler_duettino_hongrois36_page.html", genres: ["duo", "piano"], aliases: ["Duettino hongrois Op.36"] },
    { title: "ハンガリー田園幻想曲 Op.26", composer: "フランツ・ドップラー", kana: "はんがりーでんえんげんそうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/doppler_hungarian_fantasy_page.html", genres: ["piano"], aliases: ["Hungarian Pastoral Fantasy", "Fantaisie pastorale hongroise"] },
    { title: "バラード Op.288", composer: "カール・ライネッケ", kana: "ばらーど", era: "romantic", eraLabel: "ロマン派", link: "works/Reinecke_balad288_page.html", genres: ["piano"], aliases: ["Reinecke Ballade Op.288", "ライネッケ バラード"] },
    { title: "朝〜《ペール・ギュント》組曲より", composer: "エドヴァルド・グリーグ", kana: "あさ", era: "romantic", eraLabel: "ロマン派", link: "works/grieg_morning_page.html", genres: ["orchestra"], aliases: ["グリーグ 朝", "Morning Mood", "Peer Gynt"] },
    { title: "Enseignement Complet de la Flûte", composer: "マルセル・モイーズ", kana: "あんせーにゅまん", era: "modern", eraLabel: "20世紀", link: "works/enseignement_complet_de_la_flute_page.html", genres: ["method"], aliases: ["モイーズ 教本", "Moyse Enseignement"] },
    { title: "ジュエリーズ", composer: "八木澤 教司", kana: "じゅえりーず", era: "contemporary", eraLabel: "現代", link: "works/yagisawa_jewelry.html", genres: ["ensemble"], aliases: ["Jewelries", "八木澤 ジュエリーズ"] },
    { title: "トリプルあいす", composer: "八木澤 教司", kana: "とりぷるあいす", era: "contemporary", eraLabel: "現代", link: "works/yagisawa_tripleice.html", genres: ["ensemble"], aliases: ["Triple Ice", "八木澤 トリプルあいす"] },
    { title: "17のメカニズム日課大練習", composer: "ポール・タファネル＆フィリップ・ゴーベール", kana: "じゅうななのめかにずむ", era: "modern", eraLabel: "20世紀", link: "works/taffanel_gaubert_17_page.html", genres: ["method", "solo-etude"], aliases: ["タファネル ゴーベール", "Taffanel Gaubert 17"] },
    { title: "35の練習曲 Op.33", composer: "エルネスト・ケーラー", kana: "さんじゅうごのれんしゅうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/kohler_35_op33_page.html", genres: ["method", "solo-etude"], aliases: ["ケーラー 練習曲", "Kohler Op.33"] },
    { title: "24の練習曲 Op.21", composer: "ヨアヒム・アンデルセン", kana: "にじゅうよんのれんしゅうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/andersen_24_op21_page.html", genres: ["method", "solo-etude"], aliases: ["アンデルセン 練習曲", "Andersen Op.21"] },
    { title: "20の小練習曲 Op.132", composer: "ジュゼッペ・ガリボルディ", kana: "にじゅっこのしょうれんしゅうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/gariboldi_20_op132_page.html", genres: ["method", "solo-etude"], aliases: ["ガリボルディ 練習曲", "Gariboldi Op.132"] },
    { title: "音階と分散和音〜480の技術練習", composer: "マルセル・モイーズ", kana: "おんかいとぶんさんわおん", era: "modern", eraLabel: "20世紀", link: "works/moyse_gammes_arpeges_page.html", genres: ["method", "solo-etude"], aliases: ["モイーズ 音階", "Gammes et arpèges"] },
    { title: "フルート協奏曲第1番 ト長調 K.313", composer: "ヴォルフガング・アマデウス・モーツァルト", kana: "ふるーときょうそうきょく", era: "classical", eraLabel: "古典派", link: "works/mozart_concerto_g_k313_page.html", genres: ["concerto"], aliases: ["モーツァルト 協奏曲", "Mozart K.313", "Mozart flute concerto"] },
    { title: "フルート協奏曲", composer: "ジャック・イベール", kana: "ふるーときょうそうきょく", era: "modern", eraLabel: "20世紀", link: "works/ibert_concerto_page.html", genres: ["concerto"], aliases: ["イベール 協奏曲", "Ibert flute concerto"] },
    { title: "牧神の午後への前奏曲", composer: "クロード・ドビュッシー", kana: "ぼくしんのごごへのぜんそうきょく", era: "impressionist", eraLabel: "近代", link: "works/debussy_faune_page.html", genres: ["orchestra"], aliases: ["ドビュッシー 牧神", "Prelude to the Afternoon of a Faun"] },
    { title: "スケルツォ〜《真夏の夜の夢》Op.61より", composer: "フェリックス・メンデルスゾーン", kana: "すけるつぉ", era: "romantic", eraLabel: "ロマン派", link: "works/mendelssohn_scherzo_page.html", genres: ["orchestra"], aliases: ["メンデルスゾーン スケルツォ", "Mendelssohn Scherzo"] },
    { title: "バレエ音楽《くるみ割り人形》Op.71", composer: "ピョートル・チャイコフスキー", kana: "くるみわりにんぎょう", era: "romantic", eraLabel: "ロマン派", link: "works/tchaikovsky_nutcracker_page.html", genres: ["orchestra"], aliases: ["くるみ割り人形", "葦笛の踊り", "チャイコフスキー", "The Nutcracker", "Dance of the Reed Flutes"] },
    { title: "シランクス", composer: "クロード・ドビュッシー", kana: "しらんくす", era: "impressionist", eraLabel: "近代", link: "works/debussy_syrinx_page.html", genres: ["solo-etude"], aliases: ["Syrinx", "ドビュッシー シランクス"] },
    { title: "シチリエンヌ Op.78", composer: "ガブリエル・フォーレ", kana: "しちりえんぬ", era: "impressionist", eraLabel: "近代", link: "works/faure_sicilienne_page.html", genres: ["piano"], aliases: ["Sicilienne", "フォーレ シチリエンヌ"] },
    { title: "マドリガル", composer: "フィリップ・ゴーベール", kana: "まどりがる", era: "modern", eraLabel: "20世紀", link: "works/gaubert_madrigal_page.html", genres: ["piano"], aliases: ["Madrigal", "ゴーベール マドリガル"] },
    { title: "フルート協奏曲第2番 ニ長調 K.314", composer: "ヴォルフガング・アマデウス・モーツァルト", kana: "ふるーときょうそうきょく", era: "classical", eraLabel: "古典派", link: "works/mozart_concerto_d_k314_page.html", genres: ["concerto"], aliases: ["モーツァルト 協奏曲 K.314", "Mozart K.314"] }
  ],
  genres: [
    { id: "piano", label: "フルートとピアノ", description: "ピアノ伴奏で演奏する定番レパートリー" },
    { id: "duo", label: "フルート二重奏", description: "2本のフルートで楽しむ曲" },
    { id: "ensemble", label: "フルートアンサンブル", description: "3重奏・6重奏など、みんなで演奏" },
    { id: "concerto", label: "協奏曲", description: "管弦楽をバックにソロを奏でる" },
    { id: "sonata", label: "ソナタ", description: "古典的な形式で書かれた作品" },
    { id: "solo-etude", label: "無伴奏・練習曲", description: "一人で向き合う技巧と音楽" },
    { id: "method", label: "教本", description: "奏法を学ぶための教材" },
    { id: "orchestra", label: "管弦楽曲", description: "オーケストラの名曲から" }
  ],
  eras: [
    { id: "baroque", label: "バロック", description: "バッハ、ヘンデル、テレマン、ヴィヴァルディの時代" },
    { id: "classical", label: "古典派", description: "モーツァルトの明るく均整のとれた時代" },
    { id: "romantic", label: "ロマン派", description: "歌うような旋律と豊かな表現" },
    { id: "impressionist", label: "近代", description: "ドビュッシーに代表される色彩の音楽" },
    { id: "modern", label: "20世紀", description: "近代フルート奏法の確立期" },
    { id: "contemporary", label: "現代", description: "今を生きる作曲家の作品" }
  ]
};
