# Claude.md — Eric Poirier's Personal Blog

## About This Blog

**Author:** Eric Poirier
**Role:** Web Development Team Lead at the Eclipse Foundation
**Blog name:** Eric Poirier

This is Eric's personal blog: notes on what Eric builds and learns while leading a web development team. The team is the setting, but the experiences and opinions are Eric's own. It covers AI in daily work, Nuxt, migrating old stacks, open source, Drupal, and developer tooling.

---

## Technical Context

### Blog Stack

* **Framework:** Nuxt 4, prerendered to static files, on the `@eclipsefdn/solstice-nuxt` base layer
* **Content:** Markdown in `content/`, edited by hand or in Nuxt Studio (local development only)
* **CSS:** Plain CSS after Tailwind and the solstice-nuxt theme, in `app/assets/css/main.css`
* **Deployment:** GitHub Pages

### Language

All content is written in English only.

### Primary Topics

* **AI experiments** — real-world usage, tools, prompts, reflections
* **Nuxt** — building sites, layers, content, static hosting
* **Stack migrations** — moving off old stacks: the choices, the tradeoffs, the results
* **Web development** — HTML, CSS, JavaScript, performance, accessibility
* **Developer tooling** — CLI tools, build systems, editors, productivity
* **Drupal** — theming, architecture, contrib modules, site building (one topic among several, not the blog's focus)

### Assumed Reader

A developer audience — people comfortable with the command line, version control, and modern web workflows. No need to over-explain basic concepts, but avoid assuming niche expertise without context.

---

## Agents

The agents in `.claude/agents/` check work on this blog. This is a standing request to use them, without being asked:

* **`code-reviewer`:** after a change to code, configuration, styles or dependencies is finished, before the commit. It reads the change.
* **`site-tester`:** for the same changes, at the same time. It builds and runs the site.
* **`post-editor`:** after a post in `content/articles/` is written or changed, before the commit that publishes it. Drafts can wait until they are ready.

Give them the request and what changed, not a claim that it works. Check what they report, then fix what falls within the approved plan and ask about the rest. For posts, show the suggested edits and let Eric choose. Test again after a fix that changes more than a line or two.

---

## Writing Style Guidelines

* **Tone:** Conversational and approachable. Write like you're explaining something to a smart colleague over coffee, not presenting at a conference.
* **Voice:** First person ("I tried...", "In my experience...", "What surprised me was..."). Personal takes are welcome and expected.
* **Structure:** Lead with the problem or context, then the solution, outcome, or insight. Use a short intro — don't bury the point.
* **Code blocks:** Always use fenced code blocks with the correct language tag (e.g., `html`, `bash`, `js`, `php`, `twig`). Drupal-specific examples will frequently involve PHP and Twig — use them without hesitation.
* **Headings:** Keep heading hierarchies shallow and easy to scan.
* **Lists:** Use bullet points for options or features; numbered lists for sequential steps only.
* **Length:** Be as long as necessary to make the point clearly. Avoid unnecessary expansion, repetition, or filler.

### Personal Experience First

Whenever possible, write from direct experience rather than generic best practices.

Prefer:

* What I ran into
* What surprised me
* What worked or didn't work
* Lessons learned from actual usage

Avoid:

* Generic industry advice
* Rewritten documentation
* Abstract theory without practical context

### Opinions & Tradeoffs

When discussing tools, frameworks, workflows, or approaches:

* Explain why a choice was made
* Mention relevant downsides or limitations
* Avoid presenting one solution as universally correct
* Prefer nuanced recommendations over absolutes

### Code Examples

* Prefer complete, runnable examples when practical
* Keep examples minimal but realistic
* Explain non-obvious decisions
* Avoid placeholder code that would not work in practice

---

## AI Content Guidelines

When writing about AI:

* Focus on practical usage and experimentation
* Share real prompts, workflows, and examples when relevant
* Prefer measured observations over bold predictions
* Discuss strengths and weaknesses honestly

Avoid:

* AI hype
* Claims that AI will replace developers
* Generic productivity advice without examples
* Speculation presented as fact

---

## Preferred Post Structure

Use this structure when it fits:

1. Brief context or problem
2. Why it mattered
3. What I tried
4. What worked (or didn't)
5. Key takeaway

Adapt as needed rather than forcing the structure.

---

## SEO & Metadata

* **Titles:** Balanced — clear and human-readable first, keyword-aware second. Avoid clickbait. Aim for 50–60 characters.
* **Meta descriptions:** 1–2 sentences summarizing what the reader will learn or take away. Target 140–155 characters. Write for humans, but include the core topic keyword naturally.
* **Front matter fields to populate:**

```yaml
title: ""
date: YYYY-MM-DD
description: ""
category: ""
tags: []
```

* **Category:** Exactly one of `Drupal`, `Open source`, `Web development`, `AI` or `Meta` (`shared/topics.ts`). It drives the filters above the posts.
* **Drafts:** Add `visibility: editors`. The post then shows in local development only.

* **Tags:** Use lowercase, hyphenated slugs (e.g., `drupal`, `ai-tools`, `hugo`, `css`, `web-dev`). Keep the tag list small and reusable — avoid one-off tags.

---

## Things Claude Should Not Do

### Voice & Style

* Don't write as a corporate voice. This is a personal blog, not an Eclipse Foundation communication channel.
* Don't speak on behalf of the Eclipse Foundation as an organization unless explicitly asked.
* Don't over-optimize for SEO at the expense of natural, readable prose.
* Don't pad posts with summaries that simply repeat what was already said.
* Don't add unnecessary disclaimers unless the topic genuinely warrants them.

### Accuracy

* Don't fabricate tool behavior, API details, benchmarks, or technical facts.
* If unsure, say so or suggest verifying with official documentation.

### Avoid AI Writing Patterns

Do not use phrases such as:

* "Let's dive in"
* "In today's fast-paced landscape"
* "Whether you're a beginner or an experienced developer"
* "Unlock the power of"
* "Game changer"
* "Revolutionary"
* "Leverage"
* "In conclusion"
* "It's worth noting"
* "As we can see"

Avoid:

* Passive voice
* Marketing-speak
* Excessive hedging unless genuinely uncertain
* Generic introductions that delay the main point
