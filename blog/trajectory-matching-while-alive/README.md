# Trajectory Matching While Alive

A self-contained English research blog. Open `index.html` directly, or serve this
directory with any static web server. Fonts, math, data, and figures
are bundled locally; no build step or external requests are required.

The opening illustration plays a 3.6-second sequence each time it enters view,
including after a page refresh. It has no playback controls. Tokens continue past
a fixed hypothetical latent break while the survival curve is traced below.
Reduced-motion preferences and printing show the complete static figure. The animation stops rendering
while off screen or in a hidden tab. Its behavior is isolated in
`lifetime-animation.js` and `lifetime-animation.css`.

## Page and design

The story moves from motivation to the survival framework, the Cox model,
interactive reweighting of fixed trajectories, empirical results, and the takeaway.
The parameter section follows the paper’s distinction between depth-dependent
prior risk and sensitivity to deviation history. Its closing paragraph connects
the controls to the trade-off between trajectory sensitivity and retained credit. The opening
motivation follows the student’s unfolding path, differences in
teacher continuation success across outcomes, and survival-based credit assignment. Main reading
text uses locally bundled Source Serif 4 at 22px on desktop and 20px on phones.
The article avoids semicolons, colons, and em or en dashes in its prose.
The motivation closes with a compact callout, “Toward a lifetime model of matching”.
The framework section, “A latent lifetime shapes training credit”, moves from
an unobserved matching boundary to a truncated objective, then makes exact
averaging over that boundary the central turn. The opening illustration retains
the general truncation identity. A separate sage panel in the framework applies
it to the paper’s token-level reverse KL, abbreviated as `D_t(theta)`, and shows
the survival-weighted objective. The expanded derivation defines this abbreviation. The final
credit card uses the brief label “For KL matching”, while token log ratio and
stop-gradient details remain in the expandable notation. The section closes with the zero-hazard case
before introducing Cox hazards.
The token log ratio and stop-gradient explanation sit in a native, keyboard-accessible
disclosure directly below the three-step diagram. A sage callout with a fine left
accent matches the motivation section. Its full-width title, “Model the hazard,
shape the credit”, sits above the zero-hazard interpretation and transition to Cox-OPD.
The inline Cox-OPD link leads to the next section.
The three-step summary sits in the framework section after the lifetime model and
the survival-weighted objective. It replaces the former standalone advantage box and connects
the lifetime distribution, its survival probability, and the detached training
advantage. Numbered headers, aligned formulas, small circular arrow connectors,
and a forest-green final card distinguish the steps. Fine lines connect each arrow
to its neighboring cards. The arrows point downward when the cards stack on narrow
screens. The recoverability discussion
refers to teacher continuation success from a fixed student prefix, rather than
recovering or repairing the prefix itself. Following the updated introduction, the opening
distinguishes available teacher predictions from an uninterrupted matching horizon.
Recoverability motivates a trajectory-dependent lifetime, while the cost of teacher
continuations motivates modeling that lifetime from cached rollout evidence. The
evidence section returns to independent teacher continuations to check weights
computed without outcome labels. The Cox discussion states that the bound on
cumulative deviation influence is independent of rollout length. The standalone 1.8-point credit-proxy
comparison is omitted because its supporting panel is not displayed in the blog.

- `index.html`: article, front-page authors and affiliations, accessible static math.
- `styles.css`: forest-green and warm-white palette; Source Serif 4 headings and reading text, with Inter for navigation, figure captions, controls, and data labels.
- `blog.js`: continuous parameter controls, live curve rendering, keyboard-accessible result tabs, reading progress, and active-section navigation.
- `cox-survival.js`: exact per-rollout survival calculation from the recorded deviations.
- `assets/favicon.svg`: the header’s circular tau mark, with a forest-green background and cream symbol; the glyph is outlined for consistent rendering.
- `assets/figures/`: original paper figures in vector SVG format.
- `assets/data/`: derived token deviations, rollout lengths, aggregate reference curves, and provenance.
- `assets/math/`: KaTeX 0.18.9 styles and fonts, with its MIT license.
- `assets/fonts/`: locally bundled fonts with their SIL Open Font Licenses.
- Paper links remain disabled placeholders. No paper PDF is included in the blog or public website.

