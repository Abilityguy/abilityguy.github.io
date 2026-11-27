---
layout: essay
title: Essay layout demo
description: A test page showing every feature of the essay layout. Delete it once you've seen everything working.
date: 2026-11-26
published: true   # set to false to hide this page without deleting it
toc: true         # side table of contents on wide screens
---

This page exists only to check the layout. Paragraphs are plain Markdown. The
text column is 44rem wide, which fits about 80 characters on a line: close to the
83 that Thinking Machines uses, and at the 80-character limit in the WCAG
readability guideline. Change `--text` in `assets/css/essay.css` to make it
narrower or wider.

## Table of contents

On a screen at least 1350px wide, the contents of this page sit to the left of
the text. Below that width they are hidden and the page looks as before.

### Turning it on

Add `toc: true` to a post's front matter. The list is built from the `##` and
`###` headings, so this subheading shows up indented under its section. Deeper
headings are left out to keep the list short.

### Following along

As you scroll, the section you are reading turns dark and a bar slides along the
left edge to it. Clicking an entry glides to that heading. On a short page the
last few headings never reach the top of the screen, so near the end the
highlight moves on as you approach the bottom, and an entry you click stays
highlighted until you scroll yourself.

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

### Algorithms

KaTeX has no `algorithmic` environment, but a one-column `array` with bold
keywords and `\quad` for indentation does the job. A wide hat is `\widehat{m}_t`:

$$
\begin{array}{l}
\textbf{while } \theta_t \text{ not converged } \textbf{do} \\
\quad t \gets t + 1 \\
\quad g_t \gets \nabla_\theta f_t(\theta_{t-1}) \\
\quad m_t \gets \beta_1 \cdot m_{t-1} + (1 - \beta_1) \cdot g_t \\
\quad v_t \gets \beta_2 \cdot v_{t-1} + (1 - \beta_2) \cdot g_t^2 \\
\quad \widehat{m}_t \gets m_t / (1 - \beta_1^t) \\
\quad \widehat{v}_t \gets v_t / (1 - \beta_2^t) \\
\quad \theta_t \gets \theta_{t-1} - \alpha \cdot \widehat{m}_t / (\sqrt{\widehat{v}_t} + \epsilon) \\
\textbf{end while} \\
\textbf{return } \theta_t
\end{array}
$$

## Notes

Write an ordinary Markdown footnote.[^first] On a wide screen it appears in the
right margin next to this line. On a phone it shows up as a small indented note
under the paragraph.[^second]

Every note is also listed under "Notes" at the end of the page. Click a number in
the text to jump down to its note, and click the ↩ after the note to come back.

[^first]: This is a footnote written as `[^first]`. Math works here too: $$1-\beta^t$$.
[^second]: Notes can be several sentences long. Keep them short enough that they
    don't run into the next one.

## Citations

Each post has its own bibliography: this one reads
`_bibliography/essay-layout-demo.bib`. Citations show the authors and year and
link straight to the paper, with the title appearing when you hover.

Adam {% citep kingma2015adam %} keeps a diagonal second moment, while Shampoo
keeps one per tensor dimension {% citep kingma2015adam, gupta2018shampoo %}. As
{% citet gupta2018shampoo %} show, preconditioning each dimension separately keeps
the cost manageable.

The sentences above are written as
{% raw %}`{% citep kingma2015adam %}`{% endraw %},
{% raw %}`{% citep kingma2015adam, gupta2018shampoo %}`{% endraw %} and
{% raw %}`{% citet gupta2018shampoo %}`{% endraw %}. Two authors give "Kingma & Ba";
three or more give "Gupta et al.". A key that isn't in the file shows up as
"(?key)" and a warning in the build log.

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

That's everything. Delete this file, and `_bibliography/essay-layout-demo.bib`,
when you're done.
