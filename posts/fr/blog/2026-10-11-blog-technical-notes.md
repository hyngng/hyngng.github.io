---
title: "Expérience de développement du blog et points techniques"
personas: ["blog", "dev"]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-10-11 11:51:00 +0900
last_modified_at: 2026-10-11 18:56:00 +0900

math: true

lang: fr-FR
---

:::info
Cet article fait suite aux deux articles suivants !

- [Pourquoi j'en suis venu à concevoir un nouveau thème de blog](https://hyngng.github.io/blog/reasons-to-make-blog/)
- [Philosophie du design et principes directeurs du blog](https://hyngng.github.io/blog/blog-design-concept/)
:::

## **Introduction**

Cet article traite de questions techniques, mais je pense qu'en 2026, écrire pour démontrer son effort et ses compétences n'a plus le même sens qu'autrefois. J'ai commencé cet article le 19 août ; le 4 septembre, GPT-6 Astra est sorti et a suscité un grand retentissement, puis le 22 septembre, Claude Opus 5.5 a été dévoilé, et nous passons encore à un autre chapitre.

L'utilité de lire le code soi-même baisse sensiblement, et je doute qu'un projet conçu par une personne avec sa subjectivité ait encore un sens. À l'heure où le regard de beaucoup se tourne vers l'AGI, écrire un article technique me laisse sceptique ; j'ai donc conservé le brouillon tel quel, tout en organisant le texte autour de mes pensées et de mes expériences.

## **L'implémentation de l'effet de cadre**

**Contexte**

Je devais réaliser l'effet de cadre, proche du cœur du design de ce thème. Il fallait loger dans un espace étroit des fonctions comme le changement de thème, le RSS et le réglage de langue, tout en terminant naturellement les angles intérieurs du cadre qui entoure l'écran par un arrondi inversé, qui s'enfonce vers l'extérieur, contrairement à un arrondi ordinaire.

**Implémentation**

Le cadre est implémenté comme un composant distinct nommé `Frame.astro`, appelé dans toutes les mises en page. J'ai d'abord créé quatre cadres, puis j'ai rempli chacun de leurs angles intérieurs par un arrondi inversé sous forme de pseudo-élément utilisant `radial-gradient`. Voici à peu près l'idée.

```css
/* Arrondi inversé à gauche */
.left-action::after {
  background: radial-gradient(circle at 100% 100%,
    transparent var(--frame-radius),
    var(--color-frame) var(--frame-radius));
}
```

J'ai peu d'expérience du CSS, et je ne suis toujours pas à l'aise avec, mais l'aide des LLM m'a permis de trouver convenablement comment implémenter le concept. Toutefois, l'usage de `background` ici, indépendamment de l'assistance de l'IA, est de mon fait délibéré, et je veux en laisser la raison.

![samsung-browser-tablet](/2026-10-11-blog-technical-notes/samsung-browser-tablet.webp)
*Samsung Internet affichait l'écran ci-dessus en mode sombre*

Samsung Internet sur mobile forçait la réécriture du CSS des sites en mode sombre. Il en résultait que le cadre, élément central du design de ce thème, apparaissait en gris. Après expérimentation, le problème ne pouvait pas être évité même avec la balise meta `color-scheme` ; ni Samsung ni Chromium, le navigateur sur lequel il repose, ne fournissait de documentation à ce sujet, et la seule chose que j'aie trouvée était, sur [le blog officiel des développeurs de Samsung](https://developer.samsung.com/samsunginternet/blog/en-us/2020/12/15/dark-mode-in-samsung-internet), la mention qu'« il peut appliquer sa propre conversion aux couleurs de la page et basculer vers un thème sombre sans l'accord du développeur web ».

Heureusement, dans mon cas, les boutons à l'intérieur du cadre s'affichaient normalement ; partant de cet indice, j'ai cherché ce qui contournait le problème, et la réponse était d'utiliser la propriété `background-color`. J'ai refactorisé le cadre en un élément de boîte distinct doté de cette propriété, et il s'affiche bien aujourd'hui.

**Points notables**

Après cette correction, un espace de 1px apparaissait à certains niveaux de zoom à cause d'une erreur d'arrondi sous-pixel ; j'ai donc ajusté pour que le cadre et les boutons qu'il contient se chevauchent de 1px.

## **Le travail d'optimisation multilingue**

### **Réglage de langue et locales**

**Contexte**

C'est quelque chose que j'ai découvert en construisant la partie multilingue. Il existe trois formes d'expression des locales.

|Forme|Exemple|Description|Documentation consultée|
|---|---|---|---|
|`language`|`en`|Utilisée dans le routage d'URL. Une URL simple et claire suffit.|[Unifying content under multilingual templates](https://developers.google.com/search/blog/2010/09/unifying-content-under-multilingual)|
|`ogLocale`|`en_US`|`og:locale` impose le format `xx_XX`.|[The Open Graph protocol](https://ogp.me/)|
|`bcp47`|`en-US`|Métadonnées/manifeste comme `hreflang`|-|

Deux décisions s'imposaient. Premièrement, si possible, créer et utiliser une alternative à la déclaration des langues prises en charge. Deuxièmement, créer un endroit qui traite de façon corrélée les trois formats `xx`, `xx_XX` et `xx-XX`.

**Implémentation**

Plutôt que de déclarer les locales sous forme de tableau dans un fichier `config` séparé, j'ai fait en sorte que les langues prises en charge par la page puissent être déterminées de façon souple, et que l'auteur définisse une fois la langue au format bcp47 dans le front matter de l'article. Les informations de locale saisies passent, comme ci-dessous, par `Intl.Locale` pour être converties aux formats `xx` et `xx_XX`, puis sont assignées un peu partout.

```ts
export function deriveLocaleMeta(code: string): LocaleMeta {
  const m = new Intl.Locale(code).maximize();
  const region = m.region ?? '';
  const bcp47 = m.language + (region ? `-${region}` : '');
  const ogLocale = `${m.language}_${region}`;
  return { code, bcp47, language: m.language, region, ogLocale };
}
```

### **Optimisation du sitemap**

**Implémentation**

Un seul sitemap est généré à la racine, et les pages par langue se lient entre elles en `alternate` et à la racine en `x-default`. Au moment où j'écris, mon blog prend en charge six langues en plus du coréen, ma langue maternelle ; sur un serveur local, cela s'affiche par exemple comme suit.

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

**Points notables**

La longueur du sitemap, même estimée par heuristique par rapport au cas d'une seule langue, explose selon le carré du nombre de langues prises en charge. En vérifiant réellement, on a l'impression qu'il est excessivement long comparé à l'ancien sitemap ; je le maintiens néanmoins pour respecter les recommandations de Google.

En consultant le document de Google Search Central [Indiquer à Google les versions localisées de vos pages – recommandations sur toutes les méthodes de déclaration des versions linguistiques](https://developers.google.com/search/docs/specialty/international/localized-versions#all-method-guidelines), on y trouve deux points.

- Chaque version linguistique doit se lister elle-même ainsi que toutes les autres versions linguistiques.<sup>Each language version must list itself as well as all other language versions.</sup>
- Si deux pages ne se pointent pas mutuellement, les balises sont ignorées. Cela vise à empêcher qu'un utilisateur d'un autre site crée arbitrairement une balise en se désignant comme version alternative de l'une de vos pages.<sup>If two pages don't both point to each other, the tags will be ignored. This is so that someone on another site can't arbitrarily create a tag naming itself as an alternative version of one of your pages.</sup>

C'était un peu déroutant, mais j'ai donc décidé de garder ce sitemap obèse. J'avais déjà entendu qu'un sitemap est un document destiné aux machines, et j'ai pu l'admettre en constatant que les services de conseil web ne soulevaient pas cette inefficacité comme un problème.

### **Génération de RSS selon les conditions**

**Contexte**

RSS 2.0 n'a pas de balise standard équivalente à `hreflang`, et séparer les flux par langue et par persona correspond bien à l'identité du thème ; c'est pourquoi ce thème génère plusieurs RSS. Il fallait en outre appliquer aux RSS, de façon cohérente, le principe de routage selon lequel la langue par défaut n'indique pas d'information de langue dans l'URL.

**Implémentation**

Selon la combinaison de la langue et du persona, quatre cas se présentent.

|Cas|Forme|
|---|---|
|Pour les articles en langue par défaut|`/rss.xml`|
|En langue par défaut, pour les articles d'un auteur donné|`/{author}/rss.xml`|
|Pour les articles dans une langue étrangère|`/{lang}/rss.xml`|
|Dans une langue étrangère, pour les articles d'un auteur donné|`/{lang}/{author}/rss.xml`|

Pour le flux par langue `/[lang]/rss.xml`, `[lang]` étant un paramètre de route dynamique, il faut indiquer à l'avance avec `getStaticPaths` quelles valeurs de `lang` existent au moment du build statique. La langue par défaut étant prise en charge séparément par `/rss.xml`, j'ai exclu `defaultLocale` des locales prises en charge, et construit une structure qui, pour chaque locale restante, ne passe que `lang`, sans le slash, à partir du chemin `/lang` renvoyé par `localePath`.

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

Parmi les flux par auteur, celui des langues étrangères `/{lang}/{author}/rss.xml` nécessite toutes les combinaisons entre auteurs et langues non par défaut. J'ai donc parcouru la liste des auteurs `ALL_AUTHORS`, créé pour chaque auteur un chemin en l'associant à toutes les langues non par défaut, et réuni le tout en un seul tableau plat avec `flatMap`. Le flux par auteur en langue par défaut n'est pas inclus dans cette liste.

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

**Points notables**

Lorsque le chinois prend en charge à la fois `zh-CN` et `zh-TW`, les deux devenaient `/zh/` et entraient en collision ; j'ai donc complété la structure ainsi : si la sous-étiquette de langue est unique, un code court comme `/zh/` ; si deux locales ou plus partagent la même langue, promotion au format bcp47 comme `/zh-cn/`, `/zh-tw/` ; et s'il reste une collision, arrêt du build par un `throw`.

## **Support expérimental de llms.txt**

**Contexte**

L'idée de prendre en charge un `llms.txt` séparé comme moyen de consommer moins de tokens pour collecter le contexte d'un site n'est qu'une proposition, et même aujourd'hui, il est difficile de vérifier qu'un service LLM existant commence par explorer `llms.txt` pour un lien de site donné. Pourtant, depuis la fin 2025 et le début 2026, divers services SEO tiers ont commencé à affirmer qu'il fallait prendre en charge `llms.txt`, et récemment un élément `llms.txt` a été ajouté à la page de la Google Search Console.

**Implémentation**

Vu le faible coût d'implémentation, ce thème a décidé de prendre en charge `llms.txt`. `llms.txt` est généré dynamiquement dans le but de présenter tous les articles en un seul endroit, et je l'ai conçu pour jouer à peu près le rôle d'un RSS pour l'IA. Les informations principales du thème, les informations de persona, les titres des articles, une partie du corps du texte et les URL y sont fournis dynamiquement, entourés de syntaxe Markdown ; pour mon blog, par exemple, voici ce qui est fourni.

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
...(suite omise)
```

**Points notables**

- `llms.txt` n'est généré qu'une fois, pour une langue déterminée. Il est possible de modifier la langue de `llms.txt` dans `site.config.ts`, mais la plupart des grands modèles de frontière mondiaux sont connus pour atteindre leur meilleure précision avec des prompts en anglais ; par conséquent, la valeur par défaut est `en-US`.
- L'adresse de `llms.txt` est indiquée dans la balise `<head>` de tous les chemins afin d'en informer les LLM. Toutefois, après quelques tests, il semble que la visibilité ne s'améliore pas beaucoup, quel que soit le modèle.

## **Gestion du rapport d'aspect des images**

**Contexte**

Les images du corps de ce thème affichent d'abord un shimmer au format 16:9 avant le chargement, puis, une fois l'image chargée, passent par une animation de transition douce avant de céder la place à l'image réelle. Le problème était que le rapport du shimmer est fixé à 16:9, et il fallait donc traiter naturellement la transition entre le shimmer et l'image réelle lorsque le rapport de celle-ci diffère de 16:9.

**Implémentation**

Au départ, j'avais fait en sorte qu'après le chargement complet de l'image, la classe `.loaded` soit ajoutée et le rapport ajusté au réel avec `aspect-ratio: auto` ; mais au moment où le chargement se terminait, la boîte 16:9 sautait d'un coup au rapport réel. J'ai donc cherché une nouvelle stratégie, et j'ai découvert que le navigateur renseigne immédiatement `naturalWidth` et `naturalHeight` dès que l'en-tête est analysé, même avant le téléchargement complet de l'image. En m'en servant, je capture avec `requestAnimationFrame` la première frame où ces valeurs sont renseignées, j'applique en style inline le rapport d'aspect réel au conteneur, et je fais en sorte que le passage de 16:9 au rapport réel s'effectue en douceur grâce à `transition: aspect-ratio 0.25s ease` en CSS.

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

**Points notables**

Espérant que le fait de renseigner `naturalWidth` et `naturalHeight` dès le premier paquet améliorerait un peu le délai jusqu'au chargement de l'image finale, je n'ai pas constaté de grand effet.

## **Idées non réalisées**

Il y avait l'idée de générer, lors du build, un document `.md` séparé ayant subi certains traitements comme la suppression des commentaires en plus du HTML existant, et, si le visiteur est un agent IA, de lui montrer la source `.md` plutôt que le HTML pour économiser des tokens. Une brève recherche montre que beaucoup de pages web l'appliquent déjà, mais c'est un problème à résoudre côté serveur et non sur une page statique, aussi n'a-t-il pas pu être réalisé.

## **Pour finir**

Quand il fut à peu près achevé, il n'avait que les apparences du plausible, et je me demandais où et combien il y avait d'AI Slop. J'ai donc senti la nécessité d'examiner le code un par un, et en commençant effectivement à le lire, j'ai pu découvrir, selon mes critères, des violations de convention et des fragilités : séparation des responsabilités relâchée, couplage fort, code de rafistolage en A→B→A. Et là, j'ai ressenti une sorte de dilemme : fallait-il déléguer le travail à l'IA ou le résoudre seul.

Bien sûr, je peux le faire seul, mais le projet n'est pas de petite taille et il faudrait y consacrer du temps de façon inefficace. Cela ramène l'intention initiale à son point de départ. À mon avis, vue de façon un peu plus abstraite, la racine du problème est que, si un individu augmenté par l'IA s'avance vers un domaine plus vaste, il devient paradoxalement difficile de continuer sans l'IA. On ne peut pas abandonner le rôle de superviseur humain, et je me demande dans quelle proportion ajuster la part de responsabilité. Je m'attends à ce que les performances fluctuantes de l'IA continuent à réduire la part qui incombe à l'humain.
