---
title: "Experiencia de desarrollo del blog y cuestiones técnicas"
personas: ["blog", "dev"]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-10-11 11:51:00 +0900
last_modified_at: 2026-10-11 18:56:00 +0900

math: true

lang: es-ES
---

:::info
Este artículo continúa los dos textos siguientes:

- [Por qué me puse a planificar un nuevo tema para el blog](https://hyngng.github.io/blog/reasons-to-make-blog/)
- [Filosofía de diseño del blog y líneas maestras](https://hyngng.github.io/blog/blog-design-concept/)
:::

## **A modo de introducción**

Aunque este artículo trata cuestiones técnicas, creo que hoy, en 2026, escribir para demostrar el esfuerzo y la capacidad de uno ya no tiene la importancia que tenía antes. En particular, empecé a escribir este artículo el 19 de agosto; el 4 de septiembre se lanzó GPT-6 Astra y provocó un gran revuelo, y el 22 de septiembre se presentó Claude Opus 5.5, así que estamos pasando ya a otro capítulo.

La utilidad de leer el código uno mismo está cayendo de forma notable, y me asalta la duda de si un proyecto diseñado por una persona con su propio criterio tendrá sentido. Ahora que la mirada de mucha gente se desplaza hacia la AGI, escribir artículos técnicos me produce escepticismo; por eso he conservado el borrador tal como estaba y he ordenado sobre todo las reflexiones que tuve y las experiencias que viví.

## **La implementación del efecto de marco**

**Contexto**

Tenía que crear el efecto de marco, que está cerca del núcleo del diseño de este tema. Debía reunir en un espacio estrecho funciones como el cambio de tema, RSS o la configuración de idioma y, al mismo tiempo, rematar con naturalidad las esquinas interiores del marco que rodea los bordes de la pantalla con un redondeo inverso que se adentra hacia fuera, a diferencia del redondeo habitual.

**Implementación**

El marco se implementó como un componente aparte llamado `Frame.astro` y lo hice de modo que se invocara desde todos los layouts. Primero creé cuatro marcos y completé cada esquina interior rellenándola con un redondeo inverso a modo de pseudo-elemento mediante `radial-gradient`. La idea es más o menos la siguiente.

```css
/* Redondeo inverso del lado izquierdo */
.left-action::after {
  background: radial-gradient(circle at 100% 100%,
    transparent var(--frame-radius),
    var(--color-frame) var(--frame-radius));
}
```

He tenido poco contacto con CSS y todavía no me manejo con soltura, pero con la ayuda de un LLM pude encontrar la manera adecuada de llevar el concepto a la práctica. Sin embargo, el uso de `background` aquí, al margen de la ayuda de la IA, lo escribí yo a propósito, y quiero dejar constancia del motivo.

![samsung-browser-tablet](/2026-10-11-blog-technical-notes/samsung-browser-tablet.webp)
*El navegador de Samsung mostraba esta pantalla en modo oscuro*

Había un problema con el navegador de Samsung en móvil, que reajustaba a la fuerza el CSS de la web en entorno de modo oscuro. Como resultado, sufrí el problema de que el marco, elemento central del diseño de este tema, aparecía en gris. Al experimentar comprobé que ni siquiera la etiqueta meta `color-scheme` permitía evitarlo; ni Samsung ni Chromium, el navegador en que se basa, ofrecían documentación al respecto, y lo único que encontré fue, en el [blog oficial de desarrolladores de Samsung](https://developer.samsung.com/samsunginternet/blog/en-us/2020/12/15/dark-mode-in-samsung-internet), la afirmación de que «puede aplicar su propia transformación a los colores de la página y convertirla a un tema oscuro sin el consentimiento del desarrollador web».

Aun así, en mi caso, por suerte, los botones del interior del marco sí se mostraban correctamente; tomando eso como pista, comprobé qué permitía sortear el problema y la respuesta era usar la propiedad `background-color`. Refactoricé el marco como elementos de caja separados con esa propiedad y ahora se muestra correctamente.

**Observaciones**

Tras aplicar ese cambio, apareció un problema: en ciertos niveles de zoom, el error de redondeo de subpíxeles creaba una rendija de 1 px; lo ajusté para que el marco y los botones de su interior se solaparan 1 px.

## **El trabajo de optimización multilingüe**

### **Configuración de idioma y locale**

**Contexto**

Esto lo descubrí por primera vez al construir la parte del soporte multilingüe. Hay tres formas de representar el locale, como sigue.

|Representación|Ejemplo de forma|Descripción|Documentación consultada|
|---|---|---|---|
|`language`|`en`|Se usa en el enrutamiento de URL. Para la URL basta con algo simple y claro.|[Unifying content under multilingual templates](https://developers.google.com/search/blog/2010/09/unifying-content-under-multilingual)|
|`ogLocale`|`en_US`|`og:locale` impone el formato `xx_XX`.|[The Open Graph protocol](https://ogp.me/)|
|`bcp47`|`en-US`|Metadatos y manifiestos como `hreflang`|-|

Había dos cuestiones que requerían una decisión. Una: si era posible, crear y usar una alternativa al método de declarar los idiomas admitidos. Dos: crear un lugar que tratara de forma relacionada los tres formatos `xx`, `xx_XX` y `xx-XX`.

**Implementación**

En lugar de declarar las representaciones de locale como un array en un archivo `config` aparte, hice que los idiomas admitidos de la página se pudieran determinar de forma flexible, y que quien escribe definiera el idioma una sola vez en el frontmatter del artículo, en formato bcp47. La información de locale introducida pasa, como se muestra a continuación, por una conversión de formato a `xx` y `xx_XX` mediante `Intl.Locale`, y se asigna en distintos lugares.

```ts
export function deriveLocaleMeta(code: string): LocaleMeta {
  const m = new Intl.Locale(code).maximize();
  const region = m.region ?? '';
  const bcp47 = m.language + (region ? `-${region}` : '');
  const ogLocale = `${m.language}_${region}`;
  return { code, bcp47, language: m.language, region, ogLocale };
}
```

### **Optimización del sitemap**

**Implementación**

Solo se genera un sitemap en la página raíz, y las páginas de cada idioma se relacionan entre sí como `alternate` y con la raíz como `x-default`. En el momento de escribir esto, mi blog admite seis idiomas además del coreano, mi lengua materna, así que, por ejemplo, en el servidor local se muestra como sigue.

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

**Observaciones**

La longitud del sitemap, incluso con un cálculo heurístico, se dispara con el cuadrado del número de idiomas admitidos respecto a cuando se admite uno solo. Al comprobarlo de verdad, da la impresión de ser excesivamente largo en comparación con el sitemap anterior, pero lo mantengo para cumplir las directrices que indica Google. Si se consulta la guía de Google Search Central [«Informar a Google de las versiones localizadas de una página: directrices sobre todos los métodos para indicar versiones de idioma»](https://developers.google.com/search/docs/specialty/international/localized-versions#all-method-guidelines), se indican dos cuestiones.

- Cada versión de idioma debe enumerarse a sí misma y a todas las demás versiones de idioma.<sup>Each language version must list itself as well as all other language versions.</sup>
- Si dos páginas no se apuntan mutuamente, las etiquetas se ignoran. Esto evita que alguien en otro sitio cree una etiqueta arbitraria que se nombre a sí misma como versión alternativa de una de tus páginas.<sup>If two pages don't both point to each other, the tags will be ignored. This is so that someone on another site can't arbitrarily create a tag naming itself as an alternative version of one of your pages.</sup>

Aunque me desconcertó un poco, por eso decidí mantener el sitemap gordo. Ya había oído que el sitemap es un documento dirigido a las máquinas, pero al ver que los servicios de asesoramiento web no señalan esta ineficiencia como un problema, pude convencerme de ello.

### **Generación de RSS según las condiciones**

**Contexto**

RSS 2.0 no tiene una etiqueta estándar equivalente a `hreflang` y, además, separar los feeds por idioma y por persona encaja bien con la identidad del tema, así que en este tema se generan varios RSS. Además, había que aplicar de forma coherente también al RSS el principio de enrutamiento según el cual el idioma predeterminado no indica información de idioma en la URL.

**Implementación**

Según la combinación de idioma y persona se dan los cuatro casos siguientes.

|Caso|Forma|
|---|---|
|Para artículos en el idioma predeterminado|`/rss.xml`|
|En el idioma predeterminado, para artículos de un autor concreto|`/{author}/rss.xml`|
|Para artículos en un idioma extranjero|`/{lang}/rss.xml`|
|En un idioma extranjero, para artículos de un autor concreto|`/{lang}/{author}/rss.xml`|

Como `[lang]` es un parámetro de ruta dinámica en el feed por idioma `/[lang]/rss.xml`, hay que indicar de antemano con `getStaticPaths` qué valores de `lang` existen en el momento de la compilación estática. Como el idioma predeterminado tiene su propio `/rss.xml`, excluí `defaultLocale` de los locales admitidos y, para cada locale restante, construí una estructura que pasa solo `lang`, sin la barra, desde la ruta `/lang` que devuelve `localePath`.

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

El feed por autor en idioma extranjero, `/{lang}/{author}/rss.xml`, necesita todas las combinaciones de autor y de idioma no predeterminado. Así que recorro la lista de autores `ALL_AUTHORS`, emparejo cada autor con todos los idiomas no predeterminados para crear las rutas y, con `flatMap`, las fusiono en un único array plano. Aquí, el feed por autor en el idioma predeterminado no se incluye en esta lista.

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

**Observaciones**

Con el chino había un problema: al admitir a la vez `zh-CN` y `zh-TW`, ambos quedaban como `/zh/` y entraban en conflicto. Lo compensé con una estructura que usa el código corto, como `/zh/`, cuando el subtag de idioma es único, asciende al formato bcp47, como `/zh-cn/` y `/zh-tw/`, cuando hay más de un locale que comparte el mismo idioma y, si aun así queda un conflicto, detiene la compilación con `throw`.

## **Soporte experimental de llms.txt**

**Contexto**

La idea de ofrecer un `llms.txt` aparte como forma de consumir menos tokens al recopilar el contexto de un sitio web no pasa de ser una propuesta, y entre los servicios de LLM existentes todavía es difícil constatar, a día de hoy, alguno que, ante un enlace a un sitio web, empiece explorando el `llms.txt`. Sin embargo, hacia finales de 2025 y principios de 2026, diversos servicios SEO de terceros empezaron a señalar que había que admitir `llms.txt`, y hace poco se ha añadido un apartado de `llms.txt` en la página de Google Search Console.

**Implementación**

Además de que el coste de implementación era bajo, decidí que este tema también admitiera `llms.txt`. `llms.txt` se genera de forma dinámica con el propósito de presentar todos los artículos en un solo lugar, y lo diseñé con la idea de que cumpliera una función parecida a la de un RSS para la IA. La información principal del tema, la información de las personas, los títulos de los artículos, una parte del cuerpo y las URL se ofrecen de forma dinámica, envueltas en sintaxis Markdown; en el caso de mi blog, por ejemplo, se ofrece así.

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
...(se omite el resto)
```

**Observaciones**

- `llms.txt` se genera una sola vez para un idioma determinado. El valor de configuración de idioma de `llms.txt` puede cambiarse en `site.config.ts`, pero se sabe que la mayoría de los LLM de frontera a nivel mundial alcanzan su mayor precisión con prompts en inglés, y reflejando eso se ofrece con el valor predeterminado `en-US`.
- La dirección de `llms.txt` se indica en la etiqueta `<head>` de todas las rutas con el fin de darla a conocer a los LLM. No obstante, tras probarlo varias veces, parece que la visibilidad no mejora mucho, sea cual sea el modelo.

## **El tratamiento de la relación de aspecto de las imágenes**

**Contexto**

Las imágenes del cuerpo de este tema muestran primero un Shimmer de 16:9 antes de cargarse y, una vez cargada la imagen, pasan por una suave animación de transición y dan paso a la imagen real. El problema era que la relación del Shimmer está fijada a 16:9, así que cuando la proporción real de la imagen era distinta había que gestionar con naturalidad la transición entre el Shimmer y la imagen real.

**Implementación**

Al principio lo hice añadiendo la clase `.loaded` tras cargar por completo la imagen y ajustando con `aspect-ratio: auto` a la proporción real, pero había un problema: en el instante en que terminaba la carga, la caja de 16:9 saltaba de golpe a la proporción real. Empecé a buscar una estrategia nueva y descubrí una particularidad del navegador: incluso antes de descargar la imagen entera, en cuanto se analiza la cabecera, rellena de inmediato `naturalWidth` y `naturalHeight`. Aprovechando eso, capturo con `requestAnimationFrame` el primer fotograma en que se rellenan los valores y establezco en línea la relación de aspecto real `aspect-ratio` en el contenedor, de modo que, mediante `transition: aspect-ratio 0.25s ease` de CSS, se pase con suavidad del 16:9 a la proporción real.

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

**Observaciones**

Esperaba que, al rellenarse `naturalWidth` y `naturalHeight` con el primer paquete, se redujera algo el tiempo hasta la carga de la imagen final, pero no hubo un efecto notable.

## **Una idea no realizada**

Hubo una idea: generar, durante el proceso de compilación de la página, un documento `.md` aparte que, además del HTML existente, pasara por algunos tratamientos como la eliminación de comentarios y, si quien accede es un agente de IA, mostrarle el `.md` original en lugar del HTML para ahorrar tokens. Al buscar un poco, resultó que muchas páginas web ya lo aplican, pero es un problema que hay que resolver en el servidor y no en una página web estática, así que no pude llevarlo a cabo.

## **Para terminar**

Cuando estuvo más o menos hecho, sentí que solo parecía plausible por fuera y que era dudoso dónde y cuánto AI Slop había. Por eso sentí la necesidad de revisar el código uno por uno y, al empezar a leerlo de verdad, pude encontrar, según mis criterios, violaciones de las convenciones o puntos poco sanos: una separación de responsabilidades laxa, un acoplamiento fuerte, código remendado que va de A a B y de B a A, etc. Y ahí sentí una especie de dilema: si debía delegar el trabajo en la IA o resolverlo yo solo.

Claro que puedo hacerlo solo, pero el proyecto no es pequeño y tendría que dedicarle tiempo de forma ineficiente. Eso me devuelve al punto de partida de mi intención original. En mi opinión, visto de forma un poco más abstracta, la raíz de este problema está en que, si una persona aumentada por la IA avanza hacia ámbitos más amplios, paradójicamente se vuelve difícil sostenerse sin la IA. Como la persona no puede renunciar a su papel de supervisión, me pregunto hasta qué punto hay que ajustar la proporción de responsabilidad. Imagino que el rendimiento cambiante de la IA seguirá reduciendo la parte de la que se encarga la persona.
