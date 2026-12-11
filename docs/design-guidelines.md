# Sorelia design guidelines

The rules every Sorelia screen follows, taken from published research on perception, reading, color, charts and motion. Three research passes were run on 7 December 2026, covering first impressions and memorability, color and type, and charts, numbers, layout and motion. Each rule names its source. "Unverified" means the researcher could not open the primary source.

Use this file before designing or restyling any screen. When a rule here conflicts with taste, the rule wins. If new evidence says otherwise, change this file.

## 1. First impressions and trust

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| The first glance decides appeal, so keep the first screen calm | Appeal rated after 50 ms matched ratings at 500 ms (Lindgaard et al. 2006) | One dark hero tile per page; everything else is quiet white tiles |
| Low visual complexity is the biggest lever | Complexity affected appeal within 17 ms; high complexity hurt most, simple was as good as moderate (Tuch et al. 2012; Reinecke et al. 2013) | Few large tiles, 4 to 6 per screen; no decoration inside tiles |
| Look like a finance dashboard first, a brand second | Prototypical layouts were rated more appealing, and unfamiliar ones uglier even when simple (Tuch et al. 2012) | Sidebar, page title, KPI hero, then detail. Brand lives in type, the sun accent and the mark |
| Fewer, bigger blocks beat many small ones | More segmented regions read as more complex (Reinecke et al. 2013) | A 12-column grid, tiles span 4 to 12 columns, no tile under a third of the width on desktop |
| Color barely moves appeal; a restrained palette is safest | Colorfulness "only plays a minor role"; older and highly educated users disliked high colorfulness (Reinecke et al. 2013) | Warm neutrals plus one accent. Card art and charts carry the color |
| Polish is read as usability, but don't mistake it for usability | Beauty correlated r=0.59 with perceived usability (Kurosu & Kashimura 1995), and the halo outlasted real use (Tractinsky et al. 2000) | Polish ships, but flows are judged by watching people use them |
| Bad design gets a site rejected before content is read | 94% of rejection comments were about design: busy layout, small print, too much text (Sillence et al. 2004) | No pop-ups, no ads, no dense small print |
| Finance users weigh "look" more than most | Design look came up in 54.6% of credibility comments on finance sites (Fogg et al. 2002–03) | Errors of any size are fixed before shipping; no promotional tiles |
| Trust comes from balance and contrast, not flash | Most trusted pages had high balance and contrast (Lindgaard et al. 2011, secondary summary) | Aligned grid, high-contrast figures, no gradients on chrome |
| Easy to perceive reads as better and truer | Contrast, symmetry, repetition and prototypicality raise liking and judged truth (Reber, Schwarz & Winkielman 2004) | The same tile, header, row and chip components everywhere |

## 2. Memorability: what sticks

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Chart titles state the takeaway, not the axis | Titles get the most attention and are what people recall (Borkin et al. 2015/16) | Tile titles are sentences: "Online shopping took 23% of November", "$97 more spent than by this day in November" |
| Encode key numbers twice | Redundant value labels helped people remember data and message (Borkin et al. 2015/16) | The picked bar and the line's today point carry a value pill; lists show amount and share |
| A recognizable object makes a screen memorable | Charts with a human-recognizable object were far more memorable (Borkin et al. 2013); close-ups of objects beat scenery (Isola et al. 2011) | Real card art, real merchant logos and a real destination photo for the goal |
| One memorable visual is allowed if it doesn't slow reading | Embellished charts were read as accurately and recalled better weeks later (Bateman et al. 2010, n=20) | Embellishment only where it still reads at a glance. The sun arc was tried and dropped on 7 December 2026: users couldn't tell what it measured. Progress is a plain bar |
| Isolate one thing per view | Items that differ from their neighbors are remembered (von Restorff; Hunt 1995) | One sun-colored element per tile: the picked month, the best card's rate, today's point |
| What stands out must not look like an ad | Ad-like boxes are skipped along with what's near them (NN/g banner blindness) | No promo tiles or upsells. The accent never sits on a box that looks like a banner |
| Design the peak and the end | People remember the peak and the end of an experience (Kahneman et al. 1993) | Pages end on something useful (the purchase table, the matrix) and errors are plain |