The opening SVG is a conceptual illustration of an unobserved lifetime, not a
measured failure time. Figures 1a and 2c wrap within the article on larger screens
and stack with their text on narrow screens. The article pairs a readable main
column with a sticky six-section navigation rail. The current section is highlighted
while scrolling. Below 1020px, navigation becomes a compact index above the article. The frameless opening is centered at a maximum width
of 900px, with its illustration and identity panel aligned. Article sections use
a separate two-column reading grid, with an 864px main column at the desktop maximum
width. Formulas and charts adapt to the available article width. The identity
title sits beside the formula and brief note on wide screens, with a stacked layout
on small screens. The identity panel uses a solid muted forest-green fill (`#466A53`),
cream text (`#FFFEF9`), and no border. The tau in the no-sampling note uses a slightly
larger italic in warm gold (`#F5DDA7`). Diagram
labels use independent, responsive text sizes; Source Serif 4 italic is used
for the opening and closing “Match while alive” phrases and the diagram’s position label. The credit caption uses Source Serif 4 semibold. Math includes MathML for assistive
technology. Both the parameter explorer and the result tabs work offline.

The later sections follow local deviation into accumulated hazard and training
credit, explore sensitivity versus retained horizon on fixed rollouts, and test
what the weights add in training and recoverability analysis. The Cox ingredient cards keep only headings, formulas, and one-line notes.
The probability-coverage interpretation and motivation for a depth prior sit
immediately below them in the article. The Cox section keeps the bounded-influence
result and the depth prior at vanishing deviation.
Optional definitions and the connection to speculative decoding are expandable.
The evidence section displays every score from the paper's three main tables,
with separate tabs for the 30B-A3B teacher, 4B teacher, and domain-routed teachers.
Every table orders students as 4B, 1.7B, then 0.6B. Single-teacher results retain
OPD, IW-OPD, and Cox-OPD. Multi-teacher results retain Base, OPD, and Cox-OPD.
Teacher reference rows, all benchmark columns, and reported averages are included.
Bold values mark the best score within each student group, including ties,
excluding teacher references. Warm gold rows identify Cox-OPD against the green
editorial palette. Its method cell has a stronger gold fill and its winning
scores use bold burnt umber. Average columns share their row's background with
no separate gray or gold shading. Baseline scores use neutral ink, with their
best values still bold. On wide screens the tables extend slightly beyond the
prose column, with 18px numerals, 15px column headings, and compact horizontal
cell padding. Fixed line boxes preserve the existing row and student-group
heights. Open horizontal rules replace an enclosing card border. Narrow screens scroll
inside the table while the method column stays visible. Arrow, Home, and End keys
switch between teacher tabs. The tables are static HTML and work without data fetches.
The recoverability discussion moves from accumulated history to comparison within
groups of similar depth and current mismatch, then to the 56% to 75% gradient.
It describes an association with teacher continuation success and retains the
near-flat depth-prior comparison from Fig. 2c.
Its training trace illustrates a longer
credit horizon with beta and p held fixed. The conclusion returns to the latent
matching lifetime, with the evidence scoped to the evaluated Qwen3 settings.

The final Citation section provides a selectable BibTeX entry using the full
paper title from `common/title.tex`, the seven authors in `versions/authors.tex`,
and the preprint year 2026. It uses `@misc` with a Preprint note. No arXiv
identifier, DOI, or publication venue is inferred. Update the entry when the
public paper identifier becomes available.

## Real-data parameter comparison

Source: `survival_weights_beta3p2/step_00000050.npz`, provided by the author.
The companion record documentation identifies Qwen3-4B and a recorded setting
of beta = 3, p = 2. This is a training-step snapshot; the page does not infer
convergence from one file.

