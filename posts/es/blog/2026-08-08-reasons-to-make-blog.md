---
title: "Por qué me puse a planificar un nuevo tema para el blog"
personas: [blog, dev]

categories: [블로그]
tags: [블로그]
start_with_ads: true

toc: true

date: 2026-08-08 21:09:00 +0900
last_modified_at: 2026-08-08 21:09:00 +0900

mermaid: true

lang: es-ES
---

## **He creado un blog**

Es uno de esos deseos que llevaba mucho tiempo posponiendo. En 2024 empecé a hurgar en el tema con el objetivo de mejorar el SEO; añadí etiquetas y funciones, las puse en práctica durante unos meses y después, según su utilidad, llegué a eliminar algunas, y así se fue acumulando mi comprensión de los blogs SSG. Tras cuatro años de gestión, mi impresión se simplificó hasta verlo, al fin y al cabo, como un framework web estático; en resumen, un generador de páginas web hecho de bucles for refinados. A medida que se desmoronaba esa primera impresión, reverente como la de quien contempla por vez primera un edificio majestuoso, me entraron ganas de comprobar si sería capaz de diseñarlo yo mismo.

## **Otras razones para crearlo**

### **La ambigüedad de gestionar los dominios**

```mermaid
mindmap
Tema del blog
    Gestión del blog
        Registro de mantenimiento
        Auto-metanálisis
    Programación
        Lo que he hecho
        Lo que he aprendido
        Lo que ha generado sentido
    Dibujo
        Lo que he dibujado de verdad
        Pensamientos relacionados
    Fotografía
        Lo que he fotografiado de verdad
        Pensamientos relacionados
    Ensayo
        Reseñas de cosas por las que he pagado
        Humanidades y filosofía
        Otros varios
```

Mis intentos de clasificar tantos campos en categorías iban fracasando cada vez más. Por ejemplo, los artículos sobre el mantenimiento del blog, por su propia naturaleza, necesitaban mencionar muchos detalles técnicos; pero eran demasiado grandes para colocarlos bajo la categoría de desarrollo, y mantenerlos como categoría independiente no encajaba del todo con su carácter. Otro ejemplo: con la irrupción de la inteligencia artificial, empecé a redefinir la orientación de mis artículos técnicos, dejando de lado los de tipo tutorial para centrarme en reflexiones sobre cuestiones técnicas; y ahora ya no sabía si estaban más cerca del desarrollo o del ensayo.

**Solución**

Estas preocupaciones son inevitables. Las categorías son algo artificial que ha creado nuestra intuición y no tardan en toparse con sus límites. La forma más radical de resolver esta situación es renunciar a clasificar o proponer otro criterio de clasificación; yo opté por lo segundo. Si el criterio es la persona, resulta natural que dentro de un ámbito haya artículos muy diversos; siguiendo esa idea, integré el papel de la función de categorías en las personas.

### **La sensación de propiedad**

