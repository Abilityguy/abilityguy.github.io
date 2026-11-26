---
layout: essay
title: Essay layout demo
description: A test page showing every feature of the essay layout. Delete it once you've seen everything working.
date: 2026-11-26
published: true   # set to false to hide this page without deleting it
---

This page exists only to check the layout. Paragraphs are plain Markdown. Lines
are kept to about 65 characters, which is the main reason long text feels calm
to read.

## Math

Inline math uses double dollar signs inside a sentence, like $$v_t$$ or
$$\mathbb{E}[g g^\top]$$. kramdown turns these into inline math because they sit
inside a paragraph. Put them on their own lines and they become a display equation:

$$
\begin{aligned}
m_t &= \beta_1 m_{t-1} + (1-\beta_1)\, g_t \\
v_t &= \beta_2 v_{t-1} + (1-\beta_2)\, g_t \odot g_t
\end{aligned}
$$

Long equations scroll sideways on phones, so splitting them over lines with
`aligned` (as above) reads better on small screens.

## Margin notes

Write an ordinary Markdown footnote.[^first] On a wide screen it appears in the
right margin next to this line. On a phone it shows up as a small indented note
under the paragraph.[^second] Readers without JavaScript just get normal
footnotes at the bottom.

[^first]: This is a footnote written as `[^first]`. Math works here too: $$1-\beta^t$$.
[^second]: Notes can be several sentences long. Keep them short enough that they
    don't run into the next one.

## Figures

<figure>
  <img src="{{ '/assets/img/essay-demo-figure.png' | relative_url }}" alt="Three curves rising toward one">
  <figcaption>A normal figure sits in the text column. Add <code>class="wide"</code>
  to the figure tag to let it stretch into the margin on big screens.</figcaption>
</figure>

## Code

```python
beta1, beta2 = 0.9, 0.999
m = beta1 * m + (1 - beta1) * g      # first moment
v = beta2 * v + (1 - beta2) * g**2   # second moment
```

> A block quote looks like this.

That's everything. Delete this file when you're done.
