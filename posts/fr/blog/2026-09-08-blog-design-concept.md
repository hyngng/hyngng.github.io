---
title: "Philosophie du design et principes directeurs du blog"
personas: [blog, dev]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-09-08 12:58:00 +0900
last_modified_at: 2026-09-08 12:58:00 +0900

lang: fr-FR
---

:::info
Cet article fait suite au précédent, [Pourquoi j'en suis venu à concevoir un nouveau thème de blog](https://hyngng.github.io/blog/reasons-to-make-blog/) !
:::

Le design est ce qui m'a le plus amusé dans la fabrication du blog. Pendant le processus, j'ai laissé des pensées sous forme de notes ou de commentaires un peu partout dans la zone de travail, et au moment où le thème a été achevé, je les ai organisées en privilégiant les principes de conception et les raisons des décisions.

## **Philosophie du design**

### **Le succès à petite échelle**

L'une des erreurs faciles en design est l'idée que le design doit être beau et nouveau. Personne n'échappe au désir de ne pas reproduire mécaniquement l'œuvre d'autrui, mais la nouveauté est en soi une arme à double tranchant. On ne peut ignorer la force de l'habitude. Un design progressiste est séduisant, mais son coût d'apprentissage pose problème, car le design possède une propriété semblable au caractère social du langage. Sortir de la convention est une déviance ; la déviance n'est pas mauvaise en soi, mais il est difficile de la justifier.

Et pourtant, la convention est une idée déjà faite. Si l'on devait dépendre uniquement des idées d'autrui, mieux vaudrait continuer à utiliser le thème qu'on employait bien et consacrer le temps restant à autre chose, plutôt que de redessiner le blog. Créer un blog, c'est aussi vouloir fabriquer et utiliser un concept qui n'existait pas auparavant.

Ce thème tient compte de deux contextes contradictoires. L'objectif était de suivre les normes largement connues dans les grandes lignes, en y ajoutant discrètement une créativité structurelle. J'ai mis de côté, sans les réaliser, les mises en scène spectaculaires et les effets d'accentuation, en suivant d'abord la grammaire établie, tout en plaçant des changements volontaires pour ne pas rester un thème timoré.

### **Le web et le minimalisme**

À l'ère de l'IA, les gens lisent de moins en moins le web. On voit nettement se multiplier les cas où l'on invoque l'outil de résumé intégré au navigateur, où l'on copie une URL pour demander l'essentiel en résumé, où, avant d'objecter en commentaire à l'auteur, on demande d'abord l'avis de l'IA posée à côté. Dans une situation où l'attitude de l'utilisateur et l'intention du web entrent en conflit, l'utilisateur dispose d'outils pour résoudre le problème autrement, et le web n'a pas les moyens de l'en empêcher. Dans ce contexte, les tentatives pour accroître le temps passé sur le site voient leur utilité tomber au niveau d'un tract de rue.

En même temps, le web me donne personnellement une impression de fatigue. Le web est un espace où publicités et contenus viraux pullulent depuis avant la popularisation des services fondés sur les LLM, et même sans voir les choses de façon aussi extrême, un environnement qui exige sans cesse des jugements — « est-ce un texte qui vaut la peine d'être lu ? », « que devrais-je lire ? » — rend le séjour difficile. En tant que média de publication, je ne peux pas résoudre ce problème à la racine, mais la question d'importuner l'utilisateur mérite réflexion.

Ces deux contextes sont ce qui m'a conduit à réfléchir à la réduction, à la dissimulation et à l'effacement de l'information. Bien sûr, le minimalisme risque de n'être qu'une toile blanche, aussi ai-je réexaminé une fois encore la raison d'exclure une fonctionnalité avant de l'exclure. Dans l'espoir qu'on ne se sente pas mal à l'aise ici, j'ai posé le principe de présenter l'information sans l'exhiber plus que nécessaire.

## **La mise en œuvre de la philosophie**

### **Le cadre de navigation**

![frame](/2026-09-08-blog-design-concept/frame-2.png)
*Le cadre de navigation*

Le cadre de ce thème résulte de l'application au web de procédés empruntés au dessin et à la photographie. Ces deux domaines utilisent le contraste de couleur, le contraste de saturation, l'effet de cadre, etc., comme stratégies pour diriger le regard vers le sujet. D'ordinaire, les stratégies du dessin se consomment dans le dessin et celles de la photographie dans la photographie, mais mon idée est qu'en réalité on peut les échanger — et, précisément parce qu'on peut les échanger, les appliquer aussi au web. Sur le cadre ainsi créé, j'ai intégré en boutons les fonctions de base qu'offre aujourd'hui un thème de blog : contrôle des modes sombre et clair, RSS, changement de langue ; puis j'ai arrondi les angles pour former la zone de navigation.

Comme ce principe réduit physiquement la zone d'affichage du contenu, je savais qu'il pouvait donner une impression d'étroitesse ; visant une présence sans ostentation, j'ai d'abord donné une épaisseur de `16px`. Sur mobile, c'est dommage, mais le coût d'empiètement sur la zone était trop élevé : j'ai fait en sorte qu'il fonctionne comme une barre de navigation ordinaire.

:::info
**Idées non réalisées**

- L'idée qui a rivalisé jusqu'au bout avec l'effet de cadre était une barre flottante en forme de pilule. Les critères de comparaison étaient le coût d'apprentissage et le caractère distinctif ; j'ai choisi la première, car l'effet de cadre n'a pas non plus un coût d'apprentissage très élevé et permet de montrer un design signature.
- Je voulais que la navigation fonctionne à 50 % d'opacité en temps normal et à 0 % au survol de la souris, mais le gain réel n'étant pas évident, je l'ai mise en suspens.
:::

### **Les cartes d'article et « Voir plus »**

![load-more-light](/2026-09-08-blog-design-concept/load-more-light-3.png){: .light }
![load-more-dark](/2026-09-08-blog-design-concept/load-more-dark-3.png){: .dark }
*Le bouton « Voir plus », la carte au repos, la carte au survol de la souris*

Le bouton « Voir plus » est une alternative à la pagination. La pagination adresse d'ordinaire des ensembles de contenus comme des imprimés ou des documents, et attribue un numéro à chaque adresse. L'avantage de cette approche administrative est la stabilité du fonctionnement ; l'inconvénient, une expérience utilisateur qui peut paraître rigide. Le bouton « Voir plus » est une approche pour améliorer ce dernier point.

Il est identique à la pagination en ce qu'il divise les données en unités de chunk, mais il présente l'avantage d'une charge cognitive faible et d'une expérience de navigation continue, comme certains réseaux sociaux tels que Pinterest. Pour la continuité de l'expérience en particulier, j'ai unifié le design avec celui des cartes d'article ordinaires afin que cette propriété ne se ternisse pas. Quand l'utilisateur survole le bouton « Voir plus », un aperçu de l'article remonte par le bas ; s'il clique, la page s'ouvre.

:::info
**Idées non réalisées**

- Pour les cartes d'article, j'ai envisagé comme effet de survol une animation de barres de rédaction. Comme dans un document confidentiel, un bloc noirci en forme de ligne est posé sur le texte, puis au survol du curseur le bloc se retire latéralement et révèle le texte. C'était une idée née de la conviction qu'une carte d'article doit piquer la curiosité, mais elle était un peu trop radicale, alors j'y ai renoncé.
- Pour l'aperçu du caractère de l'article présenté sur la carte, je voulais extraire et afficher des mots propres au texte à partir de TF-IDF. L'idée était d'extraire pour chaque article des mots significatifs par TF-IDF et de les présenter comme des tags ; mais il était difficile de garantir un fonctionnement stable, et même si l'extraction se passait comme prévu, cela donnerait une impression mécanique, alors j'y ai renoncé.
:::

### **Les métadonnées de l'article**

![metadata-light](/2026-09-08-blog-design-concept/metadata-light.png){: .light }
![metadata-dark](/2026-09-08-blog-design-concept/metadata-dark.png){: .dark }
*Les métadonnées déplacées sous l'article*

C'est un changement que j'aime particulièrement. Il est né de l'idée qu'il est étrange de montrer encore les métadonnées alors que l'utilisateur a déjà choisi un article et est venu le lire. Les métadonnées elles-mêmes doivent être indiquées du point de vue de la crédibilité de l'article et du SEO, mais rien ne justifie vraiment qu'elles soient placées en haut du texte.

J'y ai aussi intégré une part de philosophie : à l'instant où l'on définit un caractère — un texte qui se lit en 5 minutes, un texte qui se lit en 30 minutes, un texte appartenant à la catégorie informatique, essai ou dessin… —, l'essence s'éloigne. En rencontrant le cadre avant le corps du texte, un texte court se lit comme un texte léger, un texte d'une certaine catégorie comme un texte conforme à cette catégorie, ce qui évite d'avance de préjuger du texte, y compris pour son auteur.

Le résultat de ces deux points de vue, c'est la rubrique de métadonnées déplacée à l'endroit où le texte se termine. Le lecteur lit tandis que ces informations restent voilées derrière un rideau, et les consulte une fois l'article achevé. C'est une sorte de générique de fin, et aussi de page de colophon.

### **La couleur d'accent**

![accents-light](/2026-09-08-blog-design-concept/accents-light-2.png){: .light }
![accents-dark](/2026-09-08-blog-design-concept/accents-dark-2.png){: .dark }
*L'accent est orange*

Ce thème a pour base une gamme achromatique qui crée une atmosphère calme, mais il place exactement une couleur chromatique, à la fois comme signal pour attirer l'œil de l'utilisateur et pour signaler les éléments web avec lesquels on a interagi. Elle s'applique à l'en-tête actif de la table des matières, à certains boutons, aux hyperliens, etc. Elle sert aussi à éviter que l'ambiance du thème ne paraisse trop ennuyeuse.

## **Les archives**

### **Un autre thème resté inachevé**

![old-theme-prototype](/2026-09-08-blog-design-concept/old-theme-2.png)
*Deux semaines avant les examens de mi-semestre, un prototype de page d'accueil réalisé à la hâte*

![archive-1](/2026-09-08-blog-design-concept/archive-1.webp)
*Fonctionnement de la page principale. Seul le principe de séparation des domaines a été simplement implémenté*

![archive-2](/2026-09-08-blog-design-concept/archive-2.webp)
*Fonctionnement de la page d'auteur. Caractérisée par une bannière et un filtrage par tags*

### **Idées non réalisées**

![other-functions-light](/2026-09-08-blog-design-concept/other-functions-light.png){: .light }
![other-functions-dark](/2026-09-08-blog-design-concept/other-functions-dark.png){: .dark }
*Un curseur de température de couleur réglant le ton du fond, un bouton personnalisé changeant la police*

![post-card-experiments](/2026-09-08-blog-design-concept/post-card-experiments-1.png)
*Jusqu'à obtenir une carte d'article qui me plaise*

- Mon expérience de l'étalonnage photo devait être intégrée plus activement. Il y avait des idées comme appliquer des techniques de color grading — teal and orange, monochrome, triadique/tétradique —, afficher pour les images d'aperçu des cartes d'article des informations de courbe de tons et de réglage colorimétrique selon un profil embarqué, ou appliquer à tous les éléments web des ombres dont la longueur et l'intensité varient avec le temps. Mais cela n'aurait produit qu'une première impression forte, vite lassante, alors je ne l'ai pas réalisé.
- Je prévoyais de permettre la consultation de l'historique des modifications d'un article à partir de l'historique de version `.git` et de `diff`.

## **Pour finir**

Il existe aujourd'hui divers outils de design : Google Stitch, Figma Make, Framer, Webflow AI, etc. Mais l'intelligence artificielle est au fond un outil qui vise la médiane statistique des nombreux exemples qu'elle a appris, son résultat est moyen, et un résultat moyen n'a plus de sens aujourd'hui. On peut composer des prompts plus raffinés, mais paradoxalement, le fait que le langage ne puisse exprimer pleinement le savoir tacite constitue le goulot d'étranglement.

Compte tenu de cette caractéristique, déléguer jusqu'au design me semblait prématuré. J'estimais qu'un individu devait encore, par son propre effort, dépasser la moyenne populaire de l'IA, et ce thème a été fait dans cet esprit. Selon mes critères, le résultat n'est pas mauvais, et je pense que cette direction est encore la bonne.