[Como expliqué en el primer artículo](https://hyngng.github.io/blog/first-post/), la razón por la que elegí la combinación de GitHub Pages y un tema de blog SSG en lugar de grandes plataformas como Tistory o Velog fue la independencia estructural. Por ejemplo, en el caso de Tistory, la polémica de enero de 2023 por la modificación de las condiciones de uso, que permitía insertar anuncios de Kakao sin autorización, y la de enero de 2026 por el cese de la subida de vídeos y el borrado forzoso de los vídeos existentes; en el caso de Naver Blog, la polémica de diciembre de 2020 por el fin del servicio Music Sam y la de enero de 2021 por el fin del soporte de direcciones cortas.

Elegí la combinación de GitHub Pages y un blog SSG con el propósito de evitar la arbitrariedad de esas plataformas, y su utilidad era indudable, pero no era perfecta. Los blogs SSG de este tipo, a diferencia de los temas gestionados en plataformas como Naver, Tistory o Medium, se desarrollan por sí solos: se notifican y se resuelven errores, se proponen nuevas ideas y alguien las lleva a la práctica. Pero precisamente esa posibilidad de delegar el mantenimiento de forma gratuita era lo que me hacía preocuparme por verme implicado en la rama principal.

Por ejemplo, hubo ocasiones en que, tras una actualización de versión, se estropeó una animación que me gustaba, o en que la interfaz se rompió en el entorno de tableta. Y no solo se trataba de errores: hace poco, al llegar a la `v7.6.0`, el botón de cambio entre tema claro y oscuro, que funcionaba como un interruptor, pasó a ser un menú desplegable; hubo casos en que la decisión de otra persona sobrescribió mis preferencias. Lo que tenían en común era que eran cambios en los que yo no había participado.

En particular, mientras la rama principal se mantuviera activa, modificar el tema a mi antojo hacía que aumentara también el coste de sincronizarlo con el original. Ahí sentí una disonancia. Algo que solo se puede controlar en parte no es propiedad, sino alquiler. Claro que, llevado hasta el extremo, este razonamiento podría obligarme a comprar el dominio, implementar yo mismo el motor de renderizado y el analizador, montar y alojar mi propio servidor e incluso generar la electricidad para hacerlo funcionar. Por eso la clave está en aceptar el alquiler hasta cierto punto, y limitarse a salir de la dependencia en lo que respecta al funcionamiento del tema y a la experiencia general de navegación de quien lee.

**Solución**

Eso, por sí solo, fue motivo para crear un nuevo blog. Eso sí, lo construiría desde cero, pero tomando prestado el legado del tema Chirpy que había usado hasta entonces —sus ventajas, su filosofía de diseño, lo cómodo de su gestión— para ofrecer una experiencia de uso parecida. Eso incluye el renderizado de KaTeX y Mermaid, así como la compatibilidad con PWA.

### **Jekyll, ya anticuado**

Cuando abrí el blog en 2022, Jekyll era todavía una opción tradicional; hoy, en cambio, se ha convertido en una opción con menos funciones que los frameworks competidores y con aspecto de viejo. Los tres problemas principales son el escaso soporte multilingüe, la lentitud de la compilación y la dirección poco clara que parece tener por delante.

- Si escribes revisando el resultado de la compilación, Jekyll resulta desesperante. Bastaba con corregir una sola letra para que se lanzara una nueva compilación, y esa compilación tardaba unos 40 segundos para unos 50 artículos. Es decir, había que esperar 40 segundos para comprobar cómo se veía el artículo. Jekyll ofrece compilación incremental con la opción `--incremental`, pero no era perfecta. Y eso se debe a que Jekyll está construido sobre una estructura de un solo hilo basada en Ruby, algo que en principio es difícil de mejorar.
- En cuanto a los idiomas, me incomodaba que los artículos solo estuvieran disponibles en coreano y que, pese al esfuerzo invertido en gestionarlos, su alcance se limitara al país. Sin embargo, como el framework Jekyll se diseñó sin tener apenas en cuenta el soporte multilingüe, no ofrecía enrutamiento de URL por idioma, ni asignación de páginas entre idiomas, ni gestión del SEO. Con un plugin personalizado, `Jekyll-Polyglot`, era posible implementar una parte, pero después de refactorizar directamente una gran cantidad de código, tuve que revertirlo por el coste de mantenimiento. Necesitaba un framework nuevo que incorporara el soporte multilingüe desde la fase de diseño.
- La última versión de Jekyll, en el momento de escribir esto, es la `v4.4.1`, publicada el 29 de enero de 2025. Ya ha pasado un año y medio sin noticias de actualizaciones, y aun así los cambios de esa última versión son una actualización menor centrada en el mantenimiento. Es natural que el entorno cambie y que lo antiguo pierda su ventaja de valor frente a lo nuevo. Eso fue también un motivo para replantearme el uso de Jekyll.

**Solución**

Los tres problemas se resuelven cambiando de framework. Dudé entre dos opciones, Hugo y Astro, y me decidí por Astro, que me parecía más prometedor sin dejar de lado la practicidad. Si me fijara solo en la velocidad de compilación y el soporte multilingüe, Hugo tenía ventaja, pero me echó para atrás que ya hayan pasado trece años desde su aparición, y Astro tampoco era una opción pobre en velocidad de compilación ni en soporte multilingüe. De hecho, si lo compruebo ahora que escribo esto, los cambios parciales se reflejan en menos de un segundo.

### **La madurez de los agentes de IA**

Los tres puntos anteriores son el preludio que me llevó a plantearme desarrollar el blog. Siempre había sido consciente de esas incomodidades, pero el coste de desarrollo era alto y por eso no las había llevado a la práctica. Así, a lo largo de 2023, 2024 y 2025, a medida que la IA se fundía cada vez más con el entorno de desarrollo y maduraba como agente, llegué a pensar que, con un poco de esfuerzo adicional, sería suficiente con el lenguaje natural para controlar el código.

Lo que no debe deteriorarse al colaborar con la inteligencia artificial es la capacidad de supervisión, la capacidad de discernir si el código y la arquitectura escritos se ajustan a mi intención. Y para eso, paradójicamente, no hay que abandonarse a que el tema se construya al dictado del lenguaje natural, sino leer línea por línea el código, partiendo del conocimiento del dominio y de la propia obstinación. Y si era capaz de hacerlo, pensé que ya sería posible delegar trabajo de forma realista incluso con una IA barata. Por eso, desde principios de este año, empecé a redactar a ratos documentos de requisitos, cuestiones técnicas y advertencias para la IA, enlazándolos entre sí con hipervínculos.

## **Este artículo es el primero del nuevo tema**

El tema está terminado, y este es el primer artículo que escribo justo después de terminarlo. Como ya destaqué antes que conviene acumular conocimiento del dominio antes de recurrir a la IA, en la fase inicial del desarrollo seguí ese criterio: pospuse las decisiones e invertí en pensar todo el tiempo que pude. Pero cuando el tiempo empezó a apretar, delegué en la IA buena parte de la supervisión, y mi papel quedó reducido sobre todo a revisar los prompts. Por fuera parece que todas las funciones operan bien, pero dudo de dónde y cuánto AI Slop hay. Aun así, como indiqué a los agentes de IA que, además del trabajo, dejaran constancia de los registros de tareas y del texto con la intención de las modificaciones aunque ello supusiera un coste en tokens, la documentación se ha acumulado bien; por ahora tengo intención de revisar tanto la salud del código como la arquitectura.
