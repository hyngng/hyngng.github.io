---
title: "The Blog's Design Philosophy and Guiding Principles"
personas: [blog, dev]

categories: [블로그]
tags: [블로그, Astro]
start_with_ads: true

toc: true

date: 2026-09-08 12:58:00 +0900
last_modified_at: 2026-09-08 12:58:00 +0900

lang: en-US
---

:::info
This post continues from the previous one, [Why I Decided to Plan a New Blog Theme](https://hyngng.github.io/blog/reasons-to-make-blog/)!
:::

Design was the most enjoyable part of building the blog. During the design process I left my thoughts throughout the working files in the form of comments and annotations, and now that the theme is finished I've organized them mainly around the guiding principles of the design and the grounds for my decisions.

## **Design Philosophy**

### **Small-Scale Success**

One of the easy mistakes in design is the notion that design must be cool and new. Everyone naturally dislikes mechanically stamping out copies of someone else's work, but novelty is a double-edged sword in itself. The power of familiarity can't be ignored. Progressive design is cool, but the learning cost becomes a problem, since design too has a property like the social nature of language. Departing from convention is deviance, and deviance is not bad in itself, but it carries a degree of difficulty before it can be justified.

Yet at the same time, convention is an idea that has already been made. If I were going to rely only on other people's ideas, it would be better not to redesign the blog but to keep using the theme I'd been using well and spend the leftover time elsewhere. Building a blog is also about creating and using a concept that didn't exist before.

This theme took two conflicting contexts into account. The goal was to follow widely known norms in the large framework while adding a touch of structural creativity on top. I put flashy staging and emphasis effects aside at the level of intent and followed the widely known grammar first, while placing proactive changes so that the theme wouldn't stay merely timid.

### **The Web and Minimalism**

In the age of AI, people increasingly don't read the web. It's now noticeably common to invoke a browser's built-in AI summarization tool, or to copy the URL and ask for the key points to be summarized; before raising an objection to the author in the comments, people first ask the AI sitting beside them what it thinks. Where the user's attitude and the web's intentions collide, the user has tools to solve the problem differently, and the web has no ability to stop them. In this context, attempts to raise dwell time are dropping in usefulness to about that of a street flyer.

At the same time, personally, I have the impression that the web is tiring. The web has been a space swarming with ads and viral content since before LLM-based services became widespread, and even without viewing it that extremely, an environment that constantly demands judgments — "Is this a post worth reading?" "What should I read?" — makes staying difficult. As a medium for contributing writing, I can't fundamentally break through this problem, but the matter of making things tiresome for users is something I ought to think about.

These two contexts are the grounds that led me to think about compressing, concealing, and erasing information. Of course, minimalism can easily become just a blank sheet of drawing paper, so before excluding a feature I reconsidered once more the reason for excluding it. In the hope that no one would feel discomfort here, I set the principle of presenting information without appealing more than necessary.

## **The Philosophy Made Concrete**

### **The Navigation Frame**

![frame](/2026-09-08-blog-design-concept/frame-2.png)
*The navigation frame*

This theme's frame is the result of applying tricks from drawing and photography to the web. Both fields use strategies to draw the eye toward the subject — color contrast, saturation contrast, frame effects, and the like. Usually a drawing's strategies are consumed in drawings and a photograph's in photographs, but in fact the two can be swapped, and my view is that precisely because they can be swapped they can also be used on the web. Into the frame thus made, I integrated the basic functions today's blog themes offer — dark-and-light mode control, RSS, language switching — as buttons, and rounded the corners to complete the navigation area.

Since it works by physically reducing the content display area, I was aware it could feel cramped, so aiming for something present but not conspicuous, I first gave it a thickness of `16px`. On mobile, regrettably, the cost of encroaching on the area was too great, so I made it work as an ordinary navigation bar.

:::info
**Unrealized Ideas**

- The idea that competed with the frame effect to the very end was a pill-shaped floating bar. My criteria for weighing them were learning cost and distinctiveness, and since the frame effect also didn't carry much learning cost while still being an option that could show a signature design, I chose the former.
- I intended to make the navigation sit at 50% opacity normally and 0% on mouse hover, but I put it on hold because the practical benefit wasn't clear.
:::

### **Post Cards and Load More Cards**

![load-more-light](/2026-09-08-blog-design-concept/load-more-light-3.png){: .light }
![load-more-dark](/2026-09-08-blog-design-concept/load-more-dark-3.png){: .dark }
*The load more button, a card in its normal state, and a card on mouse hover*

The load more button is an alternative to pagination. Pagination, as is usual with printed matter and documents, turns bundles of content into addresses and assigns a number to each address. The advantage of this administrative approach is that it behaves reliably; the disadvantage is that the experience can feel stiff. The load more button is an approach aimed at improving the latter.

It is like pagination in that it divides data into chunks, but like some social media such as Pinterest, it has the advantage of low cognitive burden and a continuous browsing experience. For the continuity of experience in particular, I unified the design with ordinary post cards so that this property wouldn't fade. When the user hovers the mouse cursor over the load more button, a preview of posts rises from the bottom, and clicking opens the page.

:::info
**Unrealized Ideas**

- For the post card, I considered a redaction-bar animation as the hover effect. Like the blacked-out lines in a confidential document, a block would sit on top, then on cursor hover the block would slide aside and reveal the text. The idea came from the thought that a post card should pique the user's curiosity, but it was somewhat too radical, so I gave it up.
- For the preview of a post's character shown on the post card, I intended to extract distinctive words based on TF-IDF and display them. The aim was to extract meaningful words from each post via TF-IDF and present them like tags, but it was hard to guarantee stable behavior, and even if the extraction went as intended, I thought it would give a mechanical impression, so I gave it up.
:::

### **Post Metadata**

![metadata-light](/2026-09-08-blog-design-concept/metadata-light.png){: .light }
![metadata-dark](/2026-09-08-blog-design-concept/metadata-dark.png){: .dark }
*Metadata moved to the bottom of the post*

This is a change I personally like. It began from the thought that the user has already chosen a post and come in to read it, so showing them the metadata again there feels awkward. The metadata itself should be stated from the standpoint of the post's credibility and SEO, but I don't see much reason for its position to be at the top of the post.

It also reflects a bit of philosophy: the moment you define a post's character — this is a post that takes five minutes to read, this one takes thirty, this one belongs to the category of computer science or essays or drawing — its essence recedes. By meeting the frame before the body text, a short post gets read as a light post and a post in a given category as a post befitting that category, which forestalls the post being sized up in advance — by its author as much as anyone.

The result of reflecting both perspectives is the metadata field moved to the point where the post ends. The reader reads the post with such information hidden behind a curtain and checks the additional information once the post has concluded. It is a kind of end credits and also a kind of colophon.

### **Accent Color**

![accents-light](/2026-09-08-blog-design-concept/accents-light-2.png){: .light }
![accents-dark](/2026-09-08-blog-design-concept/accents-dark-2.png){: .dark }
*The accent is orange*

This theme is built on creating a calm atmosphere with achromatic colors, but it places exactly one chromatic color for the purpose of signaling to catch the user's eye and drawing attention to web elements that have been interacted with. It applies to the active heading in the table of contents, some buttons, hyperlinks, and so on. It also serves to keep the theme's atmosphere from feeling too dull.

## **Archive**

### **Another Theme Left Half-Built**

![old-theme-prototype](/2026-09-08-blog-design-concept/old-theme-2.png)
*A homepage prototype design I made quickly two weeks before midterms*

![archive-1](/2026-09-08-blog-design-concept/archive-1.webp)
*The main page in action. Only the principle of domain separation was implemented, in a simple form*

![archive-2](/2026-09-08-blog-design-concept/archive-2.webp)
*The author page in action. It featured a banner and tag-based filtering*

### **Unrealized Ideas**

![other-functions-light](/2026-09-08-blog-design-concept/other-functions-light.png){: .light }
![other-functions-dark](/2026-09-08-blog-design-concept/other-functions-dark.png){: .dark }
*A color-temperature slider that adjusts the background tone, and a custom button that changes the font*

![post-card-experiments](/2026-09-08-blog-design-concept/post-card-experiments-1.png)
*Until I arrived at a post card I liked*

- My experience with camera correction was meant to be reflected more actively. There were ideas such as applying color-grading techniques like teal-and-orange, monochrome, or triadic/tetradic; displaying preview images on post cards according to a profile that includes tone-curve and color-adjustment information; and applying, to every web element, shadows whose length and density vary with time. I didn't implement them because they seemed likely to be intense only on first impression and to grow tiresome quickly.
- I intended to make it possible to check a post's revision history using the `.git` version-control records and `diff`.

## **In Closing**

There are now various design tools — Google Stitch, Figma Make, Framer, Webflow AI, and others. But AI is, in the end, a tool that aims for the statistical median of the many examples it was trained on; its output is average, and average output no longer has meaning. One can try composing prompts more elaborately, but paradoxically the bottleneck is that language cannot fully express tacit knowledge.

Considering this characteristic, I felt it was still too early to delegate even design. I held the view that for now an individual must make the effort to stay ahead of AI's popular average, and this theme was made in pursuit of that attitude. By my standards the result isn't bad, and I think this direction is still right.
