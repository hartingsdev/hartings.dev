---
layout: ../../layouts/PostLayout.astro
title: How I rebuilt this site with Claude Code
date: 2026-12-18
description: How I set up Claude Code to rebuild my website in three days, and four decisions it could not make for me.
---

My old website listed skills and projects. If you didn't know me, you learned which tools I use, but not what I'm good at. I wanted a page that answers that within seconds.

Three days later I had one: new design, German and English, light and dark mode, ready to publish. Most of it came together in a single afternoon, with 41 commits in about three hours. Claude Code wrote nearly all of the code.

That speed doesn't come from typing a wish and pressing enter. It comes from how you set up the work, and from the decisions you don't hand over. This post is about both.

## How I set it up

I treat Claude like a very fast colleague who doesn't know me or my customers. So I gave it what I would give a colleague:

- **A real brief.** Who the site is for, what I like, what I can't stand, and which steps to take in which order: research first, then questions, then drafts, and only then the real thing.
- **Hard limits.** Don't invent anything about me. Publish nothing without my explicit OK.
- **Drafts to compare, not one result to accept.** I had several directions built side by side with real content and picked the best parts. Deciding between things you can see is faster than describing what you can't.
- **Checks built in.** After every iteration, look at the page in the browser, at desktop and phone size, and criticise your own work.
- **Independent reviewers.** I had separate agents go through the site with fresh eyes, down to single sentences. One of them argued against the first agent's favourite draft, and it had the better arguments.
- **Parallel work.** While one session built the site, another one brought my LinkedIn profile in line with it, and found a mistake on the site along the way.

With that in place, a round of changes took minutes. My time went into the part that matters: deciding. Here are four of those decisions, with what I wrote at the time, translated from German.

## 1. The text that could have been about anyone

Claude's first description of my main project was correct. It began with "a large team" and went on to list tasks.

> I don't find it convincing. It doesn't sell me well.

The text described a project, and I was somewhere inside it. So it was turned around: first the result, then what I'm responsible for, and everything in words you understand without knowing the project. The first line of the site is now "I replace live legacy systems."

**My part:** deciding what a reader should remember, and cutting everything that gets in the way.

## 2. The picture that made me replaceable

For the section about AI, Claude drew how we work together.

<figure><svg viewBox="0 0 600 320" role="img" aria-label="The rejected picture: AI proposes three ideas, I cross out two and tick one, which becomes the solution."><text x="4" y="30" class="h">AI proposes</text><text x="216" y="30" class="h">I decide</text><rect x="216" y="44" width="150" height="268" rx="10" class="m"/><rect x="4" y="56" width="130" height="64" rx="6" class="l"/><text x="69" y="96" text-anchor="middle">Idea A</text><path d="M134 88H216" class="l"/><path d="M216 88H266" class="k"/><rect x="4" y="146" width="130" height="64" rx="6" class="l b"/><text x="69" y="186" text-anchor="middle">Idea B</text><path d="M134 178H216" class="l b"/><path d="M216 178H262" class="k b"/><rect x="4" y="236" width="130" height="64" rx="6" class="l"/><text x="69" y="276" text-anchor="middle">Idea C</text><path d="M134 268H216" class="l"/><path d="M216 268H266" class="k"/><path d="M278 76L302 100M302 76L278 100" class="x"/><path d="M278 256L302 280M302 256L278 280" class="x"/><circle cx="290" cy="178" r="28" class="s"/><path d="M277 179L287 189L305 168" class="t"/><path d="M318 178H366" class="k b"/><path d="M366 178H416M404 167L416 178L404 189" class="l b"/><rect x="430" y="132" width="160" height="92" rx="6" class="l b"/><text x="510" y="187" text-anchor="middle" class="h">Solution</text></svg><figcaption>The picture I turned down.</figcaption></figure>

It's clean and easy to read. I stopped it anyway:

> This sounds as if I'm the one doing the legwork for the AI. And that makes me replaceable.

