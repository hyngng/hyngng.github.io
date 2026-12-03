---
title: "Blog Development Experience and Technical Notes"
personas: ["blog", "dev"]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-10-11 11:51:00 +0900
last_modified_at: 2026-10-11 18:56:00 +0900

math: true

lang: en-US
---

:::info
This post continues from the following two posts!

- [Why I Decided to Plan a New Blog Theme](https://hyngng.github.io/blog/reasons-to-make-blog/)
- [The Blog's Design Philosophy and Guiding Principles](https://hyngng.github.io/blog/blog-design-concept/)
:::

## **Introduction**

This post deals with technical matters, but I don't think that writing to prove one's own effort and competence carries the same weight today, in 2026, as it once did. In particular, I started writing this on August 19, and then GPT-6 Astra launched on September 4 and caused a great stir, and on September 22 Claude Opus 5.5 was released — we're at a point where another chapter has begun.

The usefulness of reading code myself is visibly declining, and I find myself doubting whether a project designed by a person with subjectivity carries meaning simply because of that. With so many people's attention shifting to AGI, I felt skepticism about writing a technical post, so I've preserved the draft as a draft but organized this mainly around the thoughts I had and the experiences I went through.

## **Implementing the Frame Effect**

**Background**

I had to build the frame effect, which sits close to the core of this theme's design. It had to hold functions like theme switching, RSS, and language settings in a narrow space while finishing the frame's inner corners — the frame running around the screen's edges — naturally with a reverse rounding that curves outward, unlike ordinary rounding.

**Implementation**

The frame is implemented as a separate component called `Frame.astro`, made to be called from every layout. I first made four frame pieces, then completed them by filling each inner corner with a reverse rounding as a pseudo-element using `radial-gradient`. It's roughly like the following.

```css
/* Reverse rounding on the left */
.left-action::after {
  background: radial-gradient(circle at 100% 100%,
    transparent var(--frame-radius),
    var(--color-frame) var(--frame-radius));
}
```

I have little experience with CSS, so even now I'm not comfortable working with it, but with the LLM's help I was able to find suitable ways to implement the concept. However, the use of `background` here is something I wrote deliberately, apart from any AI assistance, and I want to leave the reason on record.

![samsung-browser-tablet](/2026-10-11-blog-technical-notes/samsung-browser-tablet.webp)
*Samsung Internet showed a screen like the above in dark mode*

There was a problem: Samsung Internet on mobile forcibly adjusts web CSS in a dark-mode environment. As a result, I ran into the problem of the frame — a core element of this theme's design — appearing gray. When I experimented, it was a problem that couldn't be avoided even with the color-scheme meta tag, and neither Samsung nor Chromium, the browser it's based on, provided documentation on it; all I found was a statement in [Samsung's own official developer blog](https://developer.samsung.com/samsunginternet/blog/en-us/2020/12/15/dark-mode-in-samsung-internet) that it "may apply its own transformation to page colors and switch to a dark theme without the web developer's consent."

Fortunately, in my case the buttons inside the frame were still displaying normally, and taking that as a clue, I checked what bypassed the problem — the answer was to use the `background-color` property. I refactored the frame into separate box elements with that property, and it displays correctly now.

**Notes**

After applying that fix, at certain zoom levels subpixel rounding error created a 1px gap, so I adjusted the frame and the buttons within it to overlap by 1px.

## **Multilingual Optimization Work**

### **Language Settings and Locales**

**Background**

This is something I learned for the first time while building the multilingual support. There are three ways of expressing a locale, as follows.

|Expression|Example form|Description|Reference|
|---|---|---|---|
|`language`|`en`|Used in URL routing. For URLs, something simple and clear is enough.|[Unifying content under multilingual templates](https://developers.google.com/search/blog/2010/09/unifying-content-under-multilingual)|
|`ogLocale`|`en_US`|`og:locale` enforces the `xx_XX` format.|[The Open Graph protocol](https://ogp.me/)|
|`bcp47`|`en-US`|Metadata and manifests such as `hreflang`|-|

There were two things that required a decision. First, if possible, to create and use an alternative instead of a method that declares supported languages. Second, to create a place that handles the three formats `xx`, `xx_XX`, and `xx-XX` in relation to one another.

**Implementation**

Rather than declaring locale expressions as an array in a separate `config` file, I made it so that a page's supported languages can be determined flexibly, and so that the author defines the language once in BCP 47 format in the post's front matter. The entered locale information passes through `Intl.Locale` and is converted into the `xx` and `xx_XX` formats as follows, then assigned throughout.

```ts
export function deriveLocaleMeta(code: string): LocaleMeta {
  const m = new Intl.Locale(code).maximize();
  const region = m.region ?? '';
  const bcp47 = m.language + (region ? `-${region}` : '');
  const ogLocale = `${m.language}_${region}`;
  return { code, bcp47, language: m.language, region, ogLocale };
}
```

### **Sitemap Optimization**

**Implementation**

Only one sitemap is generated at the root, and language-specific pages link to one another as `alternate` and to the root as `x-default`. As of writing this, my blog supports six languages besides my native Korean, so on a local server, for example, it appears as follows.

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

**Notes**

Even by a rough heuristic, the sitemap length grows with the square of the number of supported languages, compared with supporting just one. Checking it in practice, it does feel excessively long compared with the old sitemap, but the reason I keep it anyway is to comply with the guidelines Google provides. If you look at Google Search Central's [Tell Google about localized versions of your page — guidelines for all methods of specifying language versions](https://developers.google.com/search/docs/specialty/international/localized-versions#all-method-guidelines), two points are stated.

- "Each language version must list itself as well as all other language versions."
- "If two pages don't both point to each other, the tags will be ignored. This is so that someone on another site can't arbitrarily create a tag naming itself as an alternative version of one of your pages."

It was a little baffling, but that's why I decided to keep the fat sitemap. I had heard before that a sitemap is a document meant for machines, but seeing that web-advisor services don't raise this inefficiency as a problem let me accept it.

### **Generating RSS by Condition**

**Background**

RSS 2.0 has no standard tag corresponding to `hreflang`, and separating feeds by language and by persona suits the theme's identity well, so this theme generates multiple RSS feeds. On top of that, I had to apply the routing principle that the default language doesn't specify language information in the URL consistently to RSS as well.

**Implementation**

Depending on the combination of language and persona, the following four cases arise.

|Case|Form|
|---|---|
|For posts in the default language|`/rss.xml`|
|In the default language, for a specific author's posts|`/{author}/rss.xml`|
|For posts in a given foreign language|`/{lang}/rss.xml`|
|In a given foreign language, for a specific author's posts|`/{lang}/{author}/rss.xml`|

For the per-language feed `/[lang]/rss.xml`, since `[lang]` is a dynamic route parameter, the static build has to be told in advance, via `getStaticPaths`, which `lang` values exist. Because the default language is handled separately by `/rss.xml`, I excluded `defaultLocale` from the supported locales and, for each remaining locale, passed only `lang` without the slash, taken from the path `/lang` that `localePath` returns.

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

Among the per-author feeds, the foreign-language one, `/{lang}/{author}/rss.xml`, requires every combination of author and non-default language. So I iterate over the author list `ALL_AUTHORS`, pairing each author with every non-default language to create paths, and use `flatMap` to merge them into a single flat array. The per-author feeds for the default language are not included in this list.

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

**Notes**

When Chinese is supported as both `zh-CN` and `zh-TW`, both become `/zh/` and collide; I addressed this with a structure that uses a short code like `/zh/` when the language subtag is unique, promotes to BCP 47 form like `/zh-cn/` and `/zh-tw/` when two or more locales share the same language, and halts the build with a `throw` if a collision still remains.

## **Trial Support for llms.txt**

**Background**

The idea of supporting a separate `llms.txt` as a way to consume fewer tokens when gathering a website's context is only a proposal, and even now, as I write this, it's hard to find an existing LLM service that looks for `llms.txt` first when given a website link. But from around late 2025 and early 2026, various third-party SEO services began pointing out that sites should support `llms.txt`, and recently an `llms.txt` item was added to the Google Search Console page.

**Implementation**

Along with the low implementation cost, I decided this theme would support `llms.txt` too. `llms.txt` is generated dynamically for the purpose of introducing every post in one place, and I designed it to serve roughly as an RSS for AI. The theme's main information, persona information, post titles, portions of post bodies, and URLs are wrapped in Markdown syntax and provided dynamically; for my blog, for example, it is provided as follows.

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
...(the rest omitted)
```

**Notes**

- `llms.txt` is generated only once for a fixed language. The language setting for `llms.txt` can be changed in `site.config.ts`, but most global frontier LLMs are known to show the highest accuracy with prompts given in English, so reflecting that, it is provided with a default of `en-US`.
- The `llms.txt` address is specified in the `<head>` tag of every route for the purpose of informing LLMs. That said, after testing a few times, it doesn't seem to improve visibility much regardless of the model.

## **Handling Image Aspect Ratios**

**Background**

Body images in this theme first show a 16:9 shimmer before loading, then, once the image is fully loaded, pass through a smooth transition animation and hand over to the real thing. The problem was that the shimmer's ratio is fixed at 16:9, so when the actual image's ratio differs, the transition between shimmer and real image needed to be handled naturally.

**Implementation**

At first I built it by attaching the `.loaded` class after the image had fully loaded and setting `aspect-ratio: auto` to match the real ratio, and there was a problem where, the instant loading finished, the 16:9 box jumped to the real ratio all at once. I started looking for a new strategy, and learned that a browser fills in `naturalWidth` and `naturalHeight` immediately once the header is parsed, even before the whole image has been downloaded. Using that, I catch the first frame in which the values are filled via `requestAnimationFrame`, set the real aspect ratio as an inline `aspect-ratio` on the wrapper, and use CSS `transition: aspect-ratio 0.25s ease` to connect smoothly from 16:9 to the real ratio.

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

**Notes**

I had hoped that filling in `naturalWidth` and `naturalHeight` from the first packet would improve the time until the final image loads, but there wasn't much effect.

## **Unrealized Ideas**

I had an idea to generate, during the page build, a separate `.md` document that has undergone some processing such as comment removal in addition to the existing HTML, and, when a visitor is an AI agent, to show the `.md` source instead of the HTML in order to save tokens. A quick search showed that many web pages already do this in practice, but it's a problem that has to be solved on the server side rather than in a static web page, so it wasn't realized.

## **In Closing**

Once it was built to some extent, it looked plausible only on the surface, and I felt suspicious of where and how much AI slop there was. So I felt the need to review the code one by one, and as I actually began reading it, I found violations of convention and unsoundness by my own standards — loose separation of responsibilities, tight coupling, patchwork code that runs A to B and back to A, and the like. And here I felt a kind of dilemma over whether to delegate the work to AI or solve it alone.

Of course I could do it alone, but the project isn't small and it would mean spending time inefficiently. This takes my original intention back to the starting point. In my view, looked at a little more abstractly, the root of this problem lies in the fact that if an individual augmented by AI advances into a broader territory, then, paradoxically, it becomes hard to sustain without AI. Since a person can't set down the role of oversight, I'm left wondering to what degree the proportion of responsibility should be adjusted. I expect that fluctuating AI capability will keep reducing the portion handled by people going forward.