- Step: 50; 100 right-padded rollouts; 93,389 valid tokens.
- Lengths: 321–1,370 tokens per rollout.
- Input `reverse_kl` is the sampled-token log ratio ell = log student − log teacher.
- Deviation: delta = max(1 − exp(−ell), 0).
- Baseline: S0(t) = 1 − (t/L)^p, with L from the valid-token mask.
- Baseline hazard increment: lambda0(t) = log S0(t−1) − log S0(t).
- Weight: w(t) = exp(−sum over k<t of lambda0(k) exp(beta delta(k))).
  The exclusive prefix gives the first token weight 1. Padding has weight 0.
- Numerical handling follows the trainer: progress clipped to [1e-12, 1],
  log survival floored at log(1e-9), exponent beta delta capped at 30.
- Every requested beta/p pair uses identical recorded token-level deviations
  and rollout lengths. Weights are computed independently per rollout, interpolated on 200
  positions u = (t−1)/L in [0, 0.995], and averaged equally over the 100 rollouts.
  Every rollout covers that grid without endpoint extrapolation.
- Normalized credit horizon = mean over rollouts of sum(w)/L.
  At beta = 3, p = 2, this is 0.5788279417.
- Recomputed beta = 3, p = 2 weights match the recorded weights with maximum
  absolute error 4.0955e-6 (float64 reweighting versus float32 training).

This is **offline reweighting of fixed recorded trajectories**, not a comparison
of newly trained models. The page exports no response token IDs, raw sampled
text, or private absolute paths.

The explorer recomputes survival weights as the controls change. Beta ranges
from 0 to 8 and p from 1 to 8. The sliders are continuous, with gestures shown
to three decimals. Paired number fields accept arbitrary finite values within
those ranges, including noninteger settings such as beta = 3.14159, p = 1.61803.
The current curve is shown against the depth prior at the current p. The interface contains the parameter controls, survival curves, and legend.
Sample metadata, reset and download controls, the horizon readout, and the
experiment summary strip are omitted. No parameter-grid interpolation is used.

`assets/data/recorded-deviations.js` contains little-endian float64 derived
deviations and 100 rollout lengths. It excludes token IDs, sampled text, raw log
probabilities, outcomes, and prompt identifiers. `cox-survival.js` computes the
exclusive cumulative hazard in the browser, with no server requests.

`assets/data/parameter-curves.js` retains the original 16 reference settings and
a reference deviation profile. Only survival curves are displayed in the explorer.
`survival-curves.csv` contains those reference
curves. `deviation-profile.csv` retains the original aggregate deviation summary as reference data.
`metadata.json` records the source and derived-payload SHA-256, alignment, and
numerical conventions.

Validation covered all 16 reference settings, nine independently calculated
parameter pairs including fractional values and range boundaries, and the
exclusive hazard timing. The maximum difference from the independent float64
calculation was 2.45e-15 in the mean curves or normalized credit horizon.

## Paper sources

Narrative and definitions follow the paper's introduction, background, method,
experiments, and conclusion. In the parent project:

- Fig. 1a: `figs/recoverability_by_outcome.pdf`.
- Fig. 2c: `figs/fig_resolution_narrow.pdf`.
- Benchmark tables and gains: Tables 1–3, `chapters/05exps.tex`.
- Hazard-design ablation: Fig. 4a, `chapters/05exps.tex`. The paired dot plot uses
  one shared gain scale for both benchmarks. Forest-green filled circles represent AIME25
  and terracotta open circles AIME26. A pale gold band and bold values highlight
  Cox-OPD while preserving the benchmark color encoding. Desktop and mobile SVGs embed font outlines, with
  all 10 values also retained in an accessible HTML table and JSON data file.
  Method names use Source Serif 4 semibold, with lighter Inter and math notes.
  A shared pale label panel, an open left rule, and fine separators group the
  baseline methods. Cox-OPD keeps a single warm gold row with a short accent rule.
  Each method name stays on one line in both figure variants. The 640 by 430
  desktop chart reserves more space for the label column. On narrow screens,
  method names sit above their paired results in a 420 by 630 chart.
  All three figure-and-prose comparisons share the same reading-column width,
  30px gap, and figure edges, with a modest right outset on large screens.
  Captions sit above each plot. Conclusions resume the full prose width only
  after both the figure and the adjacent paragraphs end. At story widths of
  840px or below, figure and prose stack vertically.
  Methods use 23px type, Cox-OPD 25px, values 22px, and notes 18px before scaling.
  Content-based image
  revisions prevent browsers from retaining obsolete chart colors.
