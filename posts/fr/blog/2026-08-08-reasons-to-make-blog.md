---
title: "Pourquoi j'en suis venu à concevoir un nouveau thème de blog"
personas: [blog, dev]

categories: [블로그]
tags: [블로그]
start_with_ads: true

toc: true

date: 2026-08-08 21:09:00 +0900
last_modified_at: 2026-08-08 21:09:00 +0900

mermaid: true

lang: fr-FR
---

## **J'ai créé un blog**

C'est l'un de ces projets que je repoussais sans cesse. En 2024, avec l'amélioration du SEO pour objectif, j'ai commencé à décortiquer le thème ; j'ai ajouté des tags et des fonctionnalités, je les ai utilisées quelques mois, puis j'en ai retiré certaines selon leur utilité, et ma compréhension des blogs SSG s'est ainsi accumulée. Au bout de quatre ans de gestion, l'impression s'est simplifiée : ce n'est après tout qu'un framework web statique, en résumé un générateur de pages web fait de boucles for sophistiquées. La première impression, celle d'une révérence devant un bâtiment majestueux vu pour la première fois, s'est effondrée, et je me suis dit que, à ce niveau, je voulais essayer de le concevoir moi-même.

## **Les autres raisons de le créer**

### **L'ambiguïté de la gestion des domaines**

```mermaid
mindmap
Sujets du blog
    Gestion du blog
        Journal de maintenance
        Auto-méta-analyse
    Programmation
        Ce que j'ai fait
        Ce que j'ai appris
        Ce qui a créé du sens
    Dessin
        Ce que j'ai réellement dessiné
        Réflexions associées
    Photographie
        Ce que j'ai réellement photographié
        Réflexions associées
    Essais
        Avis sur des choses achetées
        Humanités et philosophie
        Et cetera
```

Mes tentatives pour ranger ne serait-ce que ces domaines en catégories échouaient de plus en plus. Par exemple, un article sur la maintenance du blog devait, de par sa nature, mentionner beaucoup d'aspects techniques ; mais il était trop volumineux pour être placé sous la catégorie développement, et pour le maintenir comme catégorie indépendante, la délimitation de son caractère ne tombait pas juste. Autre exemple : avec l'apparition de l'intelligence artificielle, j'ai commencé à réorienter mes articles techniques non plus vers des tutoriels mais vers des réflexions sur des questions techniques, et je ne savais plus très bien s'ils ne se rapprochaient pas désormais de l'essai plutôt que du développement.

**Solution**

Cette difficulté est inévitable. Les catégories sont une construction artificielle de notre intuition et se heurtent vite à leurs limites. La solution la plus radicale est soit de renoncer à classer, soit de proposer un autre critère de classement ; mon choix s'est porté sur la seconde. Si le critère est la personne, il est naturel qu'une catégorie contienne des textes variés ; suivant cette idée, j'ai intégré le statut de la fonction catégorie dans celui des personas.

### **Le sentiment de propriété**

Comme je l'ai dit [dans mon premier article](https://hyngng.github.io/blog/first-post/), si j'ai choisi l'association de GitHub Pages et d'un thème de blog SSG plutôt que les grandes plateformes comme Tistory ou Velog, c'était pour l'indépendance structurelle. Pour Tistory, par exemple : la controverse de janvier 2023 sur la révision des conditions d'utilisation permettant l'insertion arbitraire de publicités Kakao, celle de janvier 2026 sur l'arrêt de l'envoi de vidéos et la suppression forcée des vidéos existantes ; pour Naver Blog, la controverse de décembre 2020 sur la fin du service Music Sam, et celle de janvier 2021 sur la fin du support des adresses courtes.

C'est pour éviter l'arbitraire de ces plateformes que j'ai choisi l'association GitHub Pages et blog SSG, et son utilité était certaine, mais elle n'était pas parfaite. Ce genre de blog SSG, contrairement aux thèmes gérés sur des plateformes comme Naver, Tistory ou Medium, se développe de lui-même : des bugs sont signalés et corrigés, de nouvelles idées sont proposées et quelqu'un les implémente. Mais ce point même — pouvoir déléguer gratuitement la maintenance — était ce qui me faisait craindre d'être entraîné dans la branche principale.

Par exemple, après une mise à jour de version, une animation que j'aimais s'est cassée, et l'interface sur tablette s'est cassée. Et pas seulement des bugs : récemment, avec la version `v7.6.0`, le bouton de bascule clair/sombre, qui fonctionnait comme un interrupteur, est devenu un menu déroulant — les décisions des autres écrasaient aussi mes préférences. Le point commun : des changements auxquels je n'ai jamais participé.

Surtout, tant que la branche principale est activement maintenue, modifier le thème à ma guise augmente d'autant le coût de synchronisation avec l'original. C'est là que j'ai ressenti un malaise. Ce qui n'est que partiellement contrôlable n'est pas une possession, c'est une location. Certes, si l'on pousse cette logique, il faudrait acheter son domaine, implémenter soi-même le moteur de rendu et le parseur, construire et héberger son propre serveur, et peut-être même produire soi-même l'électricité pour le faire tourner. L'essentiel est donc d'accepter la location dans une mesure raisonnable, et de sortir de la dépendance seulement pour le fonctionnement du thème et l'expérience de navigation générale du lecteur.