## 3. Where the eye goes

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Put the key figure top-left of center | About 80% of fixations fall on the left half; 57% of viewing time is above the fold (NN/g 2017–18) | The hero tile is top-left on every page, and its figure is the largest text on the screen |
| Design for layer-cake scanning | People scan headings when formatting cues are strong (NN/g F-pattern and layer-cake studies) | Every tile has a heading that starts with the key word or number |
| Make one number pop with one unique feature | A single distinct property is found pre-attentively; combinations force slow search (Healey & Enns 2012) | Hero figures are bigger only; accents are color only. Never both on many items |
| About four groups per view | Working memory holds about 4 chunks (Cowan 2001). Mapping this to KPI counts is an inference | Hero tiles hold one figure and at most three supporting stats |
| Overview first, details on demand | Shneiderman 1996; a dashboard is a single screen for monitoring (Few) | Home is the overview; Spending, Rewards and Cards are the drill-downs |
| Group with common region, not just space | Elements in one bounded area read as a group (Palmer 1992) | Each topic is its own tile; inner groups use a sunk tint |
| Big, close targets | Fitts's law (NN/g 2022) | Whole rows and cards are clickable; tap targets are 32 px or more, nav rows are 44 px |
| Decorative stock photos are ignored | NN/g eye-tracking on photos as content | The only photo is the goal's destination, which is content |

## 4. Color

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Large surfaces bright and low in saturation; saturation only in small accents | Pleasure tracked brightness, arousal tracked saturation (Valdez & Mehrabian 1994; Wilms & Oberfeld 2018) | Paper #f2efe8, white tiles, ink frame. Sun #f4b03e only on small things |
| Never use red for ordinary spending | Showing financial data in red changed risk preferences and expectations across 8 experiments (Bazley, Cronqvist & Mormann 2021) | Spending is neutral. Red appears only for money missed, always with a minus sign or hatching |
| Red signals failure, so use it sparingly | Elliot et al. 2007; meaning depends on context (Elliot 2015) | Missed money is shown once per tile, never as a page color |
| Fixed color meanings are a myth | "Blue = trust" is not established (Elliot & Maier 2014) | Colors are picked for contrast and calm, not symbolism. No trust blue |
| At most about seven categorical colors at once | Seven is the most that stays fast to tell apart (Healey 1996) | The category chart shows the six biggest plus "Everything else" |
| Match palette type to data | Sequential for amounts, diverging only with a real midpoint, qualitative for categories (Harrower & Brewer 2003) | Categories use a muted qualitative set; amounts use one neutral ramp |
| Build ramps in perceptual color spaces | HSL lightness isn't perceptual (W3C CSS Color 4) | New ramps are built in OKLCH |
| Never rely on color alone | About 8% of men of European descent are red-green color blind (Okabe & Ito); WCAG 1.4.1 | Every colored mark has a label, a sign or a pattern beside it |
| Chart marks need 3:1 contrast unless values are also shown as text | WCAG 2.2 SC 1.4.11 | Unpicked bars are stone #cdc5b6 and the picked value is printed; lists label every color |

