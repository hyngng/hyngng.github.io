---
title: "博客开发经验与技术事项"
personas: ["blog", "dev"]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-10-11 11:51:00 +0900
last_modified_at: 2026-10-11 18:56:00 +0900

math: true

lang: zh-CN
---

:::info
本文接续以下两篇文章！

- [策划新博客的缘由](https://hyngng.github.io/blog/reasons-to-make-blog/)
- [博客设计哲学与设计基调](https://hyngng.github.io/blog/blog-design-concept/)
:::

## **引言**

这篇文章虽然谈的是技术事项，但我认为，在2026年的今天，为了证明自己的努力与能力而写文章，已经不像从前那样有太大意义了。尤其是，这篇文章从8月19日开始写，而9月4日GPT-6 Astra发布、引起巨大反响，9月22日Claude Opus 5.5又公开，正处在翻过又一章的节点上。

亲自阅读代码的效用正明显下降；我也不禁怀疑，一个人带着主观意愿设计的项目，是否还有意义。在众多目光正转向AGI的当下，我对写技术文章感到怀疑；于是草稿就按草稿保留，另以自己的想法和经历为主做了整理。

## **画框效果的实现**

**背景**

我必须做出接近这个主题设计核心的画框效果。既要在一个狭小空间里容纳主题切换、RSS、语言设置等功能，又要让环绕屏幕边缘的画框内角以不同于普通圆角的、向外凹入的反向圆角自然地收尾。

**实现**

画框由名为`Frame.astro`的独立组件实现，并让它在所有布局中被调用。先做出了四个画框，再用基于`radial-gradient`的伪元素反向圆角填充各个内角，从而完成。大致如下。

```css
/* 左侧的反向圆角 */
.left-action::after {
  background: radial-gradient(circle at 100% 100%,
    transparent var(--frame-radius),
    var(--color-frame) var(--frame-radius));
}
```

我接触CSS的经验不多，至今仍不习惯驾驭它，但在LLM的帮助下，我得以适当地找到概念的实现方法。不过，这里使用`background`并非借助AI，而是我有意写的；我想把理由留下来。

![samsung-browser-tablet](/2026-10-11-blog-technical-notes/samsung-browser-tablet.webp)
*三星浏览器在深色模式下显示了如上画面*

移动端的三星浏览器在深色模式环境下会强制调整Web CSS，这是个问题。结果就遇到了这个主题的设计核心要素——画框——显示成灰色的问题。实验后发现，即使用color-scheme元标签也无法避免；三星方面和其底层浏览器Chromium方面都没有提供相关文档，我只在[三星官方开发者博客](https://developer.samsung.com/samsunginternet/blog/en-us/2020/12/15/dark-mode-in-samsung-internet)上找到一句"可以在未经Web开发者同意的情况下，对页面颜色施加自身的转换，切换为深色主题"。

不过就我而言，幸运的是画框内部的按钮显示正常；我以此为线索去查是什么绕过了这个问题，结果答案是利用`background-color`属性。我把画框重构为带有该属性的独立盒子元素，现在显示良好。

**注意事项**

应用该改动后，在特定缩放级别下会因亚像素舍入误差产生1px的缝隙，于是我把画框与画框内的按钮调整为彼此重叠1px。

## **多语言优化工作**

### **语言设置与区域设置**

**背景**

这是我在制作多语言支持部分时第一次了解到的内容。区域设置的表达有如下三种。

|表达|形式示例|说明|参考文档|
|---|---|---|---|
|`language`|`en`|用于URL路由。URL只要简单明了就够了。|[Unifying content under multilingual templates](https://developers.google.com/search/blog/2010/09/unifying-content-under-multilingual)|
|`ogLocale`|`en_US`|`og:locale`强制要求`xx_XX`格式。|[The Open Graph protocol](https://ogp.me/)|
|`bcp47`|`en-US`|用于`hreflang`等元数据/清单|-|

需要决定的事项有两点。第一，尽可能不用声明支持语言的方法，而是造一个替代方案来用。第二，造一个把`xx`、`xx_XX`、`xx-XX`三种格式相互关联处理的地方。

**实现**

区域设置不再在单独的`config`文件中以数组声明，而是改为让页面的支持语言能够动态确定；并由文章作者在文章frontmatter中以bcp47格式定义一次语言。输入的区域设置信息如下经`Intl.Locale`转换为`xx`、`xx_XX`格式，再分配到各处。

```ts
export function deriveLocaleMeta(code: string): LocaleMeta {
  const m = new Intl.Locale(code).maximize();
  const region = m.region ?? '';
  const bcp47 = m.language + (region ? `-${region}` : '');
  const ogLocale = `${m.language}_${region}`;
  return { code, bcp47, language: m.language, region, ogLocale };
}
```

### **站点地图优化**

**实现**

站点地图只在根页面生成一个，各语言页面之间以`alternate`互相关联，并与根页面以`x-default`建立关系。截至写这篇文章时，我的博客除母语韩语外还支持6种语言，因此在本地服务器上会显示如下。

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

**注意事项**

站点地图的长度，即便按支持一种语言时的情况粗略估算，也会随支持语言数的平方急剧膨胀。实际查看会发现它相比旧站点地图显得过于冗长；即便如此仍要保留，是为了遵守Google给出的指南。查看Google Search Central的[告知Google页面的本地化版本 - 关于标明语言版本的所有方法的指南](https://developers.google.com/search/docs/specialty/international/localized-versions#all-method-guidelines)，其中写明了以下两点。

- 每种语言版本都必须列出自身以及所有其他语言版本。<sup>Each language version must list itself as well as all other language versions.</sup>
- 如果两个页面不互相指向，标签就会被忽略。这是为了防止其他网站上的某个人随意创建标签，把自己的页面命名为你某个页面的替代版本。<sup>If two pages don't both point to each other, the tags will be ignored. This is so that someone on another site can't arbitrarily create a tag naming itself as an alternative version of one of your pages.</sup>

虽然有些尴尬，但我还是决定保留这份臃肿的站点地图。我先前就听说过站点地图是面向机器的文档，但看到各类网站管理员服务都没有把这种低效当作问题提出，我才接受了这个说法。

### **按条件生成RSS**

**背景**

RSS 2.0没有与`hreflang`相对应的标准标签，而且把feed按语言、按persona分开，也很符合这个主题的身份认同，因此这个主题会生成多个RSS。此外，"默认语言不在URL中写明语言信息"这一路由原则，也必须一致地应用到RSS上。

**实现**

按语言与persona的组合，会产生以下四种情况。

|区分|形式|
|---|---|
|默认语言的文章|`/rss.xml`|
|默认语言中，特定作者的文章|`/{author}/rss.xml`|
|某种外语的文章|`/{lang}/rss.xml`|
|某种外语中，特定作者的文章|`/{lang}/{author}/rss.xml`|

按语言划分的feed `/[lang]/rss.xml`中，`[lang]`是动态路由参数，因此必须在静态构建时通过`getStaticPaths`预先告知存在哪些`lang`值。默认语言由`/rss.xml`单独负责，所以从支持的区域设置中排除`defaultLocale`，对其余每个区域设置，获取`localePath`返回的路径`/lang`，去掉斜杠只传`lang`，构造成这样的结构。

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

按作者划分的feed中，外语一侧的`/{lang}/{author}/rss.xml`需要作者与非默认语言的所有组合。因此遍历作者列表`ALL_AUTHORS`，为每位作者与非默认语言全体配对生成路径，再用`flatMap`合并成一个扁平数组。这里，默认语言下按作者划分的feed不包含在此列表中。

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

**注意事项**

中文同时支持`zh-CN`和`zh-TW`时，两者都会成为`/zh/`而产生冲突；为此我做了补全：语言子标签唯一时使用`/zh/`这样的短代码，共享同一语言的区域设置有两个以上时，升级为`/zh-cn/`、`/zh-tw/`这样的bcp47格式，若仍有冲突，则用`throw`中止构建。

## **llms.txt的试行支持**

**背景**

作为在收集网站上下文时少消耗token的方法，支持单独`llms.txt`的想法目前仅仅是一项提案；在现存的LLM服务中，拿到一个网站链接后先去探查`llms.txt`的情况，截至写这篇文章时也很难确认。然而从2025年末、2026年初前后起，各种第三方SEO服务开始指出应当支持`llms.txt`，最近Google Search Console页面上还新增了`llms.txt`项目。

**实现**

考虑到实现成本低，这个主题也决定支持`llms.txt`。`llms.txt`以在一处介绍所有文章为目的动态生成，设计目标大致是充当面向AI的RSS。这个主题的主要信息、persona信息，以及文章标题、正文的一部分和URL，都用Markdown语法包裹起来动态提供；以我的博客为例，会提供如下内容。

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
...（以下省略）
```

**注意事项**

- `llms.txt`只针对一种既定语言生成一次。可以在`site.config.ts`中更改`llms.txt`的语言设置值，但据了解，多数全球前沿LLM在英语提供的提示词上准确度最高；反映这一点，默认以`en-US`提供。
- `llms.txt`的地址为了告知LLM，会在所有路径的`<head>`标签中写明。不过测试了几次后发现，不论哪种模型，可见性似乎都没有明显提升。

## **图片宽高比处理**

**背景**

这个主题的正文图片在加载前先显示16:9的Shimmer，图片全部载入后经过柔和的过渡动画，再交给真实图片。问题在于Shimmer的比例固定为16:9，当实际图片比例不同时，需要自然地处理Shimmer与实际图片之间的过渡。

**实现**

起初的做法是等图片全部载入后加上`.loaded`类，并用`aspect-ratio: auto`贴合实际比例；但这样在加载结束的瞬间，16:9的盒子会一下子跳到实际比例。于是我开始寻找新策略，并了解到浏览器的这样一个特性：即便还没下载完整个图片，只要文件头被解析，就会立刻填入`naturalWidth`和`naturalHeight`。利用这一点，用`requestAnimationFrame`抓住数值被填入的第一帧，将实际宽高比的`aspect-ratio`以内联方式设到包装元素上，再通过CSS的`transition: aspect-ratio 0.25s ease`，让16:9平滑过渡到实际比例。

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

**注意事项**

我原以为，既然能从第一个数据包就取得并填入`naturalWidth`和`naturalHeight`，最终图片加载完成所需的时间或许会有所改善，但并没有太大效果。

## **未实现的想法**

曾有一个想法：在页面构建过程中，除既有HTML外，再生成一份经过去除注释等部分处理的单独`.md`文档；当访问者是AI智能体时，为节省token，向其展示`.md`原文而非HTML。简单查了一下，发现已经有很多网页在实际应用这一做法；但它属于需要在服务器端而非静态网页解决的问题，因而未能实现。

## **结语**

做到一定程度时，我觉得它只是表面上像模像样，很怀疑AI Slop究竟在哪里、有多少。因此我觉得有必要逐一审查代码；实际开始读代码后，我发现了以我的标准来看的松散职责分离、强耦合、A->B->A这样来回打补丁的代码等违反约定或不健全之处。在此，我感受到了一种两难：该把工作委派给AI，还是该独自解决。

当然我一个人也能做，但项目规模不小，得低效地耗费时间。这让我回到了初心的原点。在我看来，稍微抽象地看，这个问题的根源在于：被AI增强的个人若要迈向更广阔的领域，反而会变得难以在没有AI的情况下持续下去。人不能放下监督的角色，所以该如何调整责任的比例，是个值得思考的问题。我预计，不断变动的AI性能今后也会继续压缩由人承担的部分。