In this picture the AI has the ideas and I sort them. It's really the other way round: I know the goal and the customer, and AI is one of my tools. I looked at five alternatives side by side, and that made it obvious: the format was the problem, not the drawing. So there is no diagram any more. Instead you see [a piece of code suggested by AI](/en#ai) that runs but breaks a rule of the business, and my note on what is wrong with it.

**My part:** noticing that a good-looking picture tells the wrong story, before a visitor does.

## 3. The chart that left out the most important part

Another chart shows how I move a company off an old system. The first version looked fine, and it said almost nothing.

> Can it show that we deliberately did not do this as a big bang? That way the customer benefited early.

That one sentence changed the whole chart. The new version shows pieces moving one after another, and each one is useful as soon as it is live.

<figure class="pair"><div><svg viewBox="0 0 520 280" role="img" aria-label="Before: a grey area shrinks while a yellow area grows."><path d="M0 0H520V22H400L0 175Z" class="g"/><path d="M0 280L400 105H520V280Z" class="m"/></svg><p>Before: something old shrinks, something new grows.</p></div><div><svg viewBox="0 0 520 280" role="img" aria-label="After: pieces leave one large block one after another, each gets a tick, and the new blocks grow step by step."><rect x="0" y="0" width="90" height="280" rx="8" class="g"/><path d="M89 50C119.5 50 119.5 46 154 46" class="y"/><path d="M89 80C132.5 80 132.5 78 180 78" class="y"/><path d="M89 110C160.5 110 160.5 110 236 110" class="y"/><path d="M89 140C188.5 140 188.5 142 292 142" class="y"/><path d="M89 170C146.5 170 146.5 192 208 192" class="y"/><path d="M89 200C201.5 200 201.5 220 318 220" class="y"/><path d="M89 230C174.5 230 174.5 268 264 268" class="y"/><rect x="150" y="30" width="370" height="33" class="m"/><rect x="176" y="62" width="344" height="33" class="m"/><rect x="232" y="94" width="288" height="33" class="m"/><rect x="288" y="126" width="232" height="32" class="m"/><rect x="204" y="176" width="316" height="29" class="m"/><rect x="314" y="204" width="206" height="32" class="m"/><rect x="260" y="252" width="260" height="28" class="m"/><circle cx="166" cy="46" r="9" class="s"/><path d="M162 46l3 3.4l6 -6.6" class="t2"/><circle cx="192" cy="78" r="9" class="s"/><path d="M188 78l3 3.4l6 -6.6" class="t2"/><circle cx="248" cy="110" r="9" class="s"/><path d="M244 110l3 3.4l6 -6.6" class="t2"/><circle cx="304" cy="142" r="9" class="s"/><path d="M300 142l3 3.4l6 -6.6" class="t2"/><circle cx="220" cy="191" r="9" class="s"/><path d="M216 192l3 3.4l6 -6.6" class="t2"/><circle cx="330" cy="219" r="9" class="s"/><path d="M326 220l3 3.4l6 -6.6" class="t2"/><circle cx="276" cy="267" r="9" class="s"/><path d="M272 268l3 3.4l6 -6.6" class="t2"/></svg><p>After: one piece at a time, and every tick is a step that is live.</p></div></figure>

**My part:** knowing why we work that way. Claude can draw any chart, but the reason behind it comes from experience with customers.

## 4. The error nobody else saw

Claude had checked the page in the browser, and a second AI had reviewed it. Both were happy. Then I sent a screenshot of the top of the page, with the headline missing, and asked:

> What happened here?

The headline rotates through five statements. Because two parts of the page shared a name, the script counted six, and for a few seconds in every round it showed nothing. The checks had only ever looked at single moments.

**My part:** using the site the way a visitor would, instead of trusting a green check mark.

## What this means for real projects

Writing code is getting cheap. Knowing what to build, why it matters to the customer and when something is quietly wrong is not.

That's how I use AI at work, too: I give it clear goals and clear limits, let it do the legwork, and make the calls myself. The result is more speed without giving up responsibility.

---

_Claude drafted this post from our working sessions. The quotes are mine. [Here is how the first version of this site came about](/blog/building-with-claude)._