## 5. Contrast and modes

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Body text 4.5:1, large text 3:1, key figures 7:1 | WCAG 2.2 SC 1.4.3 | Ink 18.5:1, secondary 7.4:1, muted 4.96:1 on white |
| Check thin weights and dark tiles with APCA | APCA guidance: Lc 75 minimum for body text | Small text on dark tiles uses day-2 (#b9b2a5), not the dimmest step |
| Don't dim text to make it less important | Light grey text reads as disabled and fails in glare (NN/g) | Hierarchy comes from size and position; three text roles only |
| Light mode reads best; avoid small text in dark areas | Dark-on-light was better for young and old readers, more so at small sizes (Piepenbrock et al. 2013, 2014) | The working surface is light paper. Dark is only for the frame and one hero tile per page, with 13 px minimum text |

## 6. Type

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Body text 16 px or more | Comprehension improved up to 18 pt; 10–12 pt hurt it (Rello, Pielot & Marcos 2016) | Base 15 px for dense rows, 16 px tile titles, 13 px floor for meta |
| Prose lines 55 to 75 characters | Dyson 2004 | Explanatory text is capped at about 18 rem |
| Typeface carries personality | People attach traits to font families (Shaikh et al. 2006; Juni & Gross 2008) | Geist for page titles, the interface and every number (exact). Instrument Serif titles were tried and dropped on 8 December 2026 at the user's request, Geist Mono for dates and rates (instrument-like), Archivo Expanded only in the wordmark |
| Never use hard-to-read type as a feature | Disfluency benefits didn't replicate (Huff et al. 2022) | No display faces in data |
| All caps only for very short labels | Arditi & Cho 2007; Tinker (unverified) | Sentence case everywhere; the wordmark is the only all-caps text |
| Hierarchy from size and weight; pairing is convention | No controlled study found (unverified) | Two weights in the interface: 400 and 500 |

## 7. Numbers

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Tabular figures for all amounts | MDN font-variant-numeric | `tabular-nums` on the body; amounts right-aligned in lists |
| One number format per screen | Commas and cents make prices feel larger (Coulter, Choi & Monroe 2012) | Axes use the same "$2,000" style as the values. Whole dollars for big totals, cents for purchases and rewards |
| Show the dollar amount and the percent | Dollar framing inflates large changes, percent inflates small ones (Chen, Monroe & Lou 1998); a bare percent misleads (Gigerenzer et al. 2007) | "6% back", then "On $100 that's $6.00". "Online shopping $742 · 23%" |
| Every headline number has a comparison | A number without a target or prior period says little (Few) | "+$1.48 vs the same days in November"; partial months are compared with the same days, never a whole month |
| Goals as progress, with the head start shown | People speed up near a goal, and a head start helps (Kivetz, Urminsky & Zheng 2006) | The Lisbon goal starts from the points already banked (80% there), with the date at the current pace |
| Use loss framing sparingly | Loss aversion is small or absent for small amounts (Zeif & Yechiam 2022) | Missed money is one quiet line or tile per page, framed as the fix ("Use Blue Cash Preferred for groceries") |

## 8. Charts

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Position beats angle and area | Cleveland & McGill 1984; Heer & Bostock 2010 | Sorted horizontal bars for categories, no donuts |
| Sort category bars by size | NN/g 2017 | Category lists are always largest first |
| Bars start at zero | Truncated axes exaggerate differences, in lines too (Correll et al. 2020; Pandey et al. 2015) | Every axis starts at $0 and rounds its top to a friendly number |
| Lines for trends, kept wide | Aspect ratio changes how strong a trend looks (Heer & Agrawala 2006) | The pace line and the earned line are wide and short |
| Faint gridlines help | Gridlines improved accuracy (Heer & Bostock 2010) | Three dashed gridlines at 8% ink |
| One accent per chart | Pre-attentive pop-out (Healey & Enns 2012) | The picked month, today, or the best value is sun-colored. Everything else is neutral |
| Partial periods are marked | Comparing a partial month with full ones misleads | December's bar is hatched and labeled "so far"; the earned line stops at November |

## 9. Motion

| Rule | Evidence | How Sorelia applies it |
| --- | --- | --- |
| Animate state changes in charts | Animated transitions beat instant swaps for tracking change (Heer & Robertson 2007) | Bars grow in, lines draw on, bar fills slide to new widths when the metric changes |
| Stage complex changes and keep landmarks | Same study; slow-in/slow-out, gridlines stay put | Axes stay fixed while marks move |
| Short UI feedback, under 300 ms | NN/g 2020 (rules of thumb) | Presses 160 ms, menus 160 ms, row entries 240 ms. One page entrance at 600 ms with a 50 ms stagger |
| Feedback within 100 ms | Nielsen 1993 | Every pressable thing scales to 0.97 on press, immediately |
| No looping ambient motion | WCAG 2.2.2 and 2.3.3 | Nothing loops. Under reduced motion, motion is replaced by the final state |
| Count-ups have no proven benefit, so keep them short | No supporting study found | Numbers roll for 0.8 s the first time and 0.45 s after, and never under reduced motion |
| "Alive" comes from response and real change | Change blindness (Healey & Enns 2012) | The app reacts: switching Cash, Balanced and Travel re-values every program live, and picking a month re-tells the whole page |

## 10. The Sorelia system

These choices follow from the rules above.

- **Frame and sheet.** A graphite frame (#121315) holds the sidebar panels and a near-white sheet (#f3f3f1). Surfaces stay neutral so the cards, logos and charts carry the color; the earlier brown frame and beige paper read as a retro album cover. Tiles on the sheet are white with a hairline. This takes the structure of a music player's library (panels on a dark frame, a library list of your things), not its look.
- **One dark tile per page.** It holds the page's main figure at 52 to 64 px.
- **One accent, the sun (#ffc02e).** Research doesn't pick a hue (Reinecke et al. 2013; Elliot & Maier 2014). Yellow was chosen because it is the one warm hue that can't be mistaken for gain green or miss red. It always carries ink text, never white. As text on white it uses sun-deep (#8a5a00, about 5.9:1).
- **Gain and miss.** Gain green (#1f7a4c) and miss red (#b4402a) only ever mean money earned and money missed.
- **One chart per page, one question per chart.** Home: which card earned what this month (a ranked list with bars, missed hatched). Spending: how much went out each month (bars). Rewards: what you earned each month (a line). No two pages ask the same question in the same form.
- **Earned vs possible.** Wherever earnings show, the gap to "the best card every time" sits next to them, as one bar: sun for earned, hatched red for missed.
- **Logos.** Each brand's own full-color icon, whole and uncropped, in a rounded square like an app icon. A brand that fails to load shows its initials. Card art is the issuer's.
- **Sharing.** Earnings, points and goals can be shared as a picture that holds the amount only, never card numbers or purchases.
- **Tile titles are sentences with the number in them.** Supporting text sits under the chart, never above it.
- **Every number adds up.** Totals are worked out from the rows on screen, never typed in, and each purchase is rounded to the cent first so the sums match. All of it is labeled sample data until a bank is linked.

## Myths these guidelines don't follow

- "Users decide in 50 ms." Appeal is judged fast; trust takes longer.
- "Moderate complexity is optimal." Simple is as good.
- "Blue means trust, green means money." Not established.
- "Dark mode reduces eye strain." Not supported.
- "The 60-30-10 color rule." Interior-design folklore.
- "Losses loom 2 to 2.25 times larger." Contested, and small for small amounts.
- "7±2 items." Superseded by about 4 chunks.

## Sources

- Lindgaard et al. 2006, via [Nature news](https://www.nature.com/news/2006/060109/full/news060109-13.html)
- Tuch et al. 2012, via [Google Research](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/)
- [Reinecke et al. 2013](https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf)
- [Kurosu & Kashimura 1995](https://chi1995.chistatic.hosting.acm.org/proceedings/shortppr/mk_bdy.htm)
- [Tractinsky et al. 2000](https://academic.oup.com/iwc/article-abstract/13/2/127/898608)
- [Sillence et al. 2004](https://hci.rwth-aachen.de/materials/conferences/CHI2004/1p663.pdf)
- [Stanford Web Credibility guidelines](https://credibility.stanford.edu/guidelines)
- [Reber, Schwarz & Winkielman 2004](https://pages.ucsd.edu/~pwinkielman/reber-schwarz-winkielman-beauty-PSPR-2004.pdf)
- [Borkin et al. 2013](https://vcg.seas.harvard.edu/publications/20130101-what-makes-a-visualization-memorable), [Borkin et al. 2015/16](https://vcg.seas.harvard.edu/publications/20150101-beyond-memorability-visualization-recognition-and-recall)
- [Bateman et al. 2010](https://vis.csail.mit.edu/classes/6.859/readings/pdfs/Bateman-UsefulJunk.pdf)
- Isola et al. 2011, via [MIT News](https://news.mit.edu/2011/memorable-images-0524)
- NN/g: [banner blindness](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/), [peak-end rule](https://www.nngroup.com/articles/peak-end-rule/), [left-side attention](https://www.nngroup.com/articles/horizontal-attention-leans-left/), [scrolling](https://www.nngroup.com/articles/scrolling-and-attention/), [F-pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/), [layer-cake](https://www.nngroup.com/articles/layer-cake-pattern-scanning/), [photos](https://www.nngroup.com/articles/photos-as-web-content/), [low contrast](https://www.nngroup.com/articles/low-contrast/), [dashboards](https://www.nngroup.com/articles/dashboards-preattentive/), [Fitts's law](https://www.nngroup.com/articles/fitts-law/), [animation duration](https://www.nngroup.com/articles/animation-duration/), [response times](https://www.nngroup.com/articles/response-times-3-important-limits/)
- [Palmer, Brooks & Nelson 2003](https://palmerlab.berkeley.edu/pdf/PalmerBrooks&Nelson.pdf)
- [Valdez & Mehrabian 1994](https://doi.org/10.1037//0096-3445.123.4.394), [Wilms & Oberfeld 2018](https://doi.org/10.1007/s00426-017-0880-8)
- [Bazley, Cronqvist & Mormann 2021](https://doi.org/10.1287/mnsc.2020.3747)
- [Elliot et al. 2007](https://doi.org/10.1037/0096-3445.136.1.154), [Elliot 2015](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.00368/full), [Elliot & Maier 2014](https://doi.org/10.1146/annurev-psych-010213-115035)
- [Healey 1996](https://www.cs.ubc.ca/sites/default/files/tr/1996/TR-96-10_0.pdf), [Healey & Enns 2012](https://healey.csc.ncsu.edu/publications/15783)
- [Harrower & Brewer 2003](https://pure.psu.edu/en/publications/colorbrewerorg-an-online-tool-for-selecting-colour-schemes-for-ma/)
- [W3C CSS Color 4](https://www.w3.org/TR/css-color-4/), [WCAG 2.2 contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [pause, stop, hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- [Okabe & Ito](https://jfly.uni-koeln.de/color/), [APCA](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html)
- [Piepenbrock et al. 2013](https://doi.org/10.1080/00140139.2013.790485)
- Rello, Pielot & Marcos 2016, via [BYU editing research](https://editingresearch.byu.edu/?p=10398)
- [Dyson 2004](https://stu.westga.edu/~ssynan1/literacy/Dyson.pdf)
- [Shaikh, Chaparro & Fox 2006](https://portfolio.erau.edu/en/publications/perception-of-fonts-perceived-personality-traits-and-uses/), [Juni & Gross 2008](https://doi.org/10.2466/pms.106.1.35-42)
- [Huff et al. 2022](https://doi.org/10.1186/s41235-022-00448-9), [Arditi & Cho 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2016788)
- [Coulter, Choi & Monroe 2012](https://doi.org/10.1016/j.jcps.2011.11.005), [Chen, Monroe & Lou 1998](https://experts.illinois.edu/en/publications/the-effects-of-framing-price-promotion-messages-on-consumers-perc/), [Gigerenzer et al. 2007](https://doi.org/10.1111/j.1539-6053.2008.00033.x)
- [Heer & Bostock 2010](https://homes.cs.washington.edu/~jheer/files/2010-MTurk-CHI.pdf), [Heer & Agrawala 2006](https://homes.cs.washington.edu/~jheer/files/2006-Banking-InfoVis.pdf), [Heer & Robertson 2007](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)
- [Correll, Bertini & Franconeri 2020](https://ar5iv.arxiv.org/html/1907.02035)
- [Few, dashboard design](https://www.perceptualedge.com/articles/Whitepapers/Dashboard_Design.pdf), [Shneiderman 1996](https://drum.lib.umd.edu/items/cd983adb-568a-47d3-b43a-1d8d8b8c72f4/full)
- [Kivetz, Urminsky & Zheng 2006](https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf)
- [Zeif & Yechiam 2022](https://www.cambridge.org/core/product/5B1998E9F1E47F3006235CC57AB51AB7/core-reader)
- [Cowan 2001](https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496)