- Reported 14% horizon increase: Fig. 3c and its experiment discussion.
  This is the paper's training-dynamics result, not a calculation from the
  single step-50 file used in the parameter explorer.

The paper PDF is intentionally excluded from this blog. Keep paper builds outside
the public assets. The canonical builder `tmp/blog-v2/render-results.cjs` reads the three main
tables directly from `chapters/05exps.tex` during `tmp/blog-v2/render.cjs`. It produces
the HTML fragment and `assets/data/benchmark-results.json`, preserving reported
values rather than recalculating rounded averages. Rebuild the blog when the
paper's results change.
Regenerate the ablation SVGs with `tmp/blog-plot-env/bin/python tmp/blog-v2/render-ablation.py`
from the parent project before rebuilding if Figure 4a changes. The renderer uses
Matplotlib and the bundled Inter fonts, and reads the values directly from the paper.
The anonymous paper, shared LaTeX sources, and both entry points are independent
of this directory.

## Links

All three Paper links are disabled placeholders with no target. The published
assets exclude the paper PDF. Add a public paper URL only when requested; do not
copy local paper builds into the website. No arXiv identifier is invented.
The Code link points to `https://github.com/xinyangATK/TrajMatchingAlive`.
Repository visibility is managed separately from this project page.
The LaTeX Project link points to the published project page at
`https://xinyangatk.github.io/blog/trajectory-matching-while-alive/`.

## Design references and font sources

Editorial references: [Distill](https://distill.pub/2020/understanding-rl-vision/)
and [Anthropic's research writing](https://www.anthropic.com/research/tracing-thoughts-language-model).
All prose and the conceptual SVG are specific to this paper.
Fonts: [Inter](https://github.com/google/fonts/tree/main/ofl/inter) and
[Source Serif 4](https://github.com/google/fonts/tree/main/ofl/sourceserif4).

## Affiliation colors

Affiliation text uses UT Austin Burnt Orange `#BF5700` from its
[visual identity guide](https://umac.utexas.edu/brand-center/visual-identity/)
and Georgia Tech Dark Gold `#8F713D`, its
[recommended gold for text](https://brand.gatech.edu/our-look/colors).
Microsoft uses a selected warm orange `#C4532F` inspired by the warm visual
palette on [Microsoft AI](https://microsoft.ai/), as requested. This is an
editorial color choice, not a verified official MAI brand hex. Author names
retain the blog palette.


## Local editorial revision v77

The framework keeps the weighted objective and credit flow visible, with the complete
derivation in an expandable block. Small screens offer Overview, Math, and Code
views of the same paper tables. Desktop tables retain every benchmark column.

Web figures use larger labels and consistent survival/prior colors. Regenerate
Figures 1a, 2c, and 4a with `tmp/blog-plot-env/bin/python tmp/blog-v2/render-blog-figures.py`.
The first two figures retain exact plotted vector coordinates from the source PDFs,
stored in `tmp/blog-v2/figure-vectors.json`. Their source hashes are checked before
rendering, so a changed paper figure requires a fresh vector extraction.

Paper placeholders and the citation block remain unchanged.

## Formula source of truth

Blog formulas follow the active arXiv sources in `chapters/03background.tex` and
`chapters/04method.tex`. In particular, `w_t = S(t-1 | y)` uses only hazards
with `k < t`. For concise display, truncated sums use `t <= tau`, implicitly
restricted to the realized tokens `1, ..., L`. The prefix-aligned
prior is `B_t = S_0(t-1)`. The explorer computes only increments with `k < L`,
using `log1p` and an exclusive cumulative sum, so it never evaluates the
divergent endpoint at `L`. The opening curve remains a conceptual illustration,
not a measured trajectory.
