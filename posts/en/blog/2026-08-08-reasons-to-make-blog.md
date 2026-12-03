---
title: "Why I Decided to Plan a New Blog Theme"
personas: [blog, dev]

categories: [블로그]
tags: [블로그]
start_with_ads: true

toc: true

date: 2026-08-08 21:09:00 +0900
last_modified_at: 2026-08-08 21:09:00 +0900

mermaid: true

lang: en-US
---

## **I Built a Blog**

It's one of those long-cherished wishes I'd been putting off and putting off. In 2024, with SEO improvement as the goal, I started taking the theme apart, adding tags and features, running them for a few months, and then removing features again depending on how useful they turned out to be — and along the way my understanding of SSG blogs accumulated. After four years of managing it that way, my impression of it grew simpler: this was, in the end, a static web framework — or, put simply, a web page generator built out of elaborate for loops. As that first impression crumbled — the awe of seeing a grand building for the first time — I began to think that, at this point, I'd like to design one myself.

## **Other Reasons I Decided to Build One**

### **The Ambiguity of Managing Domains**

```mermaid
mindmap
Blog Topics
    Blog Management
        Maintenance Records
        Self Meta-Analysis
    Programming
        Things I Made
        Things I Learned
        Things That Created Meaning
    Drawing
        Things I Actually Drew
        Related Thoughts
    Photography
        Things I Actually Shot
        Related Thoughts
    Essays
        Reviews of Things I Paid For
        Humanities and Philosophy
        Etc.
```

My attempts to sort this many fields into categories were increasingly failing. A blog maintenance post, for instance, by its nature needed to mention a lot of technical detail, but it was too large to put under the development category, and keeping it as an independent category didn't quite land on a clean distinction of character. As another example, with the arrival of AI I began redefining the direction of my technical writing — away from tutorial-style posts and toward thoughts about technical matters — and I grew confused over whether it was now closer to an essay than to development.

**Solution**

This kind of worry is inevitable. Categories are artificial things made by our intuition, and they quickly run into their limits. The most fundamental way to resolve such a situation is either to give up on classification or to propose a different classification criterion, and my choice was the latter. Following the thought that if the criterion is the person, then it's natural for a category to contain a variety of writing, I folded the status of the category feature into personas.

### **A Sense of Ownership**

[As I said in my first post](https://hyngng.github.io/blog/first-post/), the reason I chose the combination of GitHub Pages and an SSG blog theme over major blog platforms like Tistory and Velog was structural independence. Tistory, for example, had the January 2023 controversy over a terms-of-service revision permitting Kakao to insert ads without consent, and the January 2026 controversy over halting video uploads and forcibly deleting existing videos; Naver Blog had the December 2020 controversy over shutting down the Music Saem service, and the January 2021 controversy over ending short-URL support.

I chose the combination of GitHub Pages and an SSG blog for the purpose of avoiding such platform unilateralism, and its usefulness was clear, but it wasn't perfect. SSG blogs of this kind, unlike themes managed on blog platforms such as Naver, Tistory, and Medium, develop on their own as bugs are reported and fixed, new ideas are proposed, and someone implements them. Yet that very ability to entrust maintenance for free was what made me worry about being drawn into the main branch.

For instance, after a version update, an animation effect I liked broke, and the UI in a tablet environment broke. And it wasn't only bugs: recently, with the move to `v7.6.0`, the light/dark theme toggle button, which had worked as a toggle, changed into a dropdown menu — cases where someone else's decision overwrote my preferences. The common thread is that these were changes I had never taken part in.

In particular, as long as the main branch is actively maintained, the more I modify the theme to my own liking, the more the cost of syncing with the original grows along with it. This is where I felt a sense of incongruity. Something only partially controllable is not ownership but tenancy. Of course, taken to its logical end, this line of thinking could mean I'd have to buy a domain, implement the rendering engine and parser myself, build and host my own server, and even generate the electricity to run the server myself. So the point is to accept tenancy up to a reasonable line, and only to step outside that dependence for the theme's behavior and the reader's overall experience of navigating it.

**Solution**

That in itself was a reason for building a new blog. I did intend to build it from scratch, but to borrow the legacy of the Chirpy theme I'd been using until then — its strengths, its design philosophy, the convenient management process — and create a similar experience. That includes KaTeX and Mermaid rendering and PWA support.

### **Jekyll, Now Outdated**

When I opened this blog in 2022, Jekyll was still a conventional choice, but it has now become an option that looks old and falls short of competing frameworks in features. The three biggest problems are its inadequate multilingual support, its slow build speed, and the unclear direction of its future.

- If I write while checking the build output, Jekyll is frustrating. Even a one-character edit started a fresh build, and with around fifty posts that build took about forty seconds. Which meant waiting forty seconds to see how a post would look. Jekyll offers incremental builds through the `--incremental` option, but it wasn't perfect. And that's because Jekyll is built on a single-threaded, Ruby-based structure, which makes it hard to improve in principle.
- On multilingual support: it bothered me that my posts were available only in Korean, so that they reached only a limited domestic audience relative to the effort I'd put into managing them. But because the Jekyll framework was designed without much consideration for multilingual support, it offered no per-language URL routing, no page mapping between languages, and no SEO handling. Some of this could be implemented with the `Jekyll-Polyglot` custom plugin, but when I tried refactoring large amounts of code myself, I ended up rolling it back because of the management cost. I needed a new framework with multilingual support reflected at the design stage.
- As of when I'm writing this, Jekyll's latest version is `v4.4.1`, released on January 29, 2025. It's already been a year and a half with no news of an update, and even that last version was a small update focused on maintenance. Naturally, circumstances change, and what already exists tends to lose its edge in value against what's new. This too became a reason to reconsider using Jekyll.

**Solution**

All three are resolved by changing the framework. I weighed two options, Hugo and Astro, and decided on Astro, considering practical benefit but leaning toward the one that looked more promising. Judged on build speed and multilingual support alone, Hugo had the advantage, but it had already been thirteen years since its release, which gave me pause; and Astro was not a weak option on build speed or multilingual support either. In particular, checking now as I write this, partial edits are reflected within a second.

### **The Maturity of AI Agents**

The three points above were the buildup that made me consider developing the blog. I had been aware of that much inconvenience all along; I simply hadn't moved to act on it because the development cost was too great. Then, as 2023, 2024, and 2025 passed and AI dissolved further into the development environment and matured as an agent, I came to think that with a certain amount of effort accompanying it, natural language would now be enough to control code.

What must not be compromised in collaborating with AI is the capacity for oversight — the ability to judge whether the written code and architecture match my intent. And paradoxically, that requires not abandoning things to whatever natural language assembles the theme, but reading the code line by line myself, with domain knowledge and a certain stubbornness of my own as the premise. And if I could only do that much, I thought, then even a cheap AI would make realistic delegation of work possible. So from early this year, I began writing, in whatever spare moments I had, requirement documents for AI, documents containing technical details and cautions, linking them together with hyperlinks.

## **This Is the New Theme's First Post**

The theme is finished, and this is the first post written right after its completion. Just as I stressed above that domain knowledge should be accumulated before using AI, in the early stage of development I followed that view: I delayed decisions and invested the most time in deliberation. Then, as I came to be pressed for time, I delegated even a considerable part of the oversight to AI, and my role shrank to mainly reviewing prompts. On the surface, every feature appears to work well, but I'm suspicious of where and how much AI slop there is. Still, because I instructed the AI agents to leave, alongside the work itself, records of work and text explaining the intent of changes — even at some cost in tokens — the documentation has accumulated well, and for the time being I intend to review both the code's soundness and the architecture.
