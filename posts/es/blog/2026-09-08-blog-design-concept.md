---
title: "Filosofía de diseño del blog y líneas maestras"
personas: [blog, dev]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-09-08 12:58:00 +0900
last_modified_at: 2026-09-08 12:58:00 +0900

lang: es-ES
---

:::info
Continúa el [artículo anterior, «Por qué me puse a planificar un nuevo tema para el blog»](https://hyngng.github.io/blog/reasons-to-make-blog/).
:::

El diseño fue la parte más divertida de crear el blog. Durante el proceso de diseño fui dejando mis pensamientos en forma de anotaciones o comentarios por distintos puntos del área de trabajo, y cuando el tema estuvo terminado los ordené centrándome en las líneas maestras y en los motivos de cada decisión.

## **Filosofía de diseño**

### **Éxitos a pequeña escala**

Uno de los errores fáciles de cometer en el diseño es la idea de que un diseño tiene que ser atractivo y novedoso. Es natural que nadie quiera copiar la obra de otro como una máquina, pero la novedad es en sí misma un arma de doble filo. No se puede ignorar la fuerza de lo familiar. Un diseño vanguardista es atractivo, pero su coste de aprendizaje se convierte en un problema. Y es que el diseño tiene también algo de esa naturaleza social del lenguaje. Salirse de la convención es una desviación; la desviación no es mala en sí misma, pero justificarla tiene su dificultad.

Y aun así, la convención es una idea ya hecha. Si uno va a depender solo de las ideas ajenas, más vale seguir usando el tema que venía utilizando bien y dedicar el tiempo libre a otra cosa, en lugar de rediseñar el blog. Crear el blog también persigue construir y usar un concepto que antes no existía.

Este tema tuvo en cuenta dos contextos en conflicto. Me propuse seguir las normas ampliamente conocidas en el marco general y añadir por encima un toque de creatividad estructural. Dejé de lado, solo con pensarlas, las puestas en escena llamativas y los efectos de énfasis, y seguí primero la gramática conocida, pero coloqué cambios propios para que el tema no se quedara en algo meramente timorato.

### **La web y el minimalismo**

En la era de la IA, la gente lee cada vez menos la web. Se ven cada vez más casos en los que se invoca la herramienta de resumen basada en IA integrada en el propio navegador, se copia la URL y se pide que resuma lo esencial, o se pregunta primero a la IA que está al lado qué opina antes de plantear una objeción al autor en los comentarios. Cuando la actitud del usuario y la intención de la web chocan, el usuario tiene herramientas para resolver el problema de otra manera y la web no tiene capacidad para impedirlo. En este contexto, los intentos de aumentar el tiempo de permanencia están viendo reducida su utilidad a la de un panfleto callejero.

Al mismo tiempo, en lo personal también tengo la impresión de que la web cansa. La web ha sido un espacio plagado de publicidad y contenidos virales desde antes de que se popularizaran los servicios basados en LLM, y aun sin verlo de forma tan extrema, un entorno que exige constantemente juicios del tipo «¿este texto merecerá la pena?», «¿qué debería leer?» hace difícil permanecer en él. Como medio de publicación no puedo acabar de raíz con este problema, pero sí debo pensar en lo que incomoda al usuario.

Esos dos contextos fueron la base para plantearme la condensación, la ocultación y la eliminación de información. Claro que el minimalismo, si se descuida, puede acabar siendo un lienzo en blanco, así que antes de excluir una función volví a reconsiderar el motivo para excluirla. Con el deseo de que nadie se sienta incómodo aquí, establecí la pauta de presentar la información sin llamar más la atención de lo necesario.

## **La filosofía, llevada a la práctica**

### **El marco de navegación**

![frame](/2026-09-08-blog-design-concept/frame-2.png)
*El marco de navegación*

El marco de este tema es el resultado de aplicar a la web trucos del terreno de la pintura y la fotografía. Ambas disciplinas emplean como estrategia para guiar la mirada hacia el motivo el contraste de color, el contraste de saturación, los efectos de marco, etc. Normalmente las estrategias de la pintura se consumen en la pintura y las de la fotografía en la fotografía, pero en realidad pueden intercambiarse entre sí, y en la medida en que pueden intercambiarse, también pueden aplicarse a la web: esa es mi idea. En el marco así creado integré como botones las funciones básicas que ofrecen hoy los temas de blog —el control del modo claro y oscuro, RSS, el cambio de idioma—, y completé las esquinas con redondeos para crear la zona de navegación.

Como se trata de un principio que reduce físicamente el área de visualización del contenido, era consciente de que podía dar sensación de ahogo; por eso, con el objetivo de que tuviera presencia sin llamar la atención, le di primero un grosor de `16px`. En móvil, aunque sea una lástima, el coste de invadir el área era demasiado alto, así que hice que funcionara como una barra de navegación convencional.

:::info
**Idea no realizada**

- La idea que compitió hasta el final con el efecto de marco fue una barra flotante con forma de píldora. Los criterios para sopesarlas fueron el coste de aprendizaje y el carácter distintivo; el efecto de marco tampoco tenía un coste de aprendizaje tan alto y, además, me parecía una opción capaz de mostrar un diseño característico, así que me quedé con él.
- La navegación iba a funcionar con una opacidad del 50 % en estado normal y del 0 % al pasar el ratón por encima, pero lo dejé en suspenso porque el beneficio real no estaba claro.
:::

### **Las tarjetas de artículo y de «Ver más»**

![load-more-light](/2026-09-08-blog-design-concept/load-more-light-3.png){: .light }
![load-more-dark](/2026-09-08-blog-design-concept/load-more-dark-3.png){: .dark }
*El botón «Ver más», la tarjeta en estado normal y la tarjeta al pasar el ratón*

El botón «Ver más» es una alternativa a la paginación. La paginación suele asignar una dirección a cada conjunto de contenidos, como en los impresos y los documentos, y da un número a cada dirección. La ventaja de este enfoque administrativo es que su funcionamiento es estable; la desventaja, que la experiencia de uso puede resultar rígida. El botón «Ver más» es un enfoque para mejorar esto último.

Se parece a la paginación en que divide los datos en bloques, pero tiene la ventaja de que reduce la carga cognitiva y hace continua la experiencia de navegación, como en algunas redes sociales al estilo de Pinterest. En particular, para que la continuidad de la experiencia no se desluciera, unifiqué su diseño con el de las tarjetas de artículo normales. Cuando el usuario pasa el cursor sobre el botón «Ver más», desde abajo sube una vista previa del texto, y al pulsarlo se abre la página.

:::info
**Idea no realizada**

- Para las tarjetas de artículo pensé en una animación de barras de censura como efecto al pasar el ratón. Consistía en superponer bloques con forma de líneas negras, como en un documento confidencial, y, al pasar el cursor, retirar los bloques hacia un lado para revelar el texto. Era una idea nacida del convencimiento de que la tarjeta debía despertar la curiosidad del usuario, pero resultaba algo radical y la abandoné.
- Para la vista previa del carácter del texto que se muestra en la tarjeta, quería extraer las palabras propias a partir de TF-IDF y mostrarlas. La idea era extraer las palabras significativas de cada artículo con TF-IDF y presentarlas como etiquetas, pero era difícil garantizar un funcionamiento estable y, aun si se extrajeran según lo previsto, me pareció que darían una impresión mecánica, así que la abandoné.
:::

### **Los metadatos del artículo**

![metadata-light](/2026-09-08-blog-design-concept/metadata-light.png){: .light }
![metadata-dark](/2026-09-08-blog-design-concept/metadata-dark.png){: .dark }
*Los metadatos, trasladados al pie del artículo*

Es un cambio que me gusta especialmente. Nació de la idea de que resulta extraño seguir mostrando los metadatos cuando el usuario ya ha elegido un artículo y ha entrado a leerlo. Los metadatos en sí deben indicarse por la fiabilidad del texto y por el SEO, pero no veo una razón de peso para que su lugar sea la parte superior del artículo.

Hay también algo de filosofía en ello: en el momento en que se define el carácter de un texto —un artículo que se lee en 5 minutos, otro que se lee en 30, otro que pertenece a la categoría de informática, de ensayo o de dibujo—, la esencia se aleja. Al encontrarse antes con el molde que con el cuerpo del texto, un texto breve se lee como un texto ligero y uno de cierta categoría como un texto propio de esa categoría, lo que previene de antemano que se enjuicie el texto antes de leerlo, incluso por parte de quien lo escribió.

El resultado de reflejar ambas perspectivas es la sección de metadatos trasladada al punto donde termina el artículo. El lector lee el artículo con esa información velada por un telón y, cuando el texto concluye, consulta los datos adicionales. Es una especie de títulos de crédito finales y, a la vez, de página de créditos.

### **El color de acento**

![accents-light](/2026-09-08-blog-design-concept/accents-light-2.png){: .light }
![accents-dark](/2026-09-08-blog-design-concept/accents-dark-2.png){: .dark }
*El acento es el naranja*

Este tema parte de crear una atmósfera serena con colores neutros, pero dispone de un único color cromático con el fin de servir de señal que atraiga la mirada y de destacar los elementos web con los que se ha interactuado. Se aplica a la cabecera activa del índice, a algunos botones, a los hipervínculos, etc. También cumple la función de evitar que la atmósfera del tema resulte demasiado aburrida.

## **El archivo**

### **Otro tema que dejé a medio hacer**

![old-theme-prototype](/2026-09-08-blog-design-concept/old-theme-2.png)
*Diseño del prototipo de la página de inicio, hecho a toda prisa dos semanas antes del examen parcial*

![archive-1](/2026-09-08-blog-design-concept/archive-1.webp)
*Funcionamiento de la página principal. Solo se aplicó de forma sencilla el principio de separación de dominios*

![archive-2](/2026-09-08-blog-design-concept/archive-2.webp)
*Funcionamiento de la página de autor. Se caracteriza por el banner y el filtrado por etiquetas*

### **Ideas no realizadas**

![other-functions-light](/2026-09-08-blog-design-concept/other-functions-light.png){: .light }
![other-functions-dark](/2026-09-08-blog-design-concept/other-functions-dark.png){: .dark }
*Un control deslizante de temperatura de color que ajusta el tono del fondo y un botón personalizado para cambiar la fuente*

![post-card-experiments](/2026-09-08-blog-design-concept/post-card-experiments-1.png)
*Hasta llegar a una tarjeta de artículo que me convenciera*

- La experiencia con la corrección de cámara iba a incorporarse de forma más activa. Había ideas como aplicar técnicas de etalonaje —teal and orange, monocromo, triádico o tetrádico—, mostrar las imágenes de vista previa de las tarjetas de artículo según un perfil que incluyera información de curva tonal y ajuste de color, o aplicar a todos los elementos web una sombra cuya longitud e intensidad variaran con el tiempo. No las llevé a cabo porque me pareció que solo serían impactantes a primera vista y que cansarían pronto.
- También tenía previsto permitir consultar el historial de modificaciones de los artículos usando el registro de control de versiones de `.git` y `diff`.

## **Para terminar**

Hoy existen diversas herramientas de diseño como Google Stitch, Figma Make, Framer o Webflow AI. Pero la inteligencia artificial es, al fin y al cabo, una herramienta que apunta a la mediana estadística de los muchos ejemplos con los que ha aprendido, su resultado es promedio, y un resultado promedio ya no tiene sentido. Se puede intentar construir un prompt más refinado, pero, paradójicamente, el cuello de botella está en que el lenguaje no logra expresar del todo el conocimiento tácito.

Teniendo en cuenta esa característica, pensé que todavía es prematuro delegar incluso el diseño. Pensaba que, por ahora, la persona debe esforzarse por sí misma para situarse por delante de la media popular de la IA, y este tema se hizo aspirando a esa actitud. Según mis criterios, el resultado no está mal, y creo que esta dirección sigue siendo la correcta.