**Solution**

C'est en soi la raison pour laquelle j'ai créé un nouveau blog. Mais je l'ai fait dès le départ en empruntant l'héritage du thème Chirpy que j'utilisais — ses qualités, sa philosophie de conception, son processus de gestion commode — pour retrouver une expérience d'usage similaire. Cela inclut le rendu KaTeX et Mermaid, ainsi que le support PWA.

### **Jekyll, désormais vieillissant**

En 2022, quand j'ai ouvert le blog, Jekyll était encore un choix classique ; aujourd'hui, c'est une option qui manque de fonctionnalités face aux frameworks concurrents et qui fait son âge. Les trois problèmes principaux : un support multilingue insuffisant, une vitesse de build lente, et une direction future qui paraît floue.

- Écrire en vérifiant le résultat du build, avec Jekyll, est pénible. La moindre correction d'un caractère relance un build, et ce build prenait environ 40 secondes pour une cinquantaine d'articles. Autrement dit, il fallait attendre 40 secondes pour voir à quoi ressemblait le texte. Jekyll propose un build incrémental avec l'option `--incremental`, mais elle n'était pas parfaite. C'est parce que Jekyll est bâti sur une structure mono-thread en Ruby, et l'amélioration est difficile par principe.
- Sur le multilinguisme, les articles n'étant proposés qu'en coréen, je regrettais qu'ils ne touchent qu'un public national, au regard de l'effort investi dans leur gestion. Or le framework Jekyll a été conçu sans vraiment prendre en compte le support multilingue : ni le routage d'URL par langue, ni la mise en correspondance des pages entre langues, ni le traitement SEO n'étaient pris en charge. Un plugin personnalisé, `Jekyll-Polyglot`, permettait une implémentation partielle, mais après avoir refactorisé moi-même une grande quantité de code, j'avais dû revenir en arrière à cause du coût de maintenance. Il fallait un nouveau framework intégrant le multilingue dès la conception.
- La dernière version de Jekyll, au moment où j'écris, est `v4.4.1`, sortie le 29 janvier 2025. Cela fait déjà un an et demi sans nouvelle de mise à jour, et cette dernière version elle-même est une petite mise à jour centrée sur la maintenance. C'est inévitable : l'environnement change, et l'ancien finit par perdre son avantage de valeur face au neuf. Ce fut une raison de plus de reconsidérer l'usage de Jekyll.

**Solution**

Les trois se règlent en changeant de framework. J'ai hésité entre deux options, Hugo et Astro, et j'ai choisi Astro, en tenant compte du concret mais en préférant ce qui semblait le plus prometteur. Si l'on ne considère que la vitesse de build et le support multilingue, Hugo a des avantages, mais le fait qu'il soit sorti il y a déjà treize ans m'a retenu, et Astro n'était pas non plus un choix médiocre sur ces deux points. Aujourd'hui, en écrivant ces lignes, une modification partielle se reflète en moins d'une seconde.

### **La maturité des agents IA**

Ces trois points sont ce qui m'a amené à envisager le développement du blog. Je percevais depuis longtemps ce degré d'inconfort ; simplement, le coût de développement était trop élevé pour passer à l'acte. Puis, au fil de 2023, 2024 et 2025, à mesure que l'IA s'intégrait à l'environnement de développement et mûrissait comme agent, j'en suis venu à penser qu'avec un peu d'effort, on pourrait désormais suffisamment contrôler le code en langage naturel.

Dans la collaboration avec l'intelligence artificielle, ce qui ne doit pas être entamé, c'est la capacité de supervision : la capacité à juger si le code et l'architecture produits correspondent à mon intention. Et pour cela, paradoxalement, il ne faut pas abandonner le thème au gré de ce que le langage naturel compose, mais partir de la connaissance du domaine et de mon entêtement, et lire le code ligne par ligne. Et si c'était possible, je me suis dit qu'une délégation réaliste du travail devenait envisageable même avec une IA bon marché. C'est pourquoi, depuis le début de cette année, j'ai commencé à rédiger par intermittence des documents de spécifications, de notes techniques et de mises en garde à l'usage de l'IA, en les reliant par des hyperliens.

## **Cet article est le premier du nouveau thème**

Le thème est achevé, et cet article est le premier écrit juste après. Comme j'avais souligné plus haut l'importance d'accumuler d'abord la connaissance du domaine avant d'utiliser l'IA, j'ai suivi ce point de vue au début du développement en retardant les décisions et en consacrant le plus de temps possible à la réflexion. Puis, rattrapé par le temps, j'ai délégué à l'IA une bonne partie même de la supervision, et mon rôle s'est réduit à examiner les prompts. En apparence, toutes les fonctionnalités semblent bien fonctionner, mais je me demande où et combien il y a d'AI Slop. Toutefois, comme j'ai demandé à l'agent IA de laisser, avec le travail, un journal des tâches et un texte sur l'intention des modifications, quitte à y perdre des tokens, la documentation s'est bien accumulée ; je compte examiner pendant un temps la santé du code et l'architecture.
