---
title: "ブログ開発の経験と技術的事項"
personas: ["blog", "dev"]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-10-11 11:51:00 +0900
last_modified_at: 2026-10-11 18:56:00 +0900

math: true

lang: ja-JP
---

:::info
以下の二つの記事から続きます！

- [新しいブログテーマを企画するに至った理由](https://hyngng.github.io/blog/reasons-to-make-blog/)
- [ブログのデザイン哲学と設計の基調](https://hyngng.github.io/blog/blog-design-concept/)
:::

## **はじめに**

この記事は技術的事項を扱う記事だが、2026年の今日、自分の努力と力量を証明するために書くことは、もはやかつてほどの大きな意味を持たないと思う。特に、この記事を書き始めたのが8月19日なのだが、9月4日にGPT-6 Astraが登場して大きな反響を呼び、9月22日にはClaude Opus 5.5が公開され、また次の章へと移りつつある時点だ。

コードを直接読むことの効用は目に見えて下がってきており、人が主観を込めて設計したプロジェクトだからといって意味があるのか、疑問が湧いている。多くの人の視線がAGIへと移っている今、技術記事を書くことに懐疑感を覚え、草稿は草稿のまま保存しておき、考えたことや経験したことを中心にまとめた。

## **フレーム効果の実装**

**背景**

このテーマのデザイン上、核心に近いフレーム効果を作らなければならなかった。テーマ切り替え、RSS、言語設定といった機能を狭い空間に収めつつ、画面の縁を囲むフレームの内側の角は、一般的な丸めとは異なり、外側へ食い込む逆方向の丸めで自然に仕上げなければならなかった。

**実装**

フレームは `Frame.astro` という別個のコンポーネントとして実装され、すべてのレイアウトから呼び出されるようにした。四つのフレームをまず作り、それぞれの内側の角を `radial-gradient` を用いた疑似要素としての逆方向の丸めで埋めて完成させた。おおよそ次のような感じだ。

```css
/* 左側の逆方向の丸め */
.left-action::after {
  background: radial-gradient(circle at 100% 100%,
    transparent var(--frame-radius),
    var(--color-frame) var(--frame-radius));
}
```

CSSは触れた経験が少なく、今も扱うのは慣れていないが、LLMの助けによって概念の実装方法を適切に見つけることができた。ただ、ここで `background` を使うことはAIの補助を離れて私が意図的に書いたもので、理由を残しておきたい。

![samsung-browser-tablet](/2026-10-11-blog-technical-notes/samsung-browser-tablet.webp)
*Samsungブラウザはダークモードで上のような画面を見せた*

モバイルのSamsungブラウザがダークモード環境でウェブCSSを強制的に調整する問題があった。そしてその結果、このテーマのデザインの核心要素であるフレームが灰色に現れる問題を経験した。実験してみると、color-schemeメタタグでも避けられない問題だった。Samsung側も、基盤ブラウザであるChromium側も関連する文書を提供しておらず、ただ[Samsungの公式開発者ブログ](https://developer.samsung.com/samsunginternet/blog/en-us/2020/12/15/dark-mode-in-samsung-internet)で「ウェブ開発者の同意なしにページの色に独自の変換を適用し、ダークテーマへ切り替えることができる」という内容を見つけたのがすべてだった。

それでも私の場合、幸いにもフレーム内部のボタンは正常に表示されていたことを手がかりに、何がこの問題を回避するのかを確認してみると、`background-color` プロパティを使うのが正解だった。フレームをそのプロパティを備えた別のボックス要素へリファクタリングし、現在はよく表示されている。

**特記事項**

この事項を反映した後、特定のズームレベルでサブピクセルの丸め誤差によって1pxの隙間ができる問題があったため、フレームとフレーム内のボタンが1pxずつ重なるように調整した。

## **多言語最適化の作業**

### **言語設定とロケール**

**背景**

多言語対応の部分を作る中で初めて知ったことだ。ロケールの表現には次の三つがある。

|表現|形式の例|説明|参照した文書|
|---|---|---|---|
|`language`|`en`|URLルーティングで使われる。URLは単純明快なもので十分。|[Unifying content under multilingual templates](https://developers.google.com/search/blog/2010/09/unifying-content-under-multilingual)|
|`ogLocale`|`en_US`|`og:locale` は `xx_XX` 形式を強制する。|[The Open Graph protocol](https://ogp.me/)|
|`bcp47`|`en-US`|`hreflang` などのメタデータ／マニフェスト|-|

決定が必要だった事項は次の二つだった。一つ、可能ならば対応言語を宣言する方法の代わりに代替案を作って使うこと。二つ、`xx`、`xx_XX`、`xx-XX` という三つの形式を互いに関連づけて処理する場所を作ること。

**実装**

ロケール表現は、別の `config` ファイルで配列として宣言する代わりに、ページの対応言語が流動的に決定できるようにし、ポストのフロントマターで書き手がbcp47形式で言語を一度定義するようにした。入力されたロケール情報は、次のように `Intl.Locale` を経由して `xx`、`xx_XX` への形式変換を経て、あちこちに割り当てられる。

```ts
export function deriveLocaleMeta(code: string): LocaleMeta {
  const m = new Intl.Locale(code).maximize();
  const region = m.region ?? '';
  const bcp47 = m.language + (region ? `-${region}` : '');
  const ogLocale = `${m.language}_${region}`;
  return { code, bcp47, language: m.language, region, ogLocale };
}
```

### **サイトマップの最適化**

**実装**

サイトマップはルートページでただ一つだけ生成され、言語ごとのページは互いを `alternate` として、ルートを `x-default` として関係づける。この記事を書いている時点で、私のブログは母語である韓国語を除いて6つの言語に対応しているので、たとえばローカルサーバーでは次のように表示される。

```xml
<url>
  <loc>http://127.0.0.1:4321/</loc>
  <xhtml:link rel="alternate" hreflang="ko-KR" href="http://127.0.0.1:4321/"/>
  <xhtml:link rel="alternate" hreflang="en-US" href="http://127.0.0.1:4321/en/"/>
  <xhtml:link rel="alternate" hreflang="ru-RU" href="http://127.0.0.1:4321/ru/"/>
  <xhtml:link rel="alternate" hreflang="fr-FR" href="http://127.0.0.1:4321/fr/"/>
  <xhtml:link rel="alternate" hreflang="es-ES" href="http://127.0.0.1:4321/es/"/>
  <xhtml:link rel="alternate" hreflang="ja-JP" href="http://127.0.0.1:4321/ja/"/>
  <xhtml:link rel="alternate" hreflang="zh-CN" href="http://127.0.0.1:4321/zh/"/>
  <xhtml:link rel="alternate" hreflang="x-default" href="http://127.0.0.1:4321/"/>
</url>
```

**特記事項**

サイトマップの長さは、言語を一つ対応するときと比べて、ヒューリスティックに捉えても対応言語数の二乗で急増する。実際に確認してみると、旧サイトマップに比べてあまりに長いという印象があるが、それでも維持する理由は、Googleが示すガイドラインを遵守するためだ。Google Search Centralの[Google にページのローカライズ版を通知する - 言語バージョンを明示するすべての方法に関するガイドライン](https://developers.google.com/search/docs/specialty/international/localized-versions#all-method-guidelines)を確認すると、次の二つの事項が明記されている。

- 各言語バージョンは、その言語だけでなく他のすべての言語バージョンも列挙しなければならない。<sup>Each language version must list itself as well as all other language versions.</sup>
- 二つのページが互いを指していない場合、タグは無視される。これは、別のサイトにいるユーザーがページの代替バージョンとして名乗り、タグを恣意的に作れないようにするためだ。<sup>If two pages don't both point to each other, the tags will be ignored. This is so that someone on another site can't arbitrarily create a tag naming itself as an alternative version of one of your pages.</sup>

少し戸惑ったが、それゆえに太ったサイトマップを維持しておくことにした。サイトマップが機械を対象とした文書だということは先に聞いていたが、ウェブアドバイザーサービスがこの非効率を問題として提起しないのを見て、その内容を納得できた。

### **条件別のRSS生成**

**背景**

RSS 2.0には `hreflang` に相当する標準タグがないうえ、フィードを言語別、ペルソナ別に分けることがテーマのアイデンティティによく合うため、このテーマではRSSが複数生成される。ここに、基本言語はURLに言語情報を明示しないというルーティング原則を、RSSにも一貫して適用しなければならなかった。

**実装**

言語とペルソナ別の組み合わせに応じて、次の四つの場合分けが生まれる。

|区分|形式|
|---|---|
|基本言語のポストについて|`/rss.xml`|
|基本言語で、特定の作者のポストについて|`/{author}/rss.xml`|
|ある外国語のポストについて|`/{lang}/rss.xml`|
|ある外国語で、特定の作者のポストについて|`/{lang}/{author}/rss.xml`|

言語別フィード `/[lang]/rss.xml` は `[lang]` が動的ルートパラメータなので、静的ビルドの時点でどの `lang` 値が存在するかを `getStaticPaths` で前もって知らせておかなければならない。基本言語は `/rss.xml` が別に担うため、対応ロケールから `defaultLocale` を除き、残ったロケールごとに `localePath` が返すパス `/lang` からスラッシュなしの `lang` だけを渡す構造を作った。

```ts
// [lang]/rss.xml.ts
export async function getStaticPaths() {
  const locales = availableLocales.map((l) => l.code).filter((code) => code !== defaultLocale);
  return locales.map((code) => ({
    params: { lang: localePath(code).slice(1) },   // '/en' → 'en'
    props: { lang: code },
  }));
}
```

作者別フィードのうち外国語側の `/{lang}/{author}/rss.xml` は、作者と非基本言語のすべての組み合わせが必要になる。そこで作者リスト `ALL_AUTHORS` を走査しながら、作者ごとに非基本言語の全体を組み合わせてパスを作り、`flatMap` でこれを一つの平坦な配列にまとめるようにした。ここで基本言語の作者別フィードはこのリストに含まれない。

```ts
// [lang]/[author]/rss.xml.ts
export async function getStaticPaths() {
  const locales = availableLocales.map((l) => l.code).filter((code) => code !== defaultLocale);
  return ALL_AUTHORS.flatMap((author) =>
    locales.map((code) => ({
      params: { lang: localePath(code).slice(1), author: author.id },
      props: { author, lang: code },
    }))
  );
}
```

**特記事項**

中国語は `zh-CN` と `zh-TW` を同時に対応する場合、どちらも `/zh/` になって衝突する問題があり、言語サブタグが一意なら `/zh/` のような短いコードで、同じ言語を共有するロケールが二つ以上なら `/zh-cn/`、`/zh-tw/` のようにbcp47形式へ昇格させ、それでも衝突が残れば `throw` でビルドを停止する構造で補った。

## **llms.txtの試験的対応**

**背景**

ウェブサイトの文脈収集においてトークンをより少なく消費する方法として、別個の `llms.txt` を対応させようというアイデアは単なる提案にすぎず、現存するLLMサービスのうち、与えられたウェブサイトのリンクに対して `llms.txt` から探索するケースは、記事を書いている今も確認しにくい。ところが2025年末、2026年初め頃から、さまざまなサードパーティ製SEOサービスが `llms.txt` に対応すべきだと指摘し始めたかと思うと、最近ではGoogle Search Consoleのページに `llms.txt` の項目が追加された。

**実装**

実装コストが低いことに加えて、このテーマも `llms.txt` に対応することにした。`llms.txt` はすべてのポストを一か所で紹介する目的で動的に生成され、AI向けのRSS程度の役割を目標に設計した。このテーマの主要情報、ペルソナ情報とポストのタイトル、本文の一部とURLがMarkdown文法で包まれて動的に提供され、私のブログを例にすると次のように提供される。

```md
# HYNGNG

> Greetings 🔥

Default language: ko-KR. This document is written in English for LLM accessibility. Available locales: ko-KR, en-US, es-ES, fr-FR, ja-JP, ru-RU, zh-CN.

## Sections

- [Home](http://127.0.0.1:4321/)
- [RSS](http://127.0.0.1:4321/rss.xml)

## Authors

- [hyngng.art](http://127.0.0.1:4321/en/art/): Organizing artwork and thoughts about art.
- [hyngng.photography](http://127.0.0.1:4321/en/photography/): Organizing photos and thoughts about photography.
- [hyngng.dev](http://127.0.0.1:4321/en/dev/): Recording programming and development experiences.
- [hyngng.blog](http://127.0.0.1:4321/en/blog/): Organizing blog management records.
- [hyngng.essay](http://127.0.0.1:4321/en/essay/): Recording essays and thoughts.

### hyngng.art

- [Middle School Drawing Archive and Quick Review](http://127.0.0.1:4321/en/art/second-drawing-archive/): This is the second drawing archive. I have easily twice as much material as what I'm posting here, but for reasons of privacy, subject overlap, embarras...
- [Digital Drawing #6: Things I Drew in a Week](http://127.0.0.1:4321/en/art/sixth-drawings/): It's been a year. After such a long time, I actually felt like drawing again. I warmed up a bit and then just drew whatever came to mind. I think I had...
- [Digital Drawing #5: Casual Fantasy and More](http://127.0.0.1:4321/en/art/fifth-drawings/): As always with drawing, most of the time goes into deciding what to draw rather than actually drawing. I make a habit of jotting down ideas whenever the...
...(以下省略)
```

**特記事項**

- `llms.txt` は定められた言語に対して一度だけ生成される。`site.config.ts` で `llms.txt` の言語設定値を変更できるが、大多数のグローバルフロンティアLLMは英語で提供されたプロンプトで最も高い精度を示すことが知られており、それを反映して `en-US` の既定値で提供される。
- `llms.txt` のアドレスはLLMに知らせる目的で、すべてのパスの `<head>` タグで明示される。ただ、何度かテストしてみたところ、モデルを問わず可視性が大きく良くなるわけではないように見える。

## **画像のアスペクト比処理**

**背景**

このテーマの本文画像は、読み込み前に16:9のShimmerをまず見せ、画像をすべて読み込むと滑らかな切り替えアニメーションを経て実物へと引き継ぐ構造だ。問題はShimmerの比率が16:9に固定されているため、実際の画像の比率が異なるとき、Shimmerと実際の画像の間の切り替えを自然に処理する必要があった。

**実装**

最初は画像をすべて読み込んだ後に `.loaded` クラスを付けながら `aspect-ratio: auto` で実際の比率に合わせる方式で作ったが、読み込みが終わる瞬間に16:9のボックスが実際の比率へ一度に飛ぶ動作になる問題があった。新しい戦略を探し始め、ブラウザは画像をすべてダウンロードする前でもヘッダーだけ解析されれば `naturalWidth` と `naturalHeight` を即座に埋めるという特性を知った。これを利用し、`requestAnimationFrame` で値が埋まる最初のフレームを捉えてラッパーに実際のアスペクト比 `aspect-ratio` をインラインで設定し、CSSの `transition: aspect-ratio 0.25s ease` を通じて16:9から実際の比率へ滑らかにつながるようにした。

```ts
// src/utils/image-reveal.ts
const MAX_POLL_FRAMES = 60;
 
function syncAspectRatio(img: HTMLImageElement, target: HTMLElement): boolean {
  if (target.style.aspectRatio) return true;
  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
    target.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
    return true;
  }
  return false;
}
 
function pollAspectRatio(img: HTMLImageElement, target: HTMLElement): void {
  let frames = 0;
  const tick = () => {
    if (!img.isConnected) return;
    if (syncAspectRatio(img, target)) return;
    if (img.complete && img.naturalWidth === 0) return;
    if (++frames >= MAX_POLL_FRAMES) return;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
```

**特記事項**

最初のパケットで `naturalWidth` と `naturalHeight` を受け取って埋めるという点で、最終的な画像が読み込まれるまでの時間が少し改善されるのではないかと期待したが、大きな効果はなかった。

## **未実現のアイデア**

ページのビルド過程で、既存のHTMLに加えてコメントの除去など一部の処理を経た別個の `.md` 文書を生成し、アクセス者がAIエージェントである場合にトークン節約のためにHTMLではなく `.md` の原稿を見せようというアイデアがあった。簡単に調べてみると、すでに多くのウェブページが実際に適用している事項でもあるが、静的ウェブページではなくサーバー側で解決しなければならない問題として、実現には至らなかった。

## **おわりに**

ある程度できた頃には、見た目だけがもっともらしいだけで、AI Slopがどこにどれほどあるのか疑わしく感じられた。そこでコードをいちいち検討する必要があると感じ、実際にコードを読み始めるうちに、自分の基準での緩い責務分離、強結合、A→B→Aと続く場当たり的なコードなど、規約違反や不健全さを発見することができた。そしてここで、AIに作業を委任すべきか、一人で解決すべきかという一種のジレンマを感じた。

もちろん一人でもできるが、プロジェクトの規模は小さくなく、非効率に時間を割かなければならない。これは初心を原点へと引き戻す。私の考えでは、もう少し抽象的に見ると、この問題の根源は、AIで増強された個人がより広い領域へ進もうとすれば、逆説的にもAIなしでは持続しにくくなるという点にある。人が監督の役割を手放すことはできないので、責任の割合をどこまで調整すべきかが悩みどころだ。流動的なAIの性能は、今後も人が担う部分を減らし続けるのではないかと予想する。
