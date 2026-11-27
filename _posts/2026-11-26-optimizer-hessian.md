---
layout: essay
title: Optimizer moments to Hessian
description: A page looking at how the optimizer moments interact with the Hessian
date: 2026-11-26ß
published: true   # set to false to hide this page without deleting it
toc: true         # side table of contents on wide screens
---

This page details my experiments and notes on how optimizer artifacts influence LLM training and what we can understand from them, particularly in terms of training dynamics.

## Adam Optimizer

In recent years, a variety of optimizers (Shampoo, Muon) are gaining popularity in training language models. But still, the ADAM(ADAptive Moment estimation) optimizer is the most commonly one used out there. We ignore the weight decay term here for simplicity.

$$
\begin{aligned}
g_t &= \nabla_\theta f_t(\theta_{t-1}) \\
m_t &= \beta_1 \cdot m_{t-1} + (1 - \beta_1) \cdot g_t \\
v_t &= \beta_2 \cdot v_{t-1} + (1 - \beta_2) \cdot g_t^2 \\
\widehat{m}_t &= m_t / (1 - \beta_1^t) \\
\widehat{v}_t &= v_t / (1 - \beta_2^t) \\
\theta_t &= \theta_{t-1} - \alpha \cdot \widehat{m}_t / (\sqrt{\widehat{v}_t} + \epsilon)
\end{aligned}
$$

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

## Citations

Cite a paper from this post's own `_bibliography/optimizer-hessian.bib`. Adam
{% citep kingma2015adam %} keeps a diagonal second moment, while Shampoo keeps
one per tensor dimension {% citep kingma2015adam, gupta2018shampoo %}. As
{% citet gupta2018shampoo %} show, the link goes straight to the paper.

> A block quote looks like this.

That's everything. Delete this file when you're done.
