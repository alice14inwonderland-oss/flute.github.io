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
    { name: "八木澤 教司", nameEn: "Satoshi Yagisawa", kana: "やぎさわ", era: "contemporary", eraLabel: "現代", years: "1975–", link: "composers/yagisawa.html" }
  ],
  works: [
    { title: "フルート・ソナタ ロ短調 Op.1-9 HWV 367b", composer: "ゲオルク・フリードリヒ・ヘンデル", kana: "ふるーとそなた", era: "baroque", eraLabel: "バロック", link: "works/handel_sonata_b_minor_page.html", aliases: ["ヘンデル ソナタ ロ短調", "Handel Sonata B minor"] },
    { title: "6つのソナタ Op.2 第1巻 TWV 40:101, 104, 102", composer: "ゲオルク・フィリップ・テレマン", kana: "むっつのそなた", era: "baroque", eraLabel: "バロック", link: "works/telemann_sonatas_page.html", aliases: ["テレマン ソナタ", "Telemann Sonatas Op.2"] },
    { title: "フルート協奏曲 ト短調《海の嵐》RV 437", composer: "アントニオ・ヴィヴァルディ", kana: "うみのあらし", era: "baroque", eraLabel: "バロック", link: "works/Vivaldi_uminoarasi_page.html", aliases: ["海の嵐", "La tempesta di mare", "Vivaldi RV 437"] },
    { title: "24のカプリス・エチュード Op.26", composer: "テオバルト・ベーム", kana: "かぷりす", era: "romantic", eraLabel: "ロマン派", link: "works/boehm_24caprices_op26_page.html", aliases: ["24 Caprices Op.26", "ベーム カプリス"] },
    { title: "アンダンテとロンド Op.25", composer: "フランツ・ドップラー", kana: "あんだんてとろんど", era: "romantic", eraLabel: "ロマン派", link: "works/doppler_andanterondo_page.html", aliases: ["Andante and Rondo Op.25"] },
    { title: "ハンガリー小二重奏曲 Op.36", composer: "フランツ・ドップラー", kana: "はんがりーしょうにじゅうそうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/doppler_duettino_hongrois36_page.html", aliases: ["Duettino hongrois Op.36"] },
    { title: "ハンガリー田園幻想曲 Op.26", composer: "フランツ・ドップラー", kana: "はんがりーでんえんげんそうきょく", era: "romantic", eraLabel: "ロマン派", link: "works/doppler_hungarian_fantasy_page.html", aliases: ["Hungarian Pastoral Fantasy", "Fantaisie pastorale hongroise"] },
    { title: "バラード Op.288", composer: "カール・ライネッケ", kana: "ばらーど", era: "romantic", eraLabel: "ロマン派", link: "works/Reinecke_balad288_page.html", aliases: ["Reinecke Ballade Op.288", "ライネッケ バラード"] },
    { title: "朝〜《ペール・ギュント》組曲より", composer: "エドヴァルド・グリーグ", kana: "あさ", era: "romantic", eraLabel: "ロマン派", link: "works/grieg_morning_page.html", aliases: ["グリーグ 朝", "Morning Mood", "Peer Gynt"] },
    { title: "Enseignement Complet de la Flûte", composer: "マルセル・モイーズ", kana: "あんせーにゅまん", era: "modern", eraLabel: "20世紀", link: "works/enseignement_complet_de_la_flute_page.html", aliases: ["モイーズ 教本", "Moyse Enseignement"] },
    { title: "ジュエリーズ", composer: "八木澤 教司", kana: "じゅえりーず", era: "contemporary", eraLabel: "現代", link: "works/yagisawa_jewelry.html", aliases: ["Jewelries", "八木澤 ジュエリーズ"] },
    { title: "トリプルあいす", composer: "八木澤 教司", kana: "とりぷるあいす", era: "contemporary", eraLabel: "現代", link: "works/yagisawa_tripleice.html", aliases: ["Triple Ice", "八木澤 トリプルあいす"] }
  ]
};
