# Sorelia hero research

A review of 100 landing pages, written to decide what Sorelia's first screen should be.

December 2026.

## 1. Why this exists

Sorelia tells you which card in your wallet pays the most at the place you are standing. The landing page has one job: in the five seconds before someone scrolls or leaves, make them understand that, and make them want to see it work.

Every hero built so far either explained the idea clearly but looked like a template, or looked interesting but needed other companies' names and card art to make sense. The no-brands rule, set in this project, removes the easy route. The hero cannot say "Whole Foods, use your Blue Cash Preferred". It has to show the idea with kinds of place, plain cards, the sun, and real numbers from the sample wallet.

So the question for this research is narrow: how do the best product pages make an abstract idea visible and memorable in one screen, without leaning on someone else's brand?

## 2. Method

**What was looked at.** 100 sites in eight groups:

| Group | Count | What it is |
|---|---|---|
| Big fintech | 18 | Stripe, Mercury, Ramp, Brex, Wise, Revolut, Monzo, Robinhood, Cash App, Chime, Apple Card, Apple Pay, Coinbase, Plaid, Modern Treasury, Venmo, SoFi, Bilt |
| Consumer money apps | 18 | Copilot, Monarch, Rocket Money, Wealthfront, Public, Klarna, Affirm, Nubank, N26, Up, Albert, Cleo, Dave, Lemonade, Lunch Money, Origin, Range, Fey |
| Cards and rewards (the closest competitors) | 13 | Imprint, CardPointers, MaxRewards, Kudos, Pointhound, Atlas, Amex Platinum, Venture X, Sapphire Reserve, Robinhood Gold Card, Curve, Fold, Mainstreet X1 |
| Trading and crypto | 10 | Phantom, Family, Rainbow, Uniswap, Kalshi, Polymarket, Trade Republic, Composer, Gemini, Wealthsimple |
| B2B fintech | 11 | Rho, Pilot, Arc, Increase, Column, Mollie, Sardine, Evervault, Qonto, Slash, Midday |
| AI and developer tools | 16 | Twelve Labs, Linear, Vercel, Raycast, Arc browser, Framer, Runway, Perplexity, ElevenLabs, Granola, Attio, Superhuman, Cursor, Resend, Warp, PostHog |
| Hardware, studios, brand-led | 14 | Teenage Engineering, Nothing, Rive, Spline, Daylight, Igloo, Lusion, Basement, Poolsuite, Oura, Whoop, Things, Amie, Endel |

Fintech is the field Sorelia competes in. The design-led sites are there because the owner asked for "not boring, unique", and the fintech field on its own mostly isn't (see section 4).

**How it was captured.** Each site was loaded in headless Chrome:

- At 1440 by 900 with a desktop browser, given 7 seconds to settle, then the first screen was saved.
- Scrolled, and the next two screens were saved.
- Reloaded at 390 by 844 with a phone browser (at 2x), and the first screen was saved.
- The page title, the h1 and h2 text, and the hero's position were saved too.

Every site got a contact sheet with all four images. Twelve heroes went on each overview sheet so they could be compared side by side.

**How it was read.** Every sheet was looked at, not just its text. Seven reviewers (one per group) filled in the same fourteen fields for each site:

- First impression
- Layout
- The one thing that grabs you
- Visual treatment
- Type
- Colour
- Copy formula
- Nav and CTAs
- Signs of motion
- What comes below
- Phone behaviour
- Scores for eye-catching, uniqueness and clarity
- One idea Sorelia could steal
- One thing it should avoid

The full entries are in the appendix (Part B).

**Motion.** Stills can't show motion, so 18 of the sites were also watched live in a real browser, over several seconds, to record what moves and how. Those notes are in section 5 and appendix B.8.

**Limits, stated plainly.**

- Headless Chrome renders WebGL sites blank. Igloo is the worst case; a few others lost their lower screens.
- Cookie banners cover part of many first screens. The reviewers were told to look past them.
- Wise returned an error on the live visit, so it is judged from the earlier capture.
- Fey has been folded into Wealthsimple and now shows only a short letter.
- The scores are judgement, not measurement. They are useful for ranking within a group and should not be averaged across groups as if they were data.
- No conversion data for any of these pages was available. Nothing here claims one hero converts better than another.

## 3. What the usability research says (and doesn't)

The design opinions below are checked against published findings. The findings that matter for a hero:

**The first screen still gets most of the looking.** Nielsen Norman Group's 2018 eyetracking found about 57% of viewing time above the fold, and 74% in the first two screenfuls. That share was down from about 80% in their 2010 study, a drop they put down to longer pages. ([Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/); [original 2010 study](https://www.nngroup.com/articles/scrolling-and-attention-original-research/)). The hero is where the argument is won.

**Auto-rotating heroes are ignored more than people think.** NN/g's carousel research:

- People often scroll straight past rotating hero banners, and many assume they are ads.
- In one test, a discount shown in one panel was seen only about 20% of the time.
- Moving panels take control away from slow readers and non-native readers.

NN/g's advice: if you rotate, keep it to five frames or fewer, show which frame is current, and make sure the important content is available somewhere else on the page ([Auto-Forwarding Carousels](https://www.nngroup.com/articles/auto-forwarding/); [Carousel Usability](https://www.nngroup.com/articles/designing-effective-carousels/)).

This matters for Sorelia. Every hero built so far cycles through kinds of place. The headline and the core promise have to work from the still frame alone. The cycling can only add proof, never carry the message.

**Motion has to mean something, and it has to respect "reduce motion".**

- NN/g's motion guidance: animation should be unobtrusive and brief, and used for feedback, state change and explaining how something works ([The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/)). A hero animation that shows the product deciding is the "explanation" case, which is the legitimate one.
- Parallax and scroll-jacking can make people with vestibular disorders feel ill, so the hero must honour `prefers-reduced-motion` ([Animation Duration](https://www.nngroup.com/articles/animation-duration/)).

**Phones.** One industry roundup puts mobile at about 52% of web traffic in early 2026 ([Webstacks](https://webstacks.com/blog/fintech-websites)). That figure comes from a vendor blog, so treat it as approximate. Sorelia is phone-first anyway: the app is used at the register.

**What the industry roundups agree on.** Lists of good fintech sites ([Webstacks](https://webstacks.com/blog/fintech-websites), [Huemor](https://huemor.rocks/blog/fintech-website-design-examples/), [Blend](https://www.blendb2b.com/blog/best-fintech-website-examples), [Ramotion](https://www.ramotion.com/blog/fintech-website-design-examples/), [HubSpot](https://blog.hubspot.com/website/30-financial-website-designs-to-inspire-you)) keep returning to the same two points:

- Say what the product does in the first screen, instead of a claim about "the future of finance".
- Most fintech sites look alike: conservative blue, a phone, a stock photo of a smiling person.

They are agency blogs with something to sell, so they are used here only as a check on what was seen directly, not as evidence.

## 4. What 100 heroes look like, honestly

Seen side by side, most finance heroes are the same page.

**The default fintech hero:**

- A centred two-line headline in a grotesk (often semi-bold).
- A one-sentence subhead.
- An email field with a button.
- A phone mockup rising from the bottom edge.
- Below it, a strip of logos or a row of stat chips.

Copilot, Origin, Albert, Chime, Brex, Coinbase, N26, Rho, Pilot, Arc and Midday all follow some version of this. It is clear, and nobody owns it. In the score table, that template clusters around 15 to 17 out of 30.

**The second default** is a lifestyle photograph of a person holding a phone. A few floating UI chips sit over it, and the headline sits low-left. Monzo, Revolut, Nubank, N26, Monarch, Range and Affirm all do this. It is warm, but you could swap the logos between them and nobody would notice.

**The third default**, among card issuers, is the card itself as a jewel: a 3D card on a dark or gradient field. Sapphire Reserve, Amex Platinum, Robinhood's Gold Card, Slash and Curve do this. Sorelia cannot use this route at all, because it can't show anyone's card art. That turns out to be fine, because the one site that does the jewel card well (Robinhood) does it so well that a copy would look like a copy.

**Darkness is everywhere.** Most of the developer-tool group and most trading and crypto sites open on black. So do Robinhood, Mercury, Slash, Evervault, Rho and Albert. Light heroes are a minority: Wise, Apple Card, Apple Pay, Fold, Daylight, Composer, Family, Trade Republic, Lemonade and Copilot.

A sunlit paper hero would stand out in the field before it did anything else. That is a real advantage, and Sorelia's brand already has it.

**Serif headlines are this year's consumer-finance trend**, often with one italic word. Monarch, Public, Albert, Lemonade, Origin, Wealthsimple, Pointhound, MaxRewards and Sapphire Reserve all do it. Sorelia has banned serif and italic. That ban is now a way to stand apart from four of its closest competitors, not a limit.

**Fame and quality are not the same thing.** These are celebrated, and their first screens are ordinary:

- Framer, Attio, Superhuman and Runway: template heroes.
- Polymarket and Kalshi: just the app, with no hero.
- Klarna: its carousel hid its own headline in the capture.
- Amex Platinum, Venture X and Sapphire Reserve: compliance pages with a picture.
- Brex, Coinbase, SoFi, Chime and N26.

CardPointers, the most direct competitor, has the weakest craft of the cards group: gradient text and four equal buttons. The bar in Sorelia's own category is low.

## 5. The heroes that work, and the reason each one works

Ranked by the reviewers' combined score (eye-catching + uniqueness + clarity, out of 30), with the actual reason underneath. The reasons matter more than the order.

| # | Site | Score | What carries it |
|---|---|---|---|
| 1 | Twelve Labs | 27 | The product answers a question about a real scene, with evidence, in front of you |
| 2 | Wise | 25 | A working calculator is the hero; the output is the proof |
| 3 | Robinhood Gold Card | 25 | One object, one light, one number-led sentence; the light-up is the payoff |
| 4 | Daylight | 24 | One device lying in moving sunlight; the screen shows the product's main quality |
| 5 | Apple Pay | 24 | A five-word possessive claim ("Your cards.") around one flat graphic system |
| 6 | Wealthfront | 23 | One giant real number as the headline |
| 7 | Granola | 23 | The clearest headline formula in the study, with a real notes window beside it |
| 8 | Apple Card | 23 | One huge plain claim, then the object revealed on scroll |
| 9 | Rainbow | 22 | One rotating coloured word inside an otherwise still headline |
| 10 | Composer | 22 | A poster: flat colour blocks overlap and recolour a giant wordmark |
| 11 | Teenage Engineering | 22 | A tactile grid of white reliefs; one material, one light |
| 12 | Rive | 22 | A live "now playing" panel running inside the hero |
| 13 | Up | 21 | One flat character, three colours; recognisable from a thumbnail |
| 14 | Raycast | 21 | Brand geometry, dithered and lit, filling the screen |
| 15 | Mercury | 21 | One slow sunrise of light behind one short line |
| 16 | Increase | 21 | One huge flat-shaded ribbon; the copy stays small in the corner |
| 17 | Mollie | 21 | A 90px headline line that rolls between payoffs |
| 18 | Gemini | 21 | A glowing orb travelling orbit lines around a phone, on one flooded colour |
| 19 | Fold | 21 | A cream page and one glass toast showing the reward happen, with rolling digits |
| 20 | Atlas | 20 | Cinematic frames in a rounded window, a story progress bar, a tiny mono caption |

Read down the right-hand column and five ideas keep coming back.

**1. Show the product deciding.** Twelve Labs, Wise, Rive, Fold, Evervault and Uniswap don't describe what they do. They do it in the hero, on an example, and the answer is short enough to read in one glance.

Twelve Labs is the model: a plain question, a small evidence chip (a mono timestamp), and an answer of one line. For Sorelia, the question and the answer are the product: "Which card here?" and then "Card 2, 5.5% back".

**2. One object, one light.** Robinhood's card, Daylight's tablet, Teenage Engineering's reliefs, Atlas's metal card and Oura's box. The best physical heroes commit to one thing, lit from one direction, and let the light move slowly.

Sorelia's one object is already chosen: the sun. Its light can be the light in the scene.

**3. The brand shape, scaled until it is the hero.** Raycast's light bars, Increase's ribbon, Composer's blocks, Apple Pay's arches, Mercury's sunrise and Up's mascot. These pages are recognisable from a thumbnail because the brand's own shape fills the screen. Sorelia's current hero already does this (the 1640px sun), which is why it was the strongest of the earlier rounds.

The research says to go further with it: give it texture, light and a job.

**4. Texture keeps a flat shape from looking cheap.** This is the most useful detail in the whole study. Raycast's bars are dithered stipple, not smooth gradients. Phantom's discs carry a fine halftone grain. Twelve Labs runs its footage through an ASCII dot mosaic. Teenage Engineering's tiles are matte relief.

A flat yellow circle on grey can read as a template. The same circle in a fine dot screen, or with grain, reads as printed matter: deliberate and physical. Sorelia's "sunlit paper" brand practically asks for a print texture.

**5. A number that is real, set large, sometimes alive.** Wealthfront's 4.70% APY, Stripe's ticking GDP share, Ramp's rolling counters, Wise's calculator output, Warp's live figure and Fold's rolling sats.

Every good one is either live or verifiable. The bad ones are survey superlatives ("#1", "favorite"). Sorelia has real numbers from the sample wallet:

- 547 stores.
- 5.5% at the supermarket.
- $7.82 against $3.26 on a sample day of $162.89.
- The four cards win 125, 110, 96 and 207 of the 547 stores (computed from the app's own picker for this review).

Those can be set large.

## 6. How the best ones move

Watched live (appendix B.8), the motion that works shares four traits.

**It runs once, or it explains.** Mercury's sunrise rises once and stops. Robinhood's stage lights up once. Linear's headline fades in once. The loops that work show the product doing its job on a new example: Twelve Labs' question and answer, Rive's now-playing panel, Cash App's auto-scrolling phone screen and Fold's toast. A loop that only decorates (Phantom's floating coins, Family's springy stickers) is charming the first time and noise after that.

**One thing moves at a time.** On every top page, either the scene moves or the text moves, never both at full strength. Twelve Labs keeps the headline completely still while the question types. Rainbow keeps the whole headline still except one chip.

**Text is revealed, not flown in.**

- Twelve Labs decodes its answer with a short scramble.
- Family's words rise with a light blur and a horizontal stretch, settling from grey to ink.
- Mollie's line rolls on a vertical drum.
- Stripe and Ramp roll digits like an odometer.

These all keep the text in its final position and change how it arrives. That reads as precise, and it never shifts the layout.

**Slow ambient light beats fast objects.** Daylight's shadows and leaves drift at walking pace. Raycast's bars barely move. Mercury's arc rises over a couple of seconds. The premium feel comes from slowness.

What does not work:

- Auto-rotating photo carousels: Klarna hid its own headline, and Monzo and Revolut are generic.
- Anything that makes the first screen wait more than a second before the message is readable. Robinhood's main site is nearly empty until its video loads.

## 7. What this means for Sorelia, as rules

These come straight from sections 4 to 6, applied to Sorelia's product and its existing brand rules.

1. **Keep the spacing contract.** All of these stay exactly as they are:
   - Nav: 24px by 32px padding, a 1312px max width, a 36px button and the wordmark on the left.
   - Headline: 88px Geist at weight 500 with -0.045em tracking, 56px under the nav.
   - Lede: 19px, with 28px from the lede to the CTAs.
   - CTAs: two buttons, 48px tall.
   - Height: a 900px hero.
   - Phones: the 720px phone hero.

   The research changes what fills the space, not the space.
2. **Light hero.** Stay on paper. The field is dark; paper is the difference.
3. **The sun is the object and the light.** No card art, no other brands, no mascot. The Up warning applies: the sun stays a flat, faceless disc cut by the ink band, with no rays and no limbs, and it never sits on a coral or orange field.
4. **Show the decision, on a kind of place, with a real number.** A question and its answer:
   - The kind of place typed or rolled in.
   - The winning plain card.
   - The real rate in Geist Mono.
5. **Give the sun a texture.** A fine dot screen (halftone) or dither turns the flat disc into printed sunlight. Dots in sun yellow on paper, or ink dots on the sun.
6. **One moving thing at a time.** The scene moves or the words move, not both.
7. **Text arrives in place:** decode, roll, odometer. Never fly in.
8. **The message works on the still frame.** If the loop is frozen on any frame, the headline still says what Sorelia does. The loop only adds proof (NN/g carousel finding).
9. **`prefers-reduced-motion` gets the final frame, still.**
10. **Phone first.** Every concept is designed for 390px first, then widened.

## 8. The new directions (Round 9)

Each is built on the same nav, headline, lede and CTA positions as the current hero. The only thing that changes is the visual in the lower half (the sun and the band area) and how it moves.

**P. "Ask" (from Twelve Labs).** The sun rises as a halftone disc: thousands of sun-yellow dots, denser at the centre, so it reads like printed sunlight. A dark glass panel sits on the ink band. It types the question "Which card at the supermarket?". Then a Geist Mono chip shows the evidence, "SUPERMARKET · MCC 5411". Then the answer decodes in: the winning plain card with "5.5% back".

Four kinds of place cycle. The headline never moves.

**Q. "Sunrise ledger" (from Mercury and Stripe/Ramp).** The sun rises once behind the headline, as in Mercury, and stops. On the ink band, a live-feeling odometer counts the sample day as it happens. Coffee, groceries, gas, lunch and streaming tick by, each with its winning plain card. The total rolls up to $7.82, beside the $3.26 one card would have earned.

Every number is the real sample day.

**R. "Fig. 1" (from Warp and Teenage Engineering).** The sun becomes a field of 547 dots, one per store, arranged as a disc and coloured by which card wins there. The colour comes from the app's own picker run over the sample wallet. A mono caption reads "Fig. 1. 547 stores, four cards". Then category by category, the dots of one kind of place light up in sun yellow and the caption names the winner.

It is the only hero in the study where the visual is literally the product's data.

**S. "Dither" (from Raycast and Mollie).** The sun's edge is printed in an ordered dither: 3px cells that thin out into the paper, so the disc reads as printed light. In the band, the kind of place rolls past on a vertical drum, and the card and its rate decode beside it.

**U. "Horizon" (from Gemini, flattened).** The mark itself, the sun disc with its band, travels along a thin line in the ink band from stop to stop, like the sun across a day. Each stop is a kind of place. Where it stops, the label lights up, and the winning plain card and its rate come up beside it.

**Dropped after building began.** Two directions were cut because they would have moved the headline or the band, which breaks the spacing contract in rule 1:

- "Poster": a band running through the headline.
- "Sunlit card": one plain card lying in sunlight. A card needs room the band can't give it.

A grain texture on Ledger's sun was also tried and removed. In a capture it only darkened the yellow to about (247,184,41), which is off brand, and it didn't read as texture.

The mocks are in `public/__h/r9-*.html` (untracked), and they are Round 9 on the canvas. The contact sheet is `docs/hero-round9.jpg`.

The fit of each direction against the rules in section 7:

| Direction | Light | Sun is the object | Shows the decision | Texture | One mover | Real numbers |
|---|---|---|---|---|---|---|
| P Ask | yes | yes, halftone | yes, Q&A | halftone | panel only | 5.5 / 4.6 / 3.7 / 2% |
| Q Ledger | yes | yes | yes, per stop | none (grain dropped) | odometer only | sample day |
| R Fig. 1 | yes | yes, as data | yes, per kind | dots | dots only | 547, 125/110/96/207 |
| S Dither | yes | yes, dithered | yes, drum | dither | drum only | 5.5 / 4.6 / 3.7 / 2% |
| U Horizon | yes | yes, the mark moves | yes, per stop | none | mark only | 5.5 / 4.6 / 3.7 / 2% |

---

# Part B. Appendix: every site, one by one

Each entry was written while looking at the site's contact sheet: the desktop first screen, the phone first screen and the next two desktop screens. Entries are grouped as in section 2. Each group ends with its own synthesis, including the three concepts that group suggested. Some of those concepts name real stores or suggest invented figures; section 7's rules override them.

## B.1 Cards and rewards


Sheet note: `mainstreet-x1` (x1.co) now redirects to robinhood.com/creditcard. Its sheet and text.jsonl line are the same Robinhood Gold Card page, captured at a later animation frame (card fully lit). It is reviewed as a second frame of robinhood-card, which usefully shows the hero's motion. The curve sheet was present from the start; the mainstreet-x1 sheet appeared after a short wait.

---

### imprint (https://www.imprint.co/)
- **First impression (one line):** A soft-focus blur with a small frosted card floating in it; tasteful, but it reads like a placeholder.
- **Layout:** Full-bleed blurred photo, 1440x900. Content lives in one frosted card about 390x400px, centred slightly left at the top (x 528 to 912, y 200 to 600). The logo, a nav of 4 tiny pill buttons and the headline are all inside that card. A lone "Cardholder sign in" pill sits top right. The card covers about 12% of the screen; the rest is blur.
- **The one thing that grabs you:** The red streaked bokeh (it reads like light trails or a blurred card edge) set against white and green blur. It sets a mood but says nothing, and the eye has no single target.
- **Visual:** An abstract, heavily defocused photo (red light streaks top left, a green blob centre, white haze). There is no product, card or UI.
- **Type:** The headline is about 32px, regular weight, sentence case, normal tracking, 3 lines, inside the card. Body text is about 16px. No mono, no two-tone.
- **Colour:** Off-white #f4f3f2 haze, red-orange #d9462b streaks, sage green #8fae7a, near-black #1b1b1b text. 4 colours, none of them owned.
- **Copy:** "Perfectly configured co-branded financial products." Subhead is 1 sentence (about 14 words). No CTA in the hero beyond nav and sign-in. No numbers.
- **Nav and CTAs:** The nav is embedded in the hero card as 4 outlined mini pills (Products, Technology, Partners, About), plus a floating "Cardholder sign in" pill. Zero primary CTAs, no inputs.
- **Signs of motion:** The blur suggests a video or a rack-focus that may resolve into a card. The phone frame shows a different crop (an orange arc), so it is probably video.
- **Below the hero:** A large 70px left-aligned statement, "Bespoke credit cards, deposit accounts, and installment loans.", then a partner carousel of big lifestyle photos with partner logos (Shell, Rakuten, Kroger).
- **Phone:** The frosted card becomes a full-width panel at the top with a full-width white "Cardholder sign in" button. It works, but the blur underneath turns into mush.
- **Score:** eye-catching 5/10, uniqueness 6/10, clarity 3/10
- **Steal for Sorelia:** The nav living inside a small frosted panel on top of the visual. A Sorelia version: wordmark plus 2 links in a compact paper (#f3f3f1) tile floating over a dark frame, so the hero is all visual.
- **Avoid:** A hero that never shows the product or a clear verb. B2B can get away with mood; a consumer app cannot.

### cardpointers (https://cardpointers.com/)
- **First impression (one line):** A competent 2019-era app landing page: purple gradient text, laurels, and a Mac screenshot.
- **Layout:** A classic 2-column layout inside a 1280px container. Left (about 45%) holds the headline, 4 bullets, a "Free Download" divider and 4 store buttons, vertically centred around y 330 to 650. Right (about 50%) holds a purple gradient panel with 3 laurel awards, an iMac and an iPad showing the dark app UI, bleeding off the right edge. The hero is about 880px tall.
- **The one thing that grabs you:** The saturated purple panel with device mockups. It is loud but generic; the dark UI is too small to read.
- **Visual:** Product UI on device mockups (iMac plus iPad), flat, on a violet #7b2ff7 to #a23cf0 gradient panel, with a dotted grid texture behind it.
- **Type:** The headline is about 44px, bold, sentence case, slight negative tracking, 2 lines, filled with a purple-to-magenta gradient (#8a3ffc to #c04be0). The bullets are small grey 12 to 13px text. No mono.
- **Colour:** White background, violet gradient, grey text, and one magenta chat bubble. 3 colour families.
- **Copy:** "Earn more from your credit cards every day." Subhead: 4 bullets (about 60 words). CTA: "Free Download" plus Apple / Android / Chrome / Firefox. Proof number: "Most users save $750+ per year."
- **Nav and CTAs:** Full bar nav (8 items plus a search icon), "Log In" text and a "Sign Up" purple rectangle. 4 equal-weight download buttons, so no single primary action. A floating chat bubble. No inputs.
- **Signs of motion:** None visible; a static page.
- **Below the hero:** A stats strip ("5,000 Credit Cards, 900 Banks, 258 Countries") in a floating white card, then 3 App Store review quotes, then "About Us" with founder headshots.
- **Phone:** Headline, bullets and icon-only store buttons, with the screenshot shrunk to a thumbnail at the bottom. Readable but cramped; the product visual is lost.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 7/10
- **Steal for Sorelia:** The "without sharing your logins" promise placed right in the hero bullets. Sorelia should state its privacy stance in the first screen too, as one short mono line.
- **Avoid:** Gradient-filled headline text and 4 equal-weight download buttons. That is exactly the dated, undecided look the owner wants to escape.

### maxrewards (https://www.maxrewards.com/)
- **First impression (one line):** A polished fintech-SaaS hero: deep green, a centred serif headline, and a laptop plus phone mockup rising from the bottom.
- **Layout:** Centred single column. The headline sits at y 170 to 310 (2 lines, about 900px wide). Subhead at y 360 to 420, two CTAs at y 485, a platform line at y 535. A browser-window mockup about 890px wide with a phone overlapping its right edge starts at y 630 and is cut by the fold, so the visual takes the bottom 30% of the first screen and continues below.
- **The one thing that grabs you:** The big white serif headline on near-black green. It reads premium and calm. The mockup below is busy (card art from 6 issuers).
- **Visual:** Product UI (web app "Wallet" view with balances, rewards value and a grid of real card art) in a browser frame, plus an iPhone, flat with a soft shadow, cropped at the fold.
- **Type:** The headline is about 72px, a semibold transitional serif, sentence case, tight tracking, 2 lines, white. Subhead is about 20px sans in muted mint #9fd0b8. No mono.
- **Colour:** Background is a dark green gradient (#0f3b35 to #06221f), with mint #6fb69a for the primary button, white type and red/green figures inside the UI. 3 colours plus the UI.
- **Copy:** "Make every card in your wallet work harder." Subhead: 1 sentence, 17 words. CTAs: "Get Started" and "See how the app works". Proof below the mockup: "Trusted by 950,000+ members" with laurels (the text scrape says 850,000+, so the number is inconsistent across the page).
- **Nav and CTAs:** White top bar, logo left, a centred grey-mint pill holding 3 items, "Sign In" ghost and "Sign Up" dark green pill. 2 hero CTAs (filled plus outline). No inputs in the hero; an AI search box comes in the next section.
- **Signs of motion:** In the sheet's desktop frame the mockup sits higher and overlaps the fold than in the raw shot, so it scroll-rises or animates up on load. The laurels around the member count suggest a counter.
- **Below the hero:** A "Featured in" press logo strip (Forbes, CNBC, Business Insider, Money, TechCrunch, Lifehacker), then "Find your next credit card" with a gradient-glow search input, suggestion chips and tabbed card listings with real card art.
- **Phone:** Headline 3 lines, CTAs stacked, the mockup shrunk to a strip. The serif holds up well; the UI becomes unreadable.
- **Score:** eye-catching 6/10, uniqueness 4/10, clarity 7/10
- **Steal for Sorelia:** The framing "every card in your wallet": it speaks to cards you already hold, which is exactly Sorelia's angle. Use it as an idea, not the words.
- **Avoid:** A mockup crammed with other issuers' card art. It is banned for Sorelia anyway, and here it turns the hero into a bank catalogue.

### kudos (https://www.joinkudos.com/)
- **First impression (one line):** A friendly consumer-fintech hero: sky photo, a hand holding a phone wallet, and a floating earnings chip.
- **Layout:** A dark announcement bar (full width, about 50px), then a rounded container (radius about 20px, inset 16px) with a sky background. Nav is inside the container. Left column (about 45%): headline at y 370 to 500, subhead, a full-width black CTA about 560px wide at y 630, then a rating row. Right: a hand holding a phone (about 300px wide) rising from the bottom edge, with a floating "$850 Your earnings" card about 300x150 above it. The container takes the full first screen.
- **The one thing that grabs you:** The "$850 Your earnings" chip floating above the phone. The number is the payoff and sits at eye level.
- **Visual:** A photo of a hand holding an iPhone showing a "My Wallet" stack of real cards (Sapphire Preferred, Amex, Sapphire Reserve), plus floating UI cards with check-marked actions. Bright and natural, with a soft sky behind.
- **Type:** The headline is about 50px, bold, sentence case, tight tracking, 2 lines, near-black #111. Subhead is about 16px grey, 2 lines. No mono.
- **Colour:** Sky blue #9dcbef with white clouds, black #111 for the CTA and type, a gold star, and AT&T blue in the chip. 3 to 4 colours.
- **Copy:** "Turn your spending into bigger earnings". Subhead: 1 sentence, 17 words. CTA: "Get started" (nav: "Get started for free"). Proof: "4.8 stars, 10,000+ reviews, 500,000+ members", "$850 Your earnings", "Saved $350 per year on your AT&T bill".
- **Nav and CTAs:** Nav sits inside the rounded hero (5 items, a "Login" outline pill and a "Get started for free" black pill), above an extra dark promo bar. 2 to 3 CTAs, no inputs.
- **Signs of motion:** The floating chips and checkmarks suggest staggered pop-ins; the earnings figure is likely a counter.
- **Below the hero:** A proof strip with laurels (stars, press quotes from The Points Guy and CardRates) and "works at +2 million stores & supports +3,000 credit cards", then "Join 500,000+ members" with 3 photo testimonial cards, then "How it works" as 4 pastel step cards.
- **Phone:** Headline 2 lines, a full-width "Download app" button with an Apple glyph, and the earnings card peeking. A cookie sheet covers half the screen (noise).
- **Score:** eye-catching 6/10, uniqueness 4/10, clarity 8/10
- **Steal for Sorelia:** One floating result chip above the device that states the outcome. For Sorelia it would be a chip reading "Use: [your card nickname]" with a category label, in Geist Mono figures, no issuer names.
- **Avoid:** Stock sky plus a hand-holding-phone photo plus real issuer cards. It is the default fintech template, and Curve uses the same sky.

### pointhound (https://www.pointhound.com/)
- **First impression (one line):** A specific, slightly cheeky claim over a gorgeous landscape, with a feature strip tucked into its bottom edge.
- **Layout:** A green promo bar, a cream nav bar, then an inset rounded photo frame (24px margins, radius about 12px, about 1390x720) holding a centred stack: badge, 2-line headline at y 380 to 510, subhead, green pill CTA. A white feature strip with 4 illustrated items overlaps the frame's bottom edge (y 800 to 880). The photo takes about 80% of the screen.
- **The one thing that grabs you:** The concrete headline claim with numbers and an italic "actually". The specificity sells, the photo sets the aspiration, and the italic adds voice.
- **Visual:** A photo of vineyard terraces above a lake (Lavaux-style), darkened about 30%, rounded inset frame. The strip below uses hand-drawn spot illustrations of a dog mascot.
- **Type:** The headline is about 56px, a regular-weight serif with one italic word, sentence case, white, 2 lines. Subhead is about 14px. The badge is small caps on a mint pill. No mono.
- **Colour:** Cream #f8f5ee page, green #1fae6a promo/CTA, white type over a muted green-brown photo, a mint badge, and orange accents in the illustrations. 4 to 5 colours.
- **Copy:** "This is how people actually book $4,000 flights for 45k points". Subhead: 1 sentence, about 15 words. CTA: "Get started free". Proof: "Loved by 100K+ travelers", "Flights 40%-90% off retail prices".
- **Nav and CTAs:** Promo bar plus a bar nav with a grey pill grouping 3 dropdowns (Get deals, Search for flights, Earn points), "Login", "Signup" and a green "Get premium" button. 2 green CTAs in the first screen, no inputs.
- **Signs of motion:** On phone the feature strip is a horizontal scroller (cut-off items on both sides). The headline is likely static.
- **Below the hero:** An interactive module: "Your credit card points can go further than you think", with an orange slider set to "100k points" driving a bar chart that climbs from $600 statement credit to $14,000 business class. Then "Real deals our members have booked" cards and pricing.
- **Phone:** The headline wraps to 3 lines and stays strong over the photo; the CTA stays centred. Good adaptation.
- **Score:** eye-catching 7/10, uniqueness 6/10, clarity 8/10
- **Steal for Sorelia:** The slider-to-bar-chart module, where one input re-ranks outcomes. Sorelia's version: tap a category chip and your own cards (as plain Sorelia-styled blanks) re-sort by payout, with the top one lifting. Use it in or just below the hero.
- **Avoid:** Serif with an italic accent word. It is banned for Sorelia, and it is the most copied "editorial" move of the moment.

### atlascard (https://atlascard.com/)
- **First impression (one line):** A cinematic film still of an empty luxury pool in a stone tower, almost no interface; it feels like a hotel ad, not a bank.
- **Layout:** Black page. One rounded frame (radius about 20px, edge to edge at the top, about 1440x835) holds a full-bleed 3D render. A glass logo tile (64px, rounded square) sits top centre, and a segmented progress bar (about 190px, 3 segments) is centred at y 793. Below the frame, on black, is a tiny centred mono caps caption at y 867. The visual is 93% of the screen. Per the live visit, a thin light headline "Your key to the world." fades in over the scene; it is not visible in this still, so it animates in after load.
- **The one thing that grabs you:** The architectural render: symmetrical one-point perspective with the windows at dusk as the vanishing point, the pool reflection, and warm cove lights against cool stone. Pure atmosphere, and it works because nothing competes with it.
- **Visual:** A photoreal 3D render (or film) of an interior. Per the live visit it cycles to a hand holding a brushed-metal card. It is treated like cinema: rounded frame, black surround, desaturated stone with one warm accent.
- **Type:** Headline (live): light weight, about 56 to 64px, sentence case, centred, 1 line. Caption: a mono font, about 11px, all caps, wide tracking, grey #9a9a9a, with a dagger footnote mark. The second-screen paragraph is about 20px, light, grey-white, centred.
- **Colour:** Black #000 frame and page, stone greys #5a5f66, sky gradient from #a9c6e8 to #e9c7b0, warm amber #f2a33a cove lights. In effect 1 accent on neutrals.
- **Copy:** Headline (live): "Your key to the world." Caption: "Access coveted dining, hotels, and events." The next screen has a 45-word paragraph and a "Join the Waitlist" CTA. No numbers.
- **Nav and CTAs:** Almost none: a logo tile only, with "Join the Waitlist" and "Sign In" in the text but not visible in the first frame. 0 visible CTAs in the hero, no inputs.
- **Signs of motion:** Lots. The segmented progress bar (first segment partly filled) means auto-advancing scenes like Instagram stories. The phone capture is caught mid-transition as a heavy frosted blur. The headline fades in. The page is 35,641px tall, so it is a long scroll-driven film.
- **Below the hero:** A black section with a centred paragraph and a metallic gradient "Join the Waitlist" pill plus an invite-only note, then another full-bleed render (the same tower, wider, with a moon over the city) and a vertical dot pager on the right.
- **Phone:** The frame becomes a tall rounded card with the caption under it. It was captured mid-blur, so the transition is heavy; the portrait crop of the windows still works.
- **Score:** eye-catching 9/10, uniqueness 8/10, clarity 3/10
- **Steal for Sorelia:** The grammar, not the luxury: a rounded media frame inside a dark surround, a story-style segmented progress bar showing which moment you are on, and a single tiny Geist Mono caption under the frame (for example "547 STORES. NO BANK LOGIN. YOUR CARDS STAY ON YOUR PHONE."). This maps directly onto Sorelia's "paper inside a dark frame" rule.
- **Avoid:** Withholding what the product does. Atlas is invite-only and can afford mystery; Sorelia needs the "which card" idea in 5 seconds.

### amex-platinum (https://www.americanexpress.com/us/credit-cards/card/platinum/)
- **First impression (one line):** A product detail page, not a hero: grey, centred caps, a small card picture, and an offer form-box.
- **Layout:** A blue-logo bar nav, then a horizontal card picker carousel (thumbnails of 5+ cards, 70px tall). Centred stack: "PLATINUM CARD®" at y 200, a thin caps tagline, a card image about 230x140, the annual fee, "Welcome Offer & Key Details", then a 2-column white offer panel (about 1200px) with "Apply Now". All of it fits in one dense first screen.
- **The one thing that grabs you:** Nothing strongly. The card image is small (about 16% of the width); the eye lands on the bold caps name.
- **Visual:** A physical object (card art), flat, small, centred, no lighting or depth.
- **Type:** Name about 44px, bold caps, grey #333. Tagline about 32px, light caps with wide tracking. Body 13 to 14px. No mono.
- **Colour:** Light grey #f2f2f2, white panels, Amex blue #006fcf buttons, silver card. 3 colours.
- **Copy:** "There's nothing like it." The rest is offer terms (about 50 words). CTA: "Apply Now". Numbers: "As high as 175,000" points, "$895" annual fee, later "$3,500+ in annual value".
- **Nav and CTAs:** A bar nav with 7 items and "Log In", plus a card-switcher row. 1 primary CTA plus links, no inputs, and a floating "Chat" pill.
- **Signs of motion:** The card carousel arrow. Otherwise static.
- **Below the hero:** "Choose your preferred Card design" chip, then a dark grey "Explore benefits that matter most to you" band with 4 anchor tabs and "Show Value Breakdown", then photo cards for benefits.
- **Phone:** It collapses to a header row (card thumb plus name) and then straight into the offer box. Functional, with no hero at all.
- **Score:** eye-catching 3/10, uniqueness 3/10, clarity 7/10
- **Steal for Sorelia:** Nothing for the hero. The "Show Value Breakdown" idea (one button that reveals the maths) could live lower on the page.
- **Avoid:** Leading with legal terms and a form-box. A famous brand and a very ordinary page.

### venture-x (https://www.capitalone.com/credit-cards/venture-x/)
- **First impression (one line):** A travel-brochure landscape with a thin product name; pretty, and interchangeable with any travel brand.
- **Layout:** Two nav bars (about 115px total), then a full-bleed photo (about 785px tall). A centred thin "Venture X" at y 280 and a subhead at y 345 sit in the sky area. A scroll chevron is at the bottom centre. The photo is 87% of the screen. On desktop there is no card, no CTA and no number.
- **The one thing that grabs you:** The tiny red-jacketed hiker on green cliffs, a classic colour-pop focal point. It is the photo doing all the work.
- **Visual:** A landscape photo (Iceland-style coast), natural light, no frame. Phone adds a small card image over the sky.
- **Type:** Name about 40px, light weight, mixed case, white. Subhead about 18px light. No mono.
- **Colour:** Sky blue-grey #6f93ad, saturated green #5f8f2e, a red jacket accent, white type. 3 to 4 colours.
- **Copy:** "Venture X" plus "Elevated travel rewards designed to take you further" (8 words). No CTA, no numbers in the first screen.
- **Nav and CTAs:** Double bar nav (global plus a credit cards sub-nav). 0 hero CTAs; "Check My Eligibility" appears 2 screens down.
- **Signs of motion:** A scroll chevron only.
- **Below the hero:** 4 big thin numerals in a 2x2 grid (75,000 Miles, 10,000 Miles, $300, $120) with small explanations, then the fee/APR row with green "Check My Eligibility" and outline "Apply Now", then "10X 5X 2X" tiles over a cloud photo.
- **Phone:** It gains a card image (about 110px) between the subhead and the hiker. Better than desktop, because you see the product.
- **Score:** eye-catching 5/10, uniqueness 2/10, clarity 4/10
- **Steal for Sorelia:** The thin oversized numerals in the second section ("75,000 Miles" at about 50px light) show how big light figures read as premium without a serif. For Sorelia, use Geist Mono figures large and light for real stats like "547".
- **Avoid:** A stock aspirational photo with no product and no verb. You learn nothing in 5 seconds.

### sapphire-reserve (https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve)
- **First impression (one line):** A navy velvet box with a card in it, followed by a giant points number; ordinary bank marketing done carefully.
- **Layout:** A Chase blue bar (70px), then a navy hero band about 470px tall: a tiny caps eyebrow, a centred serif headline at y 170, and the card art about 350x220 centred and cut off at the band's bottom edge. Then a cream section with "Earn 100,000 points" (huge), a value equation ($2,000 + $3,000+), and 2 CTAs. The hero band is about 50% of the screen.
- **The one thing that grabs you:** The card with its fine diagonal blue mesh pattern catching light on a dark textured navy. It is the only object.
- **Visual:** A physical object (card art) with a subtle 3D tilt and light, on a dark gradient with a fine texture.
- **Type:** Eyebrow about 11px caps with wide tracking. Headline about 50px regular serif, title case, white. "Earn 100,000 points" about 64px serif navy. No mono.
- **Colour:** Chase blue #005eb8 bar, navy #0b1f44 hero, cream #f7f2ec section, a green #1a7f37 guest button. 4 colours.
- **Copy:** "Remarkably Rewarding" (2 words). Then "Earn 100,000 points" with a 20-word condition line. CTAs: "Sign in to apply faster" and "Apply as a guest". Numbers: $2,000 value, $3,000+ annual value, $795 fee.
- **Nav and CTAs:** Centred-logo blue bar with a hamburger and "Sign in". 2 CTAs, no inputs.
- **Signs of motion:** None visible. The card's sheen could be a light sweep, but it is static in both frames.
- **Below the hero:** A navy band "Reward your lifestyle" with 5 ruled columns (8x, 4x, 4x, 3x, 1x points) set in big serif, then "Over $1,500 in annual travel value" with a 2-column benefit list and a family lifestyle photo.
- **Phone:** It stacks cleanly: eyebrow, headline, card, then "Earn 100,000 points" in serif; the cookie banner covers the rest.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 6/10
- **Steal for Sorelia:** The "Reward your lifestyle" multiplier row: 5 ruled columns where a big figure sits above a tiny category label. Sorelia's version would show your own cards' rates per category in Geist Mono (real rates from the user's cards, not invented).
- **Avoid:** The value equation "$2,000 + $3,000+". It is marketing arithmetic that leans on fine print, the opposite of Sorelia's "real numbers only" honesty.

### robinhood-card (https://robinhood.com/creditcard), including mainstreet-x1 (x1.co redirects here)
- **First impression (one line):** A product shot on a dark stage: one card, a spotlight, a floor reflection and a huge one-line promise. The strongest hero in the group.
- **Layout:** A black bar nav, then a thin promo strip ("Get a pure 24k gold-plated Gold Card"), then a centred stack: a small "Robinhood Gold Card" lockup at y 165, a 2-line headline at y 210 to 390, and the card about 500x310 centred at y 490 to 800, sitting on a floor plane with a reflection. Everything is centred; the card plus the light take about 45% of the screen. The CTA is just below the fold.
- **The one thing that grabs you:** The light. In the robinhood-card frame the card is dark brass, barely lit. In the mainstreet-x1 frame (same page, later) a warm spotlight has washed down from above, turned the card glowing gold and lit a haze behind it. That reveal is the hero.
- **Visual:** A physical object (the card), rendered as a studio product shot: top light, a soft floor reflection, a warm haze, and a black surround. There is no UI.
- **Type:** The headline is about 90px, a condensed serif, sentence case, tight tracking, cream #f4ecd8, 2 lines, centred. The lockup is about 20px sans. The spec table below uses small caps labels (MATERIAL, WEIGHT). No mono, but the spec row plays the same "technical" role.
- **Colour:** Black #000, cream #f4ecd8 type, gold #d8b45a to #f3d98c card and light, then warm grey #cfc8c0 on scroll. 1 accent on black.
- **Copy:** "3% cash back on every purchase". No subhead in the first screen. CTA: "Get started" plus "Terms apply". The number is the headline. A spec row follows: "Material: Stainless steel", "Weight: 17 grams", VISA Signature.
- **Nav and CTAs:** A standard bar nav (8 items, "Log In" outline pill, "Sign up" cream pill) plus a promo strip. 1 hero CTA (a black pill under the fold). No inputs.
- **Signs of motion:** Confirmed by the 2 frames: the stage lights up over about 1 to 2 seconds (dark card, then gold). The page background changes from black to warm grey on scroll, and a glowing horizon band (orange to black) at the end of the second screen signals the next dark section.
- **Below the hero:** Background shifts to warm grey: a "Get started" pill, the 3-column spec row, then a huge serif statement ("The only credit card you'll ever need..."), 3 ruled feature columns, and a "Benefits & Perks" icon list.
- **Phone:** The same stack, scaled: the headline drops to about 34px, and the card (about 120px wide) lights up and sits right above a full-width black "Get started" pill and the spec row. Everything fits in one screen, which is better than desktop.
- **Score:** eye-catching 9/10, uniqueness 7/10, clarity 9/10
- **Steal for Sorelia:** Make the sun mark the lit object. A dark frame where the #ffc02e disc lights up (brightens and casts a warm haze downward) as the page loads, the thin ink band settles across it, and one huge Geist claim sits above. Then the page background turns to paper #f3f3f1 on scroll, as Robinhood does.
- **Avoid:** The serif and the card-as-hero itself. Sorelia has no card of its own to show and must not show anyone else's; the light and stage grammar transfer, the object does not.

### curve (https://www.curve.com/)
- **First impression (one line):** A cheerful clouds-and-sky hero with a two-tone bold headline; generic until the card fan below.
- **Layout:** A white bar nav, then a full-width sky photo (about 770px). A centred 2-line headline at y 230 to 400, a 2-line subhead, and a dark pill CTA at y 660. The rest is sky. The visual (a phone with a rainbow fan of cards) is below the fold. Headline and sky take 100% of the first screen.
- **The one thing that grabs you:** "Curve Pay" in red at the end of the black headline. The two-tone brand-name highlight is the only accent on the screen.
- **Visual:** A sky photo as background (soft clouds, pastel blue). Below: a phone showing a red card and transactions, in front of a fan of about 14 coloured cards (red, blue, orange, green, grey, pink), a nice "all your cards" metaphor.
- **Type:** The headline is about 64px, bold geometric sans, sentence case, slightly tight, 2 lines, black with a red #e3262f brand name. Subhead about 24px regular. No mono.
- **Colour:** Sky blue #a8d4ee, white, black, red #e3262f. 4 colours.
- **Copy:** "All your cards, one smart wallet - Curve Pay". Subhead: 10 words. CTA: "Discover Curve Pay". Proof below: "Join over 6Million customers" (sic, no space).
- **Nav and CTAs:** A white bar (5 items plus a "Get Curve Pay" dark pill). 1 hero CTA, no inputs.
- **Signs of motion:** The card fan below looks like it spreads on scroll. Nothing in the hero itself.
- **Below the hero:** The phone plus card fan, payment partner logos (Visa, Mastercard, PayPal, Huawei, Swatch), a ratings badge, then alternating rows "Make every card a currency card / rewards card / time machine" with the key phrase in red.
- **Phone:** The headline breaks to 4 lines, and the phone layout shows broken word spacing ("smartwallet", "localand"), a real bug. The cookie sheet covers the rest.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 6/10
- **Steal for Sorelia:** The fanned stack of many plain coloured cards as a metaphor for "the cards you already carry". Sorelia could do the fan with unbranded blank cards in ink, paper and sun tones, with one card sliding up out of the fan as the winner.
- **Avoid:** A brand name in red tacked onto the headline with a hyphen. It is clumsy, and the sky photo is the same one Kudos uses.

### fold (https://foldapp.com/)
- **First impression (one line):** Warm cream page, a joyful photo with a glass transaction toast, and a big plain sans headline. The closest in spirit to Sorelia's palette.
- **Layout:** A minimal top row (yellow logo tile left, 6 text links right, a black pill CTA). A 2-column hero: left, a rounded photo card about 573x512 at x 24 to 597, y 128 to 640; right, the headline at x 727, y 225 to 440, a one-line subhead and a dark pill CTA. Photo and text each take about 40% of the width. A second giant statement line starts at y 750, still in the first screen.
- **The one thing that grabs you:** The frosted transaction toast floating over the photo ("Papa Johns, $24.58, 1,461 sats"). It shows the product's output as a real moment, in context, at a glance.
- **Visual:** A photo (a person in a yellow jacket leaping in grass under a blue sky), a rounded crop with no shadow, plus a glass-blur UI toast overlay with a red merchant icon. Later sections use flat yellow panels with fine contour-line texture and the same glass toasts.
- **Type:** The headline is about 76px, medium weight, sentence case, slight negative tracking, 3 lines, warm near-black #2b2920. Subhead about 16px, 1 line. The second statement is about 48px. No mono, but the toast figures are tabular.
- **Colour:** Cream #fcf9f2 page, warm near-black #2b2920, yellow #ffde3a (logo tile and later panels), sky blue and green in the photo. Effectively 2 brand colours plus a photo.
- **Copy:** "Bank, spend, and earn bitcoin. All in one app." Subhead: 1 sentence, 15 words. CTA: "Download the app" (twice). No proof numbers in the hero; the toast amounts are illustrative.
- **Nav and CTAs:** A plain text nav, no bar, no background. 2 identical CTAs (nav plus hero), no inputs.
- **Signs of motion:** The scraped text holds digit columns ("0 1 2 3 4 5 6 7 8 9") for each toast amount, so the sats figures are rolling odometer counters. A list of toasts (Instacart, Nike, Southwest, Amazon) means the toast cycles through merchants. The blurred ghost toasts in the second screen confirm a stacked, scrolling toast carousel.
- **Below the hero:** The giant line "Banking that earns bitcoin. Simple as that.", then alternating 2-column feature rows (Debit card, Credit card, Gift cards) with yellow textured panels or a black panel of floating metal cards, each with a small caps eyebrow, a 2-line heading and a dark pill.
- **Phone:** Headline first (3 lines, about 36px), CTA, then the photo with the toast, and a second CTA. Clean and readable; the toast becomes small.
- **Score:** eye-catching 7/10, uniqueness 6/10, clarity 8/10
- **Steal for Sorelia:** The cycling glass result toast with odometer-rolling figures. For Sorelia: a toast showing a category ("Groceries", "Fuel", "Dining") and the winning card as the user's own nickname, with the rate rolling in Geist Mono, cycling every 2 to 3 seconds. No merchant names, logos or issuer art in the hero.
- **Avoid:** Real merchant names and logos in the hero toast (Papa Johns, Southwest). That is banned for Sorelia, and a stock "joy" photo would dilute its sun mark.

---

### Group synthesis

### 5 recurring patterns
1. **The card (or a wallet of cards) as the hero object.** Robinhood, Sapphire Reserve, Amex Platinum, Venture X (phone), Kudos (phone wallet of issuer cards), MaxRewards (web wallet grid), Curve (card fan), Atlas (hand plus metal card, live). Sorelia cannot show anyone's card art, so this whole category's default object is unavailable. That is an opening: the sun mark has to be the object.
2. **A proof number next to the CTA.** Kudos (500,000+, 4.8 stars), MaxRewards (950,000+), Pointhound (100K+, $4,000 for 45k), CardPointers ($750+), Curve (6 million), Amex ($3,500+), Sapphire (100,000 points). Sorelia's honest equivalents are "547 stores" and "0 bank logins". These are real, so it can use them.
3. **An inset rounded media frame.** Pointhound (photo in a 24px-margin frame), Kudos (rounded sky container), Atlas (rounded film frame in a black surround), Fold (rounded photo card), Imprint (frosted card over media). This matches Sorelia's "paper inside a dark frame" rule almost exactly.
4. **Serif for premium.** MaxRewards, Pointhound (plus italic), Sapphire Reserve, Robinhood (condensed serif). Four of the closest competitors use the move Sorelia has banned. Geist at a large size with tight tracking and generous space will stand apart from all of them.
5. **Floating UI fragments or toasts over a scene.** Fold (glass transaction toast with rolling digits), Kudos ($850 earnings chip and check-marked action cards), Imprint (frosted nav card), Pointhound (feature strip overlapping the frame). They show the product's output without a full mockup.
(Runner-up: sky photo backgrounds, in Kudos and Curve, which already look interchangeable.)

### The 3 strongest heroes and why
1. **robinhood-card (with the mainstreet-x1 frame).** One object, one light source, one number-led sentence, one CTA. The motion (the stage lighting up) is the payoff, not decoration. You know what it is in 2 seconds, and it looks like a product launch, not a bank page.
2. **atlascard.** Total restraint: a rounded cinematic frame, a story-progress bar, and a tiny mono caption. The most distinctive first screen in the group, but it scores low on clarity, which only works for an invite-only luxury card.
3. **fold.** Cream page, a warm photo, and a single glass toast that shows the reward happening (merchant, amount, rolling sats). It proves the product in context, with very little UI, in a palette close to Sorelia's.
Honest note: Amex Platinum, Venture X and Sapphire Reserve are famous and ordinary. They are compliance-heavy product pages with a card picture or stock landscape. CardPointers, Sorelia's most direct competitor, has the weakest craft (gradient text, 4 equal buttons). MaxRewards and Kudos are polished but templated. The direct-competitor bar is low.

### 3 hero concepts for Sorelia
**A. "The sun lights up" (from Robinhood's stage)**
- Idea: The Sorelia mark is the lit product. It switches on like a stage light, then the answer appears beneath it.
- Layout: A dark #141517 frame inset 16px with large radius. Centred: the sun disc (about 280px), with a huge Geist headline above (2 lines, about 88px, weight 600, tight tracking, paper-coloured). Below the disc, one line in Geist Mono: "547 STORES. NO BANK LOGIN." Then one pill CTA. On scroll the frame opens out to the paper page.
- What moves: The disc starts dim, brightens to #ffc02e and casts a soft warm haze onto a floor plane (with a faint reflection). The ink band then slides in horizontally and settles across the disc, like a card swipe. Total motion under 1.5 seconds, then still.
- Headline could say: "Know which card to use. Before you pay."

**B. "Your wallet sorts itself" (from Curve's fan, Pointhound's slider, Fold's toast)**
- Idea: A fan of the user's own unbranded cards re-sorts as the store category changes, and the winner rises.
- Layout: Paper #f3f3f1 page inside a dark frame. Left 45%: the headline (3 lines, about 72px Geist) plus a privacy line in mono. Right 55%: 5 to 6 blank cards in ink, paper, sun and greys (no issuer art, user-style nicknames only), fanned. Above them, a glass toast reads "[Category] / Use: [card nickname]" with the rate in Geist Mono. Category chips sit under the fan for touch.
- What moves: Every 2.5 seconds the category changes (Groceries, Fuel, Dining, Online). The fan reshuffles and one card slides up out of it with a sun-yellow edge. The toast figure rolls like an odometer. Tapping a chip does the same on demand. Rates must come from real card terms or be shown as the user's own entries, never invented.
- Headline could say: "The cards you already carry, ranked at every store."

**C. "Story frames" (from Atlas's frame, progress bar and mono caption)**
- Idea: Three short, flat, illustrated moments (at the till, at the pump, checking out on a phone), each ending on the same answer card. It plays like a story with a segmented progress bar.
- Layout: A dark frame with a rounded paper stage about 85% of the screen. In each scene, a big sun-and-band mark acts as the light source. A one-line Geist headline sits top-left of the stage. Below the stage, a tiny Geist Mono caps caption: "547 STORES. NO BANK LOGIN. CARDS STAY ON THIS PHONE." The segmented progress bar sits at the bottom centre of the stage (3 segments).
- What moves: The segments fill. Each scene cross-fades in, the answer chip ("Use: Everyday card") drops in, and the progress advances. Users can tap a segment to jump. Pause it on reduced-motion settings.
- Headline could say: "Which card? Sorelia already knows."

## B.2 Big fintech


Sites: stripe, mercury, ramp, brex, wise, revolut, monzo, robinhood, cashapp, chime, applecard, applepay, coinbase, plaid, moderntreasury, venmo, sofi, bilt.
Sheet caveats: cashapp and venmo lower desktop screens render mostly blank (scroll-pinned/lazy sections); chime lower screens are mostly empty dark green; revolut, monzo, coinbase, plaid, sofi, venmo, moderntreasury, cashapp have cookie banners over the hero (ignored).

---

### stripe (https://stripe.com/)
- **First impression (one line):** Clean white editorial left column fighting a loud diagonal ribbon of orange/magenta/violet light on the right.
- **Layout:** Left-aligned single column inside a thin-ruled container (~620px wide content starting x≈100). Live GDP ticker at y≈100, headline block y≈130-240, two buttons y≈270. Ribbon occupies the right ~45% and bleeds under the nav and off the top edge. Logo bar (Amazon, NVIDIA, Ford...) sits at the bottom of the first screen. Text ~55% / visual ~45%.
- **The one thing that grabs you:** The colour ribbon (animated live), but the cleverer hook is the tiny ticking figure "Global GDP running on Stripe: 1.7647...%" above the headline: a live, precise, mono-feeling number that proves scale without shouting.
- **Visual:** Abstract. Silky gradient ribbon (#ff8a1f orange, #ff3ea5 pink, #7a5cff violet) cut by fine white striations, no frame, cropped by viewport edges, soft depth from light bands.
- **Type:** Headline paragraph ~36px, regular weight (~400), sentence case, tight-normal tracking, 4 lines. Two-tone: first sentence ink #0a2540, rest slate grey-blue #5b7290. Ticker ~11px. No heavy display weight at all.
- **Colour:** White #ffffff, ink #0a2540, slate #5b7290, button violet #635bff, ribbon 3-4 hues. ~6 colours.
- **Copy:** "Financial infrastructure to grow your revenue." then a long run-on sentence as the grey half (~25 words). CTAs "Get started" and "Sign up with Google". Proof number: the live GDP percentage, plus logos.
- **Nav and CTAs:** Flat white bar, 5 menu items with chevrons, "Sign in" ghost + "Contact sales" filled violet. Hero: 2 CTAs, no input.
- **Signs of motion:** Ribbon is animated; ticker counts up continuously; floating "7 sales reps available" chat bubble.
- **Below the hero:** "Flexible solutions..." again two-tone, then a bento grid of product cards each with a mini product UI (terminal, checkout, billing, card issuing, dotted globe).
- **Phone:** Ribbon shrinks to a corner wash behind the headline; headline cuts to just the first sentence (~22px) with full-width stacked buttons. Cleaner than desktop.
- **Score:** eye-catching 7/10, uniqueness 6/10 (ribbon is widely copied now), clarity 6/10 (abstract "infrastructure").
- **Steal for Sorelia:** The two-tone headline: first clause in ink #141517, the rest in grey, so one sentence does headline and subhead in a single block. Plus a small real live figure above the headline in Geist Mono.
- **Avoid:** The long run-on grey sentence; four lines of 36px regular text read as a paragraph, not a hook.

### mercury (https://mercury.com/)
- **First impression (one line):** Black stage, a sunrise of light behind huge centred type; the calmest premium hero in the group.
- **Layout:** Fully centred. Headline at vertical centre-top (y≈110-215 of 450), subhead below, email+button pill row below that. Light arc sits directly behind the headline and fills the top 60% of the frame. FDIC disclaimer pill pinned at bottom. Text owns the screen; the "visual" is pure light.
- **The one thing that grabs you:** The slow rising arc of light behind "Radically different banking": a sunrise as a hero. It frames the headline like a halo, and motion is slow enough to feel expensive rather than busy.
- **Visual:** Abstract light: radial glow with fine god-rays, horizon-like ellipse under the headline, deep navy-black #121218 to #1b1b26. No product in the first screen. Pause button bottom right confirms it is video/animated.
- **Type:** ~80px headline (~5.5% of viewport width), medium weight, sentence case, slightly tight tracking, 2 lines, near-white #f2f0f5. Subhead ~14px, 2 lines.
- **Colour:** Near-black navy, white, periwinkle button #5266eb, faint lilac in the glow. 3-4 colours.
- **Copy:** "Radically different banking" (3 words). Subhead 2 short lines, ~16 words. CTAs "Open account" (inline with email) and "Contact sales". No number in hero; "450K+" and "$1B" come later.
- **Nav and CTAs:** Transparent bar on black, centred menu, "Log in", ghost pill "Launch demo", filled pill "Open account". Hero: email field + 2 buttons.
- **Signs of motion:** Pause control; arc rises on load (per live visit). Logo strip below has its own pause button (marquee).
- **Below the hero:** Still dark: left list of product areas (accordion), right a dark accounts UI card with balances and a cursor hovering "View". Then "Loved by 450K+..." with logo marquee and a large founder photo.
- **Phone:** Headline goes 3 lines (~44px), glow compresses but still sits behind type; email and buttons stack. Holds up very well.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 6/10 ("banking" is clear, the difference is not).
- **Steal for Sorelia:** A sunrise is Sorelia's literal mark: a #ffc02e sun disc slowly rising behind a centred headline on the dark frame, with the thin ink band crossing it as a horizon line. Slow, one motion, no product needed in frame one.
- **Avoid:** A headline that claims difference without saying what it is; Sorelia should name the job (which card to use) in the same line.

### ramp (https://ramp.com/)
- **First impression (one line):** Swiss-clean white page with a punchy headline and a dense product collage, held together by live counters.
- **Layout:** Left-aligned. Tiny ticker label at y≈70, headline y≈90-120, subhead, email+button at y≈170. Then a full-width (~655px) dotted-grid panel from y≈210 to the fold containing a collage of floating invoice/PO/auto-coding cards, a black Ramp card and charts, with a ticker strip of "AGENTS AT WORK TODAY" counters crossing it. Text ~25% of height, collage ~60%.
- **The one thing that grabs you:** The rows of small live counters (receipts processed, fields coded, expenses reviewed) in mono-ish tabular figures. They make the product feel running right now.
- **Visual:** Product UI collage: flat white document cards with thin dashed selection boxes, on a pale dotted grid; one black physical card for weight.
- **Type:** Headline ~44px, medium, sentence case, tight tracking, 1 line. Counters and labels ~8px uppercase with tracked caps; numbers in small pill boxes.
- **Colour:** White, near-black #141414, signature acid yellow-green #e4f222 buttons, pale grey #f4f4f2 panels. ~4 colours.
- **Copy:** "Time is money. Save both." (5 words, a twist on an idiom). Subhead one line ~13 words. CTAs "Get started for free" (with work email) + nav "See a demo". Numbers: live "US corporate payments processed" percentage and agent counters; "85,000" companies below.
- **Nav and CTAs:** Flat white bar; "Sign in" text, "See a demo" yellow, "Get started" black. Hero: one email field + one button.
- **Signs of motion:** Ticking counters (caret-like cut-off digits in the ticker), horizontal marquee of counters.
- **Below the hero:** "Join 85,000..." two-tone sentence, logo grid with one photo testimonial tile "3 Days Faster close", then two-tone "One platform for all of finance." bento.
- **Phone:** Headline 2 lines, collage collapses to just the black card on a grey panel plus one counter row. Simpler and nicer than desktop.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 8/10.
- **Steal for Sorelia:** Idiom-twist headline formula (short, two sentences, second sentence is the payoff) and tabular Geist Mono labels in small pill boxes for real figures like "547 stores".
- **Avoid:** Counters as decoration; Sorelia has no live transaction feed and must not invent ticking numbers.

### brex (https://www.brex.com/)
- **First impression (one line):** Competent, generic SaaS: big black headline left, 3D render of card and phone on a white plinth right.
- **Layout:** Two-column split. Headline block left at y≈190-370 (x 36-330), product render right occupying ~50% width, cropped by the right edge and the fold. Announcement bar on top.
- **The one thing that grabs you:** The angled render of a black card and phone resting on a soft white surface with thin orange lines; it gives physical presence, but it is the standard fintech still life.
- **Visual:** 3D physical object + product UI: matte black card, phone with app UI, warm peach shadowing, thin orange route lines on the plinth.
- **Type:** ~38px headline, semibold, sentence case, tight tracking, 2 lines. Subhead 2 short lines.
- **Colour:** White to warm blush #f7ece8 gradient, black, Brex orange #ff5b1f. 3-4 colours.
- **Copy:** "Finance built for speed and control." (6 words). Subhead ~12 words with "120+ countries" as proof. CTAs "Apply now" (with work email), "See Brex in action" (video link).
- **Nav and CTAs:** Black announcement bar, white nav bar with orange "Apply now". Hero: email + button + text link.
- **Signs of motion:** "See Brex in action" play icon; nothing else visible.
- **Below the hero:** "Trusted by 35,000+" logo wall, then "The card is just the start." 5-column product cards, then three warm portrait photos by company stage.
- **Phone:** Stacked, render cropped to a thin strip below CTAs; fine but forgettable.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 7/10.
- **Steal for Sorelia:** Nothing distinctive; the only takeaway is the restraint of a single orange accent, which Sorelia already has with sun yellow.
- **Avoid:** The card-plus-phone-on-a-plinth still life; it is the default fintech hero and would make Sorelia look like a card issuer.

### wise (https://wise.com/us/)
- **First impression (one line):** Loud lime green, shouting all-caps condensed type, and a working calculator right in the hero.
- **Layout:** Centred. Headline y≈90-165, subhead 3 lines, one "Sign up" button y≈245, then the live transfer calculator card (≈260px wide) starting y≈285 and running below the fold. Flag row with an arrow pill below the calculator.
- **The one thing that grabs you:** The real calculator: "You send exactly 1,000.00 / Recipient gets 922.27", fees, arrival time. You can use the product before you sign up. Massive bold figures in the card.
- **Visual:** Product UI as the hero object: a white rounded card with a dark green textured header ("SEND SECURELY TO 140+ COUNTRIES"), big tabular numbers, country selector.
- **Type:** Headline ~56px heavy condensed display (Wise Sans), ALL CAPS, very tight leading and tracking, 2 lines, dark forest green #163300. Calculator figures ~28px heavy. Body ~13px.
- **Colour:** Lime #9fe870, forest green #163300, white card, flag colours. Effectively 3 + flags.
- **Copy:** "The fast way to send money abroad" (7 words, plain benefit). Subhead ~30 words with "under 20 seconds" and "140+ countries" as proof. CTA "Sign up", in-card "Send money".
- **Nav and CTAs:** Flat bar on lime, dark pill "Sign up". Hero: 1 CTA + calculator inputs (amount, currency, country).
- **Signs of motion:** Arrow pill in the flag row suggests a carousel of destinations; calculator recalculates live.
- **Below the hero:** Three icon+text value props, then a big lifestyle photo with a floating "Received 1,030.95" notification pill overlaid.
- **Phone:** Headline 3 lines, calculator starts just above the fold; app-store rating chip "4.8" added on top. Works well.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 10/10.
- **Steal for Sorelia:** Put the working tool in the hero: a single "Where are you paying?" field (store category or a typed store) that returns "Use: [your card nickname]" from the user's own wallet, with the result in big Geist Mono. The product demo is the headline proof.
- **Avoid:** All-caps condensed shouting; with Archivo Expanded reserved for the wordmark, Sorelia's headline should stay Geist sentence case.

### revolut (https://www.revolut.com/en-US/)
- **First impression (one line):** Fashion-campaign portrait against blue sky with a glass phone outline and balance floating over her.
- **Layout:** Headline top-left (x 110, y 60-150) over the photo, subhead and "Download the app" below. Model photo fills the full frame, centred; a translucent phone-shaped outline frames her face with "$6,012" balance and a "Salary +$2,550" notification card. Photo 100%, text overlaid ~35% width.
- **The one thing that grabs you:** The person "inside" a phone outline: UI overlaid on a real human, mixing editorial photo with product.
- **Visual:** Photo (sky-blue backdrop #4d7fb5, beige jacket), glassmorphic phone frame and UI chips; shallow depth, flat daylight.
- **Type:** ~44px headline, medium, sentence case, 2 lines. In the still it renders pale grey-blue (mid fade-in), so headline is animated in.
- **Colour:** Sky blue, white, grey, black pill. 3-4 colours plus skin tones.
- **Copy:** "Change the way you money" (grammar-bending, 5 words). Subhead ~25 words. CTA "Download the app". Number: "$6,012" in the UI as illustration.
- **Nav and CTAs:** Transparent bar over photo, "Log in" ghost, "Sign up" black pill. Hero: 1 CTA.
- **Signs of motion:** Half-faded headline, overlay chips likely animate in sequence.
- **Below the hero:** Full-bleed dark 3D render of four metal cards in a tray, then a full-bleed sunset hiker silhouette. Cinematic chapter-by-chapter scrolling.
- **Phone:** Same composition cropped tight; headline over face area, text gets hard to read on busy photo.
- **Score:** eye-catching 7/10, uniqueness 5/10, clarity 5/10.
- **Steal for Sorelia:** Floating UI chips over a scene: a single small Sorelia result chip ("Best card here" + card nickname) floating over a plain paper background, animated in after the headline.
- **Avoid:** Model photography and fake-looking balances; they say lifestyle bank, not tool.

### monzo (https://monzo.com/)
- **First impression (one line):** Warm, real-life photo of a hand paying with a coral-card phone over fruit, inside a big rounded inset frame.
- **Layout:** Inset rounded card (radius ~32px, ~24px margins) filling the first screen below a grey nav. Headline left at y≈230-290, subhead and button below. Photo fills the card; phone with coral card upper centre-right; trust badges (Which?, FSCS) bottom right.
- **The one thing that grabs you:** Hot Coral #ff4f40 on the phone screen among real peaches: the brand colour planted in a real-world scene.
- **Visual:** Photo of a real moment (contactless payment at a market), warm tones, shallow depth of field, dark vignette behind text.
- **Type:** ~32px headline, heavy/extra-bold, sentence case, white, 2 lines.
- **Colour:** Coral, warm browns/oranges, white type, navy #112231 buttons. ~4 + photo.
- **Copy:** "Spend your money on life, not your life on money" (chiasmus, 10 words). Subhead 2 lines naming features (Pots, savings). CTA "Open a free Monzo account".
- **Nav and CTAs:** Pale grey bar, small segmented Personal/Business, navy "Sign up" pill. Hero: 1 CTA.
- **Signs of motion:** None obvious; carousel arrows in the next section.
- **Below the hero:** "Get the most out of Monzo" horizontal carousel of product tiles (photo and coral blocks), then "Quit the app juggling act" with rounded feature slides.
- **Phone:** Headline over a darker crop, mostly hidden by cookie banner; inset frame becomes full-bleed.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 6/10.
- **Steal for Sorelia:** The inset rounded frame: the hero lives in a paper-coloured card inset from a dark outer frame, which matches Sorelia's "sunlit paper + dark frame" rule.
- **Avoid:** Chiasmus headlines; clever but says nothing about the job.

### robinhood (https://robinhood.com/us/en/)
- **First impression (one line):** Near-black void with a big centred serif headline and one neon button; quiet to the point of empty.
- **Layout:** Centred. Neon promo bar under nav. Headline y≈105-215, subhead 2 lines, one button y≈280. The rest of the 1440x900 frame is flat dark #110e08. On phone, a moody photo of a person in a hazy concrete space sits behind text (video, likely also on desktop after load).
- **The one thing that grabs you:** The contrast of chartreuse #ccff00 button against brown-black; on desktop nothing else is there.
- **Visual:** In the still, none (likely a background video not yet painted on desktop). Phone shows a desaturated cinematic photo.
- **Type:** ~56px serif (their Martina-style display), regular, sentence case, 2 lines, centred.
- **Colour:** Brown-black, white, chartreuse. 3 colours.
- **Copy:** "Trade all in one place" (5 words). Subhead ~22 words listing asset types, "as little as $1". CTA "Get started".
- **Nav and CTAs:** Black bar, many menu items, outline "Log in" and filled chartreuse "Sign up". Hero: 1 CTA.
- **Signs of motion:** Phone frame shows video still (blurred figure), desktop blank background suggests video loading. A small ring icon on phone suggests a loader/play.
- **Below the hero:** Chapters of full-bleed product renders: a trading monitor on a ledge at dusk, then a chrome chain on powder blue for crypto. Strong art direction, weak hero.
- **Phone:** Better than desktop because the video/photo shows.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 6/10.
- **Steal for Sorelia:** The one-colour-button discipline: a single sun-yellow CTA as the only saturated thing in a dark frame.
- **Avoid:** Serif display type (banned) and a hero that depends on a video to have any content at all.

### cashapp (https://cash.app/)
- **First impression (one line):** White page, a tall phone dead centre showing a big balance, headline small on the left, body copy floating on the right.
- **Layout:** Three columns around a central phone: headline left (x 10-190, y≈245-295), phone centre (≈220px wide, cropped by the fold), subhead + green button right (x≈540). Lower desktop screens are blank (scroll-pinned sequence did not render).
- **The one thing that grabs you:** "$789.13" in huge bold figures on the phone; the number is the image.
- **Visual:** Product UI in a phone frame, no hand, soft drop shadow, camo-pattern card header, white app UI.
- **Type:** ~30px headline, regular/medium, sentence case, 2 lines; phone balance ~32px bold. Very small nav.
- **Colour:** White, black, Cash green #00d64f. 3 colours.
- **Copy:** "The way money should work" (5 words). Subhead ~25 words. CTA "Get started". Number "$789.13" as UI illustration.
- **Nav and CTAs:** No menu bar, just logo left and three pill buttons right (Sign up, Log in, hamburger). Hero: 1 CTA.
- **Signs of motion:** Blank space below hero and short page height (1440) = scroll-jacked pinned phone animation where the phone UI changes as you scroll.
- **Below the hero:** Not captured (pinned scroll). Text shows Green status, Card, Borrow sections.
- **Phone:** Headline on top, phone below, sticky "Download Cash App" black bar at the bottom. Clean.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 5/10.
- **Steal for Sorelia:** Centre phone with the scroll driving the UI inside it: as you scroll, the phone shows store, then the card ranking, then the winner. One object, the story changes inside it.
- **Avoid:** Splitting headline and subhead to opposite sides of the phone; the eye has to cross the object to read one message.

### chime (https://www.chime.com/)
- **First impression (one line):** Dark green, huge bold claim with registered mark, phone + card render on the right; loud mass-market bank.
- **Layout:** Two columns. Headline left at y≈85-200 (~45% width), 3 green-check bullets, email+button, disclaimer. Phone and silver Visa card render right, plus a floating "5% CASH BACK" badge. Award/rating strip along the bottom.
- **The one thing that grabs you:** The sheer size of "America's #1 Choice for Banking®" (~44px extra-bold, 3 lines).
- **Visual:** 3D phone with app UI tilted, metallic card behind it, soft glow on dark green.
- **Type:** Very heavy geometric display, sentence/title case, 3 lines, white on #0b4d32.
- **Colour:** Deep green gradient, white, mint button #1ec677. 3-4 colours.
- **Copy:** Superlative claim "America's #1 Choice for Banking®" with "#1 ranking based on Chime survey" disclaimer. Three bullets with "5% cash back", "4.00% APY". CTA "Get started" + email.
- **Nav and CTAs:** Minimal: hamburger, logo, green "Get started", "Log in". Hero: email + button.
- **Signs of motion:** Next section's feature list has faded grey items (5% Cash Back, Grow Credit...) = auto-advancing tab list.
- **Below the hero:** Dark tabbed feature section with a photo of a phone at a restaurant table and a floating ATM card; lower area renders empty.
- **Phone:** Stacked, phone render shrinks to a thumbnail; bullets and button remain. OK.
- **Score:** eye-catching 6/10, uniqueness 3/10, clarity 7/10.
- **Steal for Sorelia:** The auto-advancing faded list (active item ink, the rest grey) as a way to cycle through store categories in a headline.
- **Avoid:** Survey-based superlatives with asterisks; exactly the "made-up number" feel Sorelia must avoid.

### applecard (https://www.apple.com/apple-card/)
- **First impression (one line):** One huge bold two-line claim, then the card itself on a pastel gradient; maximum confidence, minimum words.
- **Layout:** Centred. Small product lockup "Card" y≈110, headline y≈130-220 (~470px wide block), one dark pill "Apply now", then an iPhone rising from the bottom edge showing the iridescent card, cropped at the fold. Live: opens on plain light grey with only the claim, the phone and gradient arrive on scroll.
- **The one thing that grabs you:** The headline's scale and finality: two sentences, each a full stop, ~50px heavy SF Pro.
- **Visual:** Physical object in UI: iPhone frame with the card render inside, on a soft pink/orange/yellow/violet mesh gradient echoing the card's iridescence.
- **Type:** ~50px (desktop), bold, sentence case, tight tracking, 2 lines, ink #1d1d1f. Later "No fees." in huge gradient-filled type.
- **Colour:** Light grey #f5f5f7 at load, then pastel mesh (pink #f7a3e6, peach #ffcf8a, lilac #c9a3ff). Ink + gradient.
- **Copy:** "The simplicity of Apple. In a credit card." (8 words, two-sentence formula: quality, then category). No subhead in hero. CTA "Apply now". No numbers.
- **Nav and CTAs:** Apple global bar + sticky local product bar with a small black "Apply now" pill. Hero: 1 CTA.
- **Signs of motion:** Gradient and phone animate in on scroll (per live visit); scroll-linked reveal.
- **Below the hero:** Large centred manifesto paragraph (~16px bold-ish, 8 lines), then rounded white tiles: "Created by Apple. Powered by iPhone." with the app UI and a white titanium card, "No fees." gradient text.
- **Phone:** Headline 3 lines, phone peeks at the bottom. Very consistent.
- **Score:** eye-catching 8/10, uniqueness 6/10, clarity 9/10.
- **Steal for Sorelia:** Staged reveal: frame one is only the claim on paper #f3f3f1; the visual (the sun mark, then the app) arrives on scroll. Two-sentence formula: "[What it is]. [What it does]."
- **Avoid:** Leaning on brand equity; "The simplicity of Apple" only works because it is Apple. Sorelia's line must carry meaning without a famous name.

### applepay (https://www.apple.com/apple-pay/)
- **First impression (one line):** A hand holding a phone with a card being added, framed by concentric neon green/blue arches.
- **Layout:** Centred. "Pay" lockup y≈90, one-line headline y≈115, blue pill button, then the phone in a hand (centre, ~200px wide) inside layered arch shapes rising from the fold. Text ~25%, visual ~60%.
- **The one thing that grabs you:** The bold concentric arches (green #5ef59a, blue #0a84ff, cyan) like a tap/contactless signal around the phone; flat, graphic, instantly ownable.
- **Visual:** Photo of a hand + phone UI ("Done" check), with flat graphic arches behind. Card shown on screen changes (Amex on desktop, a different issuer on phone) = cycling video.
- **Type:** ~38px semibold, sentence case, 1 line. Later "Protection you can bank on." with a two-colour split (ink + Apple blue).
- **Colour:** Light grey #f5f5f7, mint, Apple blue, ink. 4 colours.
- **Copy:** "Your cards. Secured on iPhone." (5 words, possessive "your cards" first). No subhead in frame. CTA "Add a card to Apple Wallet".
- **Nav and CTAs:** Apple global bar + a slim local bar with an icon and "Add a card to Apple Wallet." link. Hero: 1 CTA.
- **Signs of motion:** Pause button top right of hero = video loop; the card in the phone swaps between issuers.
- **Below the hero:** Centred explanatory paragraph with inline contactless glyph, then "Get started with Apple Pay." horizontal carousel of how-to video tiles with flat blue line icons.
- **Phone:** Arches fill the width and become even stronger; the best phone hero in the group.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 9/10.
- **Steal for Sorelia:** "Your cards." as the opening possessive: the hero is about cards you already own. Also flat concentric shapes in one accent: the sun disc with thin ink rings/rays behind a phone is a direct, on-brand analogue.
- **Avoid:** Showing real issuers' card art in the phone; banned for Sorelia. Use blank tinted cards with user nicknames.

### coinbase (https://www.coinbase.com/)
- **First impression (one line):** Tidy blue-and-white split: phone with a rising chart in a blue rounded box left, headline and email signup right.
- **Layout:** Two columns, visual left. Blue rounded panel (≈330x330, radius ~32px) at x 16-348 with an app UI showing "$33,683.80" and a line chart. Headline right at x≈372, y≈175-250, subhead, email+button. Promo bar on top.
- **The one thing that grabs you:** The upward chart in the UI, a classic aspirational line.
- **Visual:** Product UI cropped in a gradient panel (#0052ff to #0a1fbf), no device chrome beyond the phone outline, crop at bottom.
- **Type:** ~34px regular (Coinbase Display), sentence case, 3 lines, black. Light weight makes it elegant but low energy.
- **Colour:** White, Coinbase blue #0052ff, black, green chart deltas. 3-4 colours.
- **Copy:** "The trusted financial account for you and your agents" (9 words). Subhead 1 line. CTA "Sign up" + email (placeholder "satoshi@nakamoto.com" is a nice in-joke). "$2,000" promo.
- **Nav and CTAs:** White bar, 6 audience items, grey "Sign in" pill, blue "Sign up" pill, round icon buttons. Hero: email + 1 button.
- **Signs of motion:** Next section has carousel dots and a pause button (auto-playing slider).
- **Below the hero:** Dark rounded carousel slide "Trade stocks around the clock" with a stocks list UI, then a big black price-table card.
- **Phone:** Headline top, form, then the blue panel below; standard.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 6/10.
- **Steal for Sorelia:** A witty placeholder inside the input; Sorelia's store field could carry a plain helpful placeholder that teaches the use ("Where are you paying?").
- **Avoid:** Visual-left, text-right on desktop; on a phone-first product the text should lead.

### plaid (https://plaid.com/)
- **First impression (one line):** Engraved banknote portrait of Franklin in teal/blue line art, holding a phone, with a neon green gradient headline.
- **Layout:** Floating pill nav inset at top. Headline left (x 48-490, y≈145-220), subhead, two buttons. Engraved portrait fills the right ~60% and bleeds under text. Customer logos row along bottom with a holographic gradient bar.
- **The one thing that grabs you:** The banknote-engraving illustration style (fine guilloche lines) applied to a modern scene: money's own visual language, remixed.
- **Visual:** Illustration: line-engraved portrait in cyan/teal on a blue field, with a phone and peace sign, holographic stripe. Flat, no depth, very detailed.
- **Type:** ~44px, regular, sentence case, 2 lines, gradient fill lime-to-teal #b7f06a to #4fd1c5. Subhead 2 lines white.
- **Colour:** Blue #1f6bd6 to teal, lime/teal gradient, black and white buttons, holographic. ~6 colours.
- **Copy:** "Turn data into revolutionary financial products" (6 words). Subhead ~18 words. CTAs "Talk with our team", "Start building".
- **Nav and CTAs:** Floating inset pill bar (rounded ~24px, translucent), outline "Log in", black "Contact sales". Hero: 2 CTAs.
- **Signs of motion:** Holographic bar and engraving likely shimmer; logo row looks like a marquee.
- **Below the hero:** Two-tone "Powered by the largest financial network." then a pale blue bento with product mock UIs (LEND score dial "1863").
- **Phone:** Portrait moves above the headline and becomes the poster; works.
- **Score:** eye-catching 8/10, uniqueness 8/10, clarity 5/10.
- **Steal for Sorelia:** Guilloche/engraved line texture as a background pattern: fine concentric lines radiating from the sun disc, drawn in ink on paper, like a banknote security pattern. Money-coded without showing any card.
- **Avoid:** Gradient-filled headline text and a real historical face; both off-brand and the face is noise.

### moderntreasury (https://www.moderntreasury.com/)
- **First impression (one line):** Dev-tool clean: centred black headline over a faint grid, with a node diagram of payment rails in mono labels.
- **Layout:** Centred. Headline y≈80-150, subhead 2 lines, two buttons y≈210. Below, a hub-and-spoke diagram: black logo square in the middle connected by thin lines to mint-tinted mono labels (FEDNOW, RTP, ACH, WIRE, STABLECOINS, CHECKS, PUSH-TO-CARD). Logo row near the fold.
- **The one thing that grabs you:** The mono-labelled network diagram: it explains "one API, many rails" in a glance.
- **Visual:** Abstract diagram: thin grey lines, small mint #d7efe3 label chips, faint grid background lines.
- **Type:** ~42px regular, Title Case, 2 lines, black. Labels in monospace uppercase ~8px.
- **Colour:** White, black, mint, brand green #1f7a4c. 3-4 colours.
- **Copy:** "Build Products That Move Money" (5 words, imperative). Subhead ~25 words. CTAs "Talk to us →", "Start building →". Numbers later: "$700 Billion", "99.99%".
- **Nav and CTAs:** Flat bar, outline "Log in", outline "Start building", black "Talk to us". Hero: 2 CTAs.
- **Signs of motion:** Diagram lines likely animate (pulses along paths).
- **Below the hero:** "Build with Modern Treasury" four warm-grey cards with mini UIs, then a big stat row.
- **Phone:** Headline 3 lines, diagram crops to two labels; loses its point.
- **Score:** eye-catching 5/10, uniqueness 6/10, clarity 7/10.
- **Steal for Sorelia:** Mono-labelled diagram: one store in the middle, thin ink lines out to the user's cards with their reward rate labels in Geist Mono, the winning line drawn in sun yellow.
- **Avoid:** Title Case headline; reads corporate. Keep sentence case.

### venmo (https://venmo.com/)
- **First impression (one line):** Big friendly blue rounded panel, short centred headline, a QR code as the CTA, then a candid party photo.
- **Layout:** Inset rounded panel (#3d95ce-ish sky blue #4ab1ff, radius ~24px) fills the first screen. Centred headline y≈90, subhead, "Download the Venmo app" label and QR code (~60px). Below, a wide rounded photo of friends (≈565px) from y≈295 bleeding below the fold. Lower screens blank (lazy).
- **The one thing that grabs you:** The QR code as the main CTA on desktop: honest about being an app, gets you to your phone in one step.
- **Visual:** Photo: candid, flash-lit, friends with food and drinks; on phone, a hand tapping a pink card at a terminal with a "You paid 5th St. Cafe" chip.
- **Type:** ~38px bold, sentence case, 1 line, black.
- **Colour:** Sky blue, black, white, photo colours. 3 + photo.
- **Copy:** "Venmo everything" (brand-as-verb, 2 words). Subhead 1 line. CTA "Download the Venmo app" (QR on desktop, button on phone).
- **Nav and CTAs:** White bar, grey "Log in" and black "Sign up" pills. Hero: QR + nothing else.
- **Signs of motion:** Photo panel likely video; lower sections lazy-load (blank in still).
- **Below the hero:** "Send it. Split it." then "More ways to pay" tabbed Debit/Credit/Checkout.
- **Phone:** Swaps QR for a black "Download Venmo" button and a product-in-use photo. Smart device-aware adaptation.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 6/10.
- **Steal for Sorelia:** Device-aware CTA: on desktop show a QR (Sorelia is phone-first), on phone show the install button. Small, real, useful.
- **Avoid:** Lifestyle party photography; it says nothing about the product.

### sofi (https://www.sofi.com/)
- **First impression (one line):** Busy teal promo carousel with a 3D ATM, plus a wall of product tiles; a bank homepage, not a hero.
- **Layout:** Left headline (x 55, y≈100-170) with "NEW BENEFIT" eyebrow and button; 3D ATM render right with brand sparkle shapes; carousel controls; then two rows of ten product tiles inside the first screen.
- **The one thing that grabs you:** Nothing single; the 3D ATM is cute but competes with ten tiles.
- **Visual:** 3D render (glossy ATM, purple/teal), plus small illustrated tiles.
- **Type:** ~30px heavy, sentence case, 2 lines, white with an asterisk.
- **Colour:** Teal #00a3c8, navy #201747, white, magenta/yellow accents. ~6 colours.
- **Copy:** "Say goodbye to ATM fees with SoFi Plus.*" (8 words, promo). Long legal fine print under button. CTA "Get SoFi Plus". "17.1M members" below.
- **Nav and CTAs:** Three-tier: audience tabs, main bar with 10 items, outline + filled buttons. Hero: 1 CTA + 10 tile links.
- **Signs of motion:** Pause/prev/next carousel controls (rotating promos).
- **Below the hero:** "Why do 17.1M members love SoFi?" three 3D illustrations, then a mortgage rate table.
- **Phone:** Headline and ATM shrink side by side, tiles become a list, app install banner. Cluttered.
- **Score:** eye-catching 4/10, uniqueness 3/10, clarity 4/10.
- **Steal for Sorelia:** Nothing; this is a menu, and the takeaway is the negative one below.
- **Avoid:** Rotating promo carousel as hero; Sorelia does one thing and the hero should show one thing.

### bilt (https://www.biltrewards.com/)
- **First impression (one line):** Quiet centred headline over a faint street-map texture, with a moving belt of rounded photo cards with sticker badges.
- **Layout:** Centred headline y≈125, 4-line subhead, small black "Join now" pill y≈215. From y≈245 a full-width horizontal row of tall rounded photo cards (≈140x200) runs off both edges, middle card raised, each with a stamp-like sticker (TRAVEL, DINING, EXPERIENCES). Map texture behind the top half.
- **The one thing that grabs you:** The auto-scrolling card belt with die-cut sticker badges: rewards shown as places and moments, in motion.
- **Visual:** Photos in rounded portrait frames (lifestyle, neighbourhood), stickers in muted orange/blue, faint teal map lines #d9ecee.
- **Type:** ~24px medium (small for a hero), sentence case, 1 line, black. Phone shows clipped "et more out of you" = mask/slide-in text reveal.
- **Colour:** White, black, faint teal map, photo colours. 2 + photos.
- **Copy:** "Get more out of your home." (6 words). Subhead ~35 words, long. CTA "Join now".
- **Nav and CTAs:** Navy announcement bar, white bar with wordmark left, 4 centred items, black "Sign up / Log in" pill. Hero: 1 CTA.
- **Signs of motion:** Belt is a marquee (text confirms arrow keys and space to pause); headline reveal mid-animation on phone.
- **Below the hero:** "Rewards in and around your home" three photo cards, then a pill CTA with tiny Bilt card stack.
- **Phone:** Headline 2 lines, belt shows two cards. The motion belt carries it.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 5/10.
- **Steal for Sorelia:** A slow horizontal belt of store-category tiles (Groceries, Gas, Dining, Travel...) under the headline, each with a small Geist Mono result tag, pausable. Shows breadth (547 stores) without naming any store.
- **Avoid:** A 24px headline with a 35-word subhead; the belt does the work while the headline is too timid.

---

### Group synthesis

### 5 recurring patterns
1. **Email field + button inline in the hero** as the primary CTA: mercury, ramp, brex, chime, coinbase. It is the fintech default; it signals "sign up now" more than "understand this". For an app with no account, it is the wrong pattern.
2. **Phone or card as a 3D still life on a soft surface**: brex, chime, revolut (cards tray below), sofi (ATM), applecard, cashapp, coinbase. The most overused visual in the group; it reads as "card issuer / bank".
3. **Numbers as proof, often ticking**: stripe (live GDP %), ramp (live counters), wise (calculator figures), cashapp ($789.13), chime (5%, 4.00% APY), moderntreasury ($700 Billion). The best uses are live or real (stripe, wise); the worst are survey superlatives (chime "#1").
4. **Two-tone headlines (ink clause + grey clause)**: stripe, ramp, plaid (section heads), applepay ("you can bank on." in blue). A cheap, elegant way to merge headline and subhead.
5. **Centred short headline over a single atmospheric field**: mercury (sunrise light), robinhood (dark void), applecard (grey then gradient), applepay (arches), venmo (blue panel), moderntreasury (grid), bilt (map). The best heroes in this group do one thing behind one line.

Honest calls: brex, coinbase, sofi and chime are ordinary; robinhood's desktop hero is close to empty without its video; stripe is famous mostly for the ribbon, while its headline block is actually a heavy grey paragraph.

### 3 strongest heroes and why
1. **wise**: the product is the hero. A working calculator with huge figures answers "what does it do" in two seconds and proves speed and price with real output, not claims. Clarity 10.
2. **mercury**: one slow motion (a sunrise of light) behind one short line on black. It feels premium because nothing else moves and nothing else competes. Its rising-light motif maps almost literally onto Sorelia's sun mark.
3. **applepay** (with applecard close behind): a five-word line that starts with "Your cards.", one flat graphic shape system (concentric arches) around a phone, one CTA. On phone it is even better. Applecard adds the lesson of a staged reveal: claim first, visual on scroll.

### 3 hero concepts for Sorelia
1. **Sunrise picker**
   - Idea: the Mercury sunrise meets the Wise calculator. The sun mark rises; when it settles, it becomes the answer.
   - Layout: dark frame #141517 with an inset paper card #f3f3f1 (Monzo-style inset). Centred Geist headline, two-tone. Below it a single wide field "Where are you paying?" with a store-category chip row. Behind the headline, the #ffc02e disc rises from below the field line, the thin ink band settling across it as a horizon.
   - What moves: disc rises once on load (1.5-2s, ease-out). Typing or tapping a category drops a result line in Geist Mono under the field: "Use: Blue card" (the user's own nickname; on the landing page, a neutral placeholder nickname, no rates invented).
   - Headline: "Every store has a best card. Sorelia knows which." (first sentence ink, second grey).
2. **One store, all your cards (rail diagram)**
   - Idea: Modern Treasury's mono diagram turned into Sorelia's decision: one store in the middle, lines out to your cards, the winner lights up in sun yellow.
   - Layout: left-aligned headline and short subhead top-left on paper; right or below, a hub diagram: centre node is a generic store glyph, 3-4 thin ink lines out to blank tinted cards (no art, nickname labels in Geist Mono like "CARD 1", "CARD 2"). Phone version stacks diagram under the headline.
   - What moves: lines draw in one after another; the winning line turns #ffc02e and its card slides up a few px; then the store label cycles to the next category and the winner changes.
   - Headline: "Your cards already pay you. Use the right one." Subhead: "547 stores. No bank login. Cards stay on your phone."
3. **Category belt under a big claim**
   - Idea: Apple Card's single huge claim, plus Bilt's moving belt as proof of breadth, without naming any company.
   - Layout: frame one is only a very large Geist bold headline, centred on paper, the sun mark small above it as the lockup. Below, a slow full-width belt of rounded category tiles (Groceries, Gas, Dining, Travel, Pharmacy...) each tagged in Geist Mono "BEST CARD: ..." with a sun-yellow dot. Device-aware CTA: QR on desktop, "Get the app" on phone (Venmo).
   - What moves: the belt drifts left continuously (pausable, respects reduced motion); on scroll, a phone rises from below showing the same answer in the app UI (Apple Card reveal).
   - Headline: "The right card, every time you pay."

## B.3 Consumer money apps


Sites: copilot, monarch, rocketmoney, wealthfront, public, klarna, affirm, nubank, n26, up, albert, cleo, dave, lemonade, lunchmoney, origin, range, fey.
Capture caveats: n26 and up captured only one screen (page height 900, scroll-jacked or consent-blocked); n26 first screen is dimmed under a consent modal; cleo's first screen is half-covered by Cookiebot and its second screen is an empty scroll-animation stage; fey is a farewell page. Cookie banners otherwise ignored.

---

### copilot (https://copilot.money/)
- **First impression (one line):** Clean, Apple-adjacent, competent and forgettable: centered headline over a centered iPhone on a pale blue haze.
- **Layout:** Single centered column, max ~460px text width. Pill tag "New · Copilot for Households" at y~75, H1 at y~115, subhead, three proof chips, one CTA at y~232; iPhone mock (~190px wide at sheet scale, ~380px real) starts at y~270 and runs into the second screen. Text takes the top ~30%, phone the bottom ~70% and spills over the fold.
- **The one thing that grabs you:** The phone, mostly because it's the only object. The budget ring row (emoji in red/orange/green rings) is the most characterful UI detail, but it sits below the fold.
- **Visual:** Product UI in a realistic iPhone frame, front-on, no tilt, soft drop shadow, cropped by the fold. Background: radial blue blur blobs (#dbe8fb to white).
- **Type:** H1 ~44px real (~3% of viewport width), medium weight, sentence case, slight negative tracking, one line on desktop, two on phone. Navy ink (#1d2f53). No mono, no two-tone.
- **Colour:** White to pale blue #e7effc gradient, accent blue #3f7bf0 (CTA). Three colours in the first screen plus small red/green in the UI.
- **Copy:** "Your money finally has a copilot." Pun on the brand name. Subhead ~20 words. CTA "Get started". Proof chips: Apple Design Awards Finalist, platforms, "4.8 stars, 31,000+ ratings".
- **Nav and CTAs:** Thin top bar, links centred, ghost "Log in" pill + filled blue "Get started" pill. Two CTAs in nav, one in hero. No input.
- **Signs of motion:** Phone overlapping the fold implies scroll-linked rise; logo row is a marquee (cut-off icons at both edges); floating AI chip on phone view suggests animated cards.
- **Below the hero:** Bank-logo marquee "Works with 16,000+ institutions", then "Meet your money assistant." with big pastel gradient panels (blue/pink/peach), each holding one floating UI card.
- **Phone:** Same stack scaled down; headline wraps to two lines; phone mock gets ~40% of screen and a floating recommendation card pokes out left. Works fine, nothing gained.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 7/10
- **Steal for Sorelia:** The row of small proof chips under the subhead (here: "547 stores", "No bank login", "Cards stay on your phone"), rendered as Geist Mono chips on #f3f3f1. Real facts, not ratings.
- **Avoid:** Bank logo marquee directly under the hero; Sorelia's rules ban other companies' names in the hero and a logo wall would read as card art by the back door.

### monarch (https://www.monarchmoney.com/)
- **First impression (one line):** Warm lifestyle ad: golden-hour photo of a woman smiling at her phone with glassy budget cards floating around her.
- **Layout:** Full-bleed photo (100% of first screen under a 20px orange promo bar and an inset white nav card). Headline sits in a frosted white card bottom-left (~290x100px sheet scale, ~580x200 real); two glass UI cards float top-left and mid-right over the photo.
- **The one thing that grabs you:** The face and warm light. It works emotionally, but the product is reduced to two decorative stat cards.
- **Visual:** Stock-style lifestyle photo, shallow depth of field, warm backlight. Floating dark-glass cards with ring progress, white text, green numbers.
- **Type:** H1 ~32px real in a serif (Monarch's brand serif), regular weight, sentence case, one line. Small sans subhead. Below-fold eyebrow in orange monospace caps ("WHAT IS MONARCH?").
- **Colour:** Photo browns/ambers, accent orange #ff692d (promo bar, CTA, nav "Sign up"), cream #f7f1e3 below the fold. Four or five colours.
- **Copy:** "The modern way to manage money". Subhead ~15 words. CTA "Unlock better money habits". No number in the hero itself; the strip below has "4.9 stars, 100,000+ reviews" and WSJ/Forbes/CNBC laurels.
- **Nav and CTAs:** Inset floating white rounded bar with outline "Sign in" + orange "Sign up"; promo bar above. Three CTAs visible. No input.
- **Signs of motion:** Floating cards likely parallax or count up (ring icons half drawn). Probably a video background.
- **Below the hero:** Laurel award strip, then cream section with serif H2 "Your home base for money clarity" and a full desktop screenshot of a Sankey cash-flow report, then a four-quadrant feature grid around a phone mock.
- **Phone:** Photo crops to the face; headline card and cookie banner collide; headline is barely visible. Worse than desktop.
- **Score:** eye-catching 7/10, uniqueness 4/10, clarity 5/10
- **Steal for Sorelia:** Floating real UI cards anchored to a moment of use (here a person; for Sorelia, a single "use this card here" result card floating at a storefront scene drawn in flat shapes, no photo of a person needed).
- **Avoid:** Serif headline and stock lifestyle photo; both are off-brand for Sorelia (serifs are banned) and the photo carries the page while the product is decoration.

### rocketmoney (https://www.rocketmoney.com/)
- **First impression (one line):** Tidy, generic fintech card: headline left, red phone right, inside a big rounded grey panel.
- **Layout:** Hero is a rounded (~24px) #f1f1f1 panel inset 40px from edges, ~640x260 at sheet scale (~1280x520 real). Text column left 45%, phone mock right, cropped by the panel bottom. A QR code card overlaps the phone's lower right.
- **The one thing that grabs you:** The QR card, oddly. It's the only thing breaking the frame. The red phone header (#e5324b) helps a little.
- **Visual:** Product UI in iPhone frame, front-on, cropped at the bottom of the panel; floating white QR card with shadow.
- **Type:** H1 ~48px real, medium weight, sentence case, tight tracking, two lines, near-black. No mono.
- **Colour:** White page, grey panel #f1f1f1, black nav bar and CTA, brand red/pink in logo and phone. Four colours.
- **Copy:** "The money app that works for you". Subhead ~30 words (too long). CTA "Sign up today". Number below hero: "Join 10 million+ members".
- **Nav and CTAs:** Black dismissible announcement strip ("Rowan your AI financial agent"), plain white bar, black "Sign up" pill. Two CTAs plus QR. No input.
- **Signs of motion:** Carousel dots on the phone (three dots under the chart); the photo arc below suggests a fan-in animation.
- **Below the hero:** Arc of eight tilted square photos of members fanning around "Join 10 million+ members" plus press logos; then alternating photo + floating subscription/alert card sections with outline-button CTAs.
- **Phone:** Panel stacks; headline breaks into two loose lines with odd wide leading; phone peeks at the bottom. Fine, plain.
- **Score:** eye-catching 4/10, uniqueness 3/10, clarity 6/10
- **Steal for Sorelia:** The QR-on-desktop card ("Scan to open on your phone") is right for a phone-first product; Sorelia could put a small QR tile in the dark frame next to the CTA on desktop only.
- **Avoid:** A long, abstract subhead ("empowers you to save more, spend less, see everything") that says nothing specific.

### wealthfront (https://www.wealthfront.com/)
- **First impression (one line):** Loud purple rate billboard: a giant "4.70% APY" next to a tilted phone and card.
- **Layout:** Two columns on a full-bleed purple gradient. Left 45%: eyebrow, huge number, italic serif line, three icon bullets, two buttons, fine print. Right 55%: phone tilted ~-20 degrees with a Visa debit card tilted behind it. Stats strip and an accordion pill sit at the bottom of screen one.
- **The one thing that grabs you:** The number. "4.70% APY" at ~80px bold white is the whole pitch in one glance. It works because the number is the product.
- **Visual:** 3D-ish tilted product UI and physical card render, soft shadow, slight perspective, both cropped by the fold.
- **Type:** Number ~80px real, extra-bold geometric sans, tight tracking; second line "Better than a bank" in italic serif ~34px (two-tone pairing). Bullets 14px. Stats row in large light numerals.
- **Colour:** Purple gradient #3d1fa8 to #5a2fd6, white type, lavender #e6e1ff panels. Two or three colours. Very ownable.
- **Copy:** "Earn up to 4.70% APY / Better than a bank". Bullets are three concrete facts. CTAs "Get started" / "Learn more". Proof numbers: 1.5M+, $100B+, 4.8, 4.9.
- **Nav and CTAs:** Promo banner card at top (Direct Indexing waitlist), bar nav with outline "Log in" and white "Get started". Four CTAs in view. No input.
- **Signs of motion:** Accordion pill ("Your cash earns 3.80%... three easy steps") expands; the phone likely parallaxes.
- **Below the hero:** White/lavender section with purple bold + italic serif headline pair and two award badges; then a two-card split (managed vs. self-directed) with product shots.
- **Phone:** Number still dominates (~60px), bullets fit, phone image drops below; cookie sheet covers the lower half. Holds up well.
- **Score:** eye-catching 8/10, uniqueness 6/10, clarity 9/10
- **Steal for Sorelia:** Lead with one real, giant figure set in Geist Mono, e.g. "547" (stores covered) as the hero numeral with a short label. It's a true number, it's Sorelia's, and mono numerals suit the brand.
- **Avoid:** The italic serif second line (both italic and serif are banned) and the tilted physical card render (card art is banned).

### public (https://public.com/)
- **First impression (one line):** Editorial and expensive-looking: large serif headline, then a wide cinematic film still.
- **Layout:** Left-aligned. H1 two lines at top-left (~50% width), a row of three icon facts under it, black "Get started" pill aligned far right on the same row. Below, a full-width rounded (~12px) dark image strip (~640x230 sheet, ~1280x460 real) showing a woman in profile, then a sliver of a trading screen. Text ~35% of screen, image ~55%.
- **The one thing that grabs you:** The serif headline's scale and the moody dark photo; the contrast between airy white top and near-black still is strong.
- **Visual:** Cinematic photo/video still, low key, cool blue lighting, rounded frame; product UI is just a blurred strip below.
- **Type:** H1 ~56px real, regular-weight serif, sentence case, tight leading, two lines. Facts row 13px sans with small glyph icons.
- **Colour:** White, black, photo navy. Two colours plus the photo.
- **Copy:** "The investing platform for the agentic age". Buzzword-led. No subhead; three chips instead ("Multi-asset investing", "AI Agents", "4.00% APY on cash"). CTA "Get started".
- **Nav and CTAs:** Minimal bar, black "Log in" + outline "Sign up" pills. Three CTAs. No input.
- **Signs of motion:** The still is almost certainly a video (letterboxed, mid-gesture); the strip below looks like a sliding UI reveal.
- **Below the hero:** A huge serif "product cloud": Stocks · Bonds · Treasuries · Options... each word on a pale highlight box, some with tiny black yield badges. Then "Bring AI into every part of your investing experience" with an agents UI card.
- **Phone:** Headline wraps to three lines at ~32px, chips stack vertically, CTA goes full-ish width, image becomes a square. Clean.
- **Score:** eye-catching 7/10, uniqueness 6/10, clarity 5/10
- **Steal for Sorelia:** The below-hero word cloud mechanic, translated: a wall of store categories in Geist ("Groceries · Gas · Dining · Travel · Streaming...") with a small Geist Mono reward badge on each ("4x", "3%"), but only with numbers taken from Sorelia's own data for the viewer's cards, or as unlabeled placeholders, never invented.
- **Avoid:** The serif headline and a buzzword headline ("agentic age") that doesn't say what you get.

### klarna (https://www.klarna.com/us/)
- **First impression (one line):** A busy retail homepage: carousel ad for a partner product, phishing warning, cookie box, pink QR.
- **Layout:** Two columns: left 45% text (H1 + body + pink button), right 50% light grey rounded panel (#ececec) with a product photo; pink QR card sits on the panel's bottom-right corner. Carousel dots under the panel. Stats row below at y~470.
- **The one thing that grabs you:** The pink #ffa8cd QR tile and the condensed heavy headline. The product photo belongs to another company, which is exactly what Sorelia can't do.
- **Visual:** Studio product photography on a grey card; carousel.
- **Type:** H1 ~40px real, heavy condensed grotesk (Klarna Headline), tight tracking, one line. Below: "Trusted by millions worldwide" with "millions" on a pink highlight box. Stats in heavy numerals.
- **Colour:** White, black, pink #ffa8cd, lilac #ebe5fb warning bar. Three to four colours.
- **Copy:** The actual H1 is "Your money treated right" (rotated out at capture); the visible slide is a partner promo. CTA "Get the app" / "Learn more". Numbers: 4.5, 21, 122m, 1.3m+.
- **Nav and CTAs:** Two-level nav (For shoppers / For business), search field in nav, black "Sign up" + "Log in" pills. Four or five CTAs. One search input.
- **Signs of motion:** Carousel dots (5 slides); a vertical progress rail and greyed-out headings list below ("Accepted everywhere", "Built to grow") clearly scroll-highlight one at a time.
- **Below the hero:** "Your everyday money app" then a sticky photo (woman with pink phone, glass "Pay now / Pay later" pills) next to a scroll-driven list of headlines that light up one by one.
- **Phone:** Phishing warning eats the top third, then the product panel, then cookie block. The headline is not visible on the first phone screen at all. Poor.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 3/10
- **Steal for Sorelia:** The scroll-lit headline list (one line in ink, the rest in grey, advancing with scroll) is a good below-hero pattern for "Open app / Pick store / See best card".
- **Avoid:** A rotating hero carousel; it hid the real headline and showed another company's product.

### affirm (https://www.affirm.com/)
- **First impression (one line):** Dark navy holiday campaign: a calm centred headline above a collage of festive photos.
- **Layout:** Centred column: H1 at y~95 (sheet), 3-line body, small white pill CTA; below, a full-width rounded (~16px) blue #1e6a99 panel with five rounded photo tiles at different sizes and depths. Text ~40%, collage ~60%.
- **The one thing that grabs you:** The collage of warm photos against blue; seasonal and pleasant, not memorable.
- **Visual:** Lifestyle photos in rounded frames, arranged like a moodboard, some cropped by the panel edge.
- **Type:** H1 ~56px real, light/regular weight geometric sans (Affirm's Calibre-like), sentence case, slight negative tracking, one line. The body uses italics on "what".
- **Colour:** Navy #171a2b page, blue panel, white text, warm photo tones. Three colours plus photos.
- **Copy:** "Finish your list here". Body ~40 words. CTA "Wrap it up". No number in the hero; the h1 list is empty in the DOM.
- **Nav and CTAs:** Inset outlined pill nav (1px light border on navy), "Sign up" white pill plus an outlined "Check my purchasing power" pill. Three CTAs. No input.
- **Signs of motion:** Tiles at different scales and positions imply a parallax/scatter-in; large empty navy gap below suggests a scroll-pinned section.
- **Below the hero:** "Pay how you want, wherever you want", then bordered dark cards: "Pay with Affirm wherever you go" with a fanned stack of blue Affirm debit cards.
- **Phone:** Headline two lines centred, body stays long, collage shrinks to a strip; cookie sheet covers the rest. Readable.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 3/10
- **Steal for Sorelia:** The inset, outlined pill nav on a dark field fits Sorelia's dark frame around the sunlit paper.
- **Avoid:** A seasonal headline with no product statement; five seconds in you don't know what Affirm does.

### nubank (https://nubank.com.br/en/)
- **First impression (one line):** Big white headline over a sunny escalator photo, with a sign-up form right in the hero.
- **Layout:** Full-bleed photo. H1 left, five lines stacked, ~40% width. A frosted grey form card (~200x110 sheet, ~400x220 real) at right-centre: label, CPF input, purple "Continuar" button. Scroll mouse icon at bottom centre.
- **The one thing that grabs you:** The headline's sheer size (~90px, five lines of white bold) against a busy photo. Brutal but legible.
- **Visual:** Lifestyle photo, sunlit, people on an escalator holding phones; no product UI.
- **Type:** H1 ~90px real, bold Graphik-like grotesk, sentence case, tight leading, five lines (one word per line at times). Second section H2 in purple #820ad1 at ~70px.
- **Colour:** Photo, white type, Nubank purple #820ad1. Two brand colours.
- **Copy:** "Caixinhas: dinheiro seguro e rendimento diário" (Portuguese despite /en/). No subhead. CTA "Continuar". No number.
- **Nav and CTAs:** Square purple logo tile flush top-left, white bar, outline "Login Empresas" + filled purple "Quero ser Nubank". Three CTAs, one input (CPF).
- **Signs of motion:** Scroll-mouse cue; product tab switcher below (Nubank / Croma / Ultravioleta / Empresas) is a segmented pill that swaps content.
- **Below the hero:** Purple H2 "Para cada momento, um Nubank diferente" with a segmented pill tab control; then a purple full-bleed band with huge white type about the credit card.
- **Phone:** Headline shrinks to four lines over the photo, form card takes the lower half; the form being on screen one is strong for conversion.
- **Score:** eye-catching 7/10, uniqueness 5/10, clarity 4/10 (product unclear; English route serves Portuguese)
- **Steal for Sorelia:** A real input in the hero: a single store search field ("Where are you paying?") on a frosted card that answers with the best card, as the hero's interaction.
- **Avoid:** Five-line headline wrapping a single word per line over a busy photo; it reads as shouting, and Sorelia's paper calm would break.

### n26 (https://n26.com/en-eu)
- **First impression (one line):** Conventional centred bank hero over a lifestyle photo; capture is dimmed by a consent modal and only one screen exists (page height 900).
- **Layout:** Centred: H1 at y~90 (sheet), one-line subhead, grey pill CTA, Trustpilot line; full-bleed photo of a woman holding a card and phone behind. Lower third covered by consent.
- **The one thing that grabs you:** Nothing in particular; the headline is large but the photo is a stock moment.
- **Visual:** Lifestyle photo, warm interior light, a physical bank card in hand.
- **Type:** H1 ~56px real, bold grotesk, sentence case, one line. Subhead ~16px.
- **Colour:** Photo, white type, N26 deep teal #00423d on buttons and consent. Two colours.
- **Copy:** "The first bank you'll love". Subhead 15 words with "trusted by millions". CTA "Open bank account". Proof: "4.2 out of 5" Trustpilot.
- **Nav and CTAs:** Bar nav with "Log in" and teal "Open bank account" pill, language switcher. Two CTAs. No input.
- **Signs of motion:** None visible. Text-only sections below mention festive virtual cards (likely a card carousel).
- **Below the hero:** Not captured (blank). From text: festive card designs, "Bank for free with no hidden fees", joint accounts.
- **Phone:** Headline wraps to two lines; consent sheet covers nearly all of it.
- **Score:** eye-catching 4/10, uniqueness 2/10, clarity 6/10
- **Steal for Sorelia:** Nothing; it's a template bank hero with no ownable device.
- **Avoid:** Showing a person holding a physical card as the hero visual; generic, and close to the banned card art.

### up (https://up.com.au/)
- **First impression (one line):** Pure character: a six-armed yellow triangle mascot in sunglasses meditating on a flat coral field.
- **Layout:** Single centred column, no nav bar (logo top centre, a "MENU" pill bottom centre). Mascot ~430x290 real at y~190-480; H1 at y~575; three-line body; huge empty coral around it. Only one screen captured; page is scroll-jacked.
- **The one thing that grabs you:** The mascot. Flat yellow with heavy black outline, arms radiating like rays, peace signs and an okay gesture: a cartoon sun-god. It's funny and unmistakable.
- **Visual:** Flat illustration, thick black outlines, no shading except halftone dots on the sunglasses.
- **Type:** H1 ~72px real, bold rounded geometric (Circular-like), Title Case, yellow on coral, one line. Body ~15px dark ink, centred. "MENU" in tracked caps.
- **Colour:** Coral #ff6f59, yellow #ffe24f, ink #1a1a1a. Three colours, all flat.
- **Copy:** "Life's Better On The Upside". Body ~35 words with "over 1 million Aussies". No CTA except "MENU".
- **Nav and CTAs:** Hidden nav behind a floating black "MENU" pill with a yellow outer glow. One control. No input.
- **Signs of motion:** Glow on the menu pill, mascot arms posed mid-gesture (likely animated), page is a fixed-height stage with scroll-driven scenes.
- **Below the hero:** Not captured (stage stays coral). From text: Simplify Money, 2Up joint accounts in "co-op mode", gaming language.
- **Phone:** Same composition scaled, headline to two lines; arguably better on phone since the stage is portrait-friendly.
- **Score:** eye-catching 9/10, uniqueness 9/10, clarity 3/10
- **Steal for Sorelia:** Confidence to let one flat brand shape own the first screen with three flat colours and nothing else. Sorelia's sun disc can do the same job, but as geometry, not a character.
- **Avoid:** Up's mascot is a yellow sun-like figure on a warm field, which is the closest thing in this set to Sorelia's mark. To stay distinct, Sorelia must keep the sun **geometric and faceless**: a perfect #ffc02e disc cut by the thin horizontal ink band, no face, no limbs, no rays, no sunglasses, no outline stroke; never set it on coral, orange or any warm saturated field (use #f3f3f1 paper and the #141517 frame); no rounded Title Case headline in yellow; and let the band (horizon, card slot, a "line" through the sun) be the motif that moves, not the disc wiggling like a character. If Sorelia ever animates the sun, it should rise, set or slide behind the band, never gesture.

### albert (https://albert.com/)
- **First impression (one line):** Dark, quiet, centred serif announcement with nothing to look at.
- **Layout:** Centred column in the middle of a near-black page with a faint blue radial glow at top. H1 two lines at y~200 (sheet), subhead, blue pill CTA. ~70% of the first screen is empty dark.
- **The one thing that grabs you:** The blue word "Genius" in the headline. That's it.
- **Visual:** Type only on a dark gradient; product UI (desktop + phone, dark mode) appears in screen two.
- **Type:** H1 ~40px real, regular serif, sentence case, two lines; "Genius" in blue #5a7bf7 (two-tone). Section tabs below use emoji icons.
- **Colour:** #1b1b1d background, white text, blue #4d7cff accent. Three colours.
- **Copy:** "Introducing Genius. Your personal financial assistant." Subhead ~20 words. CTA "Get started". No number.
- **Nav and CTAs:** Plain dark bar, blue "Sign up" pill. Two CTAs. No input.
- **Signs of motion:** Radial glow suggests a slow pulse; emoji tab row below switches the screenshot.
- **Below the hero:** "Albert sees your full financial picture." with an emoji tab bar (Budget, Accounts, Forecast...) and a dark budget dashboard + phone.
- **Phone:** Same, centred, plenty of empty space; the next section's headline shows on screen one, which actually helps.
- **Score:** eye-catching 3/10, uniqueness 3/10, clarity 5/10
- **Steal for Sorelia:** Nothing for the hero. (The tab bar that swaps a single product screenshot is a fine below-hero pattern, without emoji.)
- **Avoid:** A dark, empty first screen with a product-name reveal; it trades clarity for mood and has no hook.

### cleo (https://web.meetcleo.com/)
- **First impression (one line):** Blurred dark-sky video with a thin one-liner and a "Scroll" cue; the real pitch arrives one long scroll later.
- **Layout:** Full-bleed blurred cloud/sky (navy #1d2b40 with grey cloud forms). Centred thin H1 at y~205 (sheet), "Scroll ↓" at y~278. Bottom 40% covered by Cookiebot in the capture. Screen two is a ~1500px empty cream stage before "Money talks. Cleo talks back." appears near its bottom.
- **The one thing that grabs you:** The blur and the scroll prompt create curiosity, but nothing is shown.
- **Visual:** Abstract blurred video; product appears only after scroll.
- **Type:** H1 ~32px real, light/thin grotesk, sentence case, one line, white. Second-stage headline ~38px thin, dark brown #4a231c on cream #f5f3ef.
- **Colour:** Navy blur, white; then cream and chocolate brown. Two colours per stage.
- **Copy:** Desktop shows "Cleo makes money better"; the true H1 is "Money talks. Cleo talks back." (6 words, good). Subhead ~15 words. CTA "Try it out". No number.
- **Nav and CTAs:** Floating outlined glass pills: logo, a three-link pill in the centre, "Get the app" pill right. One CTA. No input.
- **Signs of motion:** Heavy: video background, "Scroll" cue, the empty cream stage means a pinned scroll animation (likely chat bubbles or phone rising).
- **Below the hero:** The scroll stage, then "TALK THERAPY FOR YOUR WALLET" section on personality and roasting.
- **Phone:** Cookie sheet covers almost everything; behind it the blur and a round menu button.
- **Score:** eye-catching 5/10, uniqueness 6/10, clarity 2/10
- **Steal for Sorelia:** The two-beat copy structure ("Money talks. Cleo talks back.") is a strong formula: short statement, short twist. Sorelia could use a similar plain two-beat line without wordplay on another brand.
- **Avoid:** Hiding the product behind a scroll-to-reveal stage; on a phone-first product the first screen has to show the answer.

### dave (https://dave.com/)
- **First impression (one line):** Loud, chunky green offer poster: "Get up to $500 for the holidays".
- **Layout:** Rounded sage panel (#c9d3c0, ~16px radius) inset 16px, holding a left-aligned H1 (two lines, ~60% width), a 4-line body and a green pill CTA. A 3D bear mascot peeks from the bottom right of the panel. Panel takes ~85% of screen one.
- **The one thing that grabs you:** The headline's weight: ultra-wide, heavy, dark green, "$500" doing the work. The bear is cute but half hidden.
- **Visual:** Type-led; a 3D-rendered bear with glasses as mascot. Below, photography and flat green illustrations.
- **Type:** H1 ~80px real, heavy extended grotesk (very close in feel to Archivo Expanded Black), sentence case, tight tracking, two lines, superscript footnote "1". Body ~18px medium.
- **Colour:** Sage #c9d3c0, deep green #0b4a22, white nav, lime #c6f24e on small buttons below. Three colours.
- **Copy:** "Get up to $500 for the holidays". Body ~45 words with "nearly 16M members". CTA "Download the app". Number as the offer.
- **Nav and CTAs:** White bar, green "Join now" pill. Two CTAs. No input.
- **Signs of motion:** Bear peeking implies a pop-up animation.
- **Below the hero:** Split card "What is ExtraCash?" (dark green panel + grocery photo), then "How to get ExtraCash" four bright green step tiles with flat icons (bear app icon, bank, cash, calendar).
- **Phone:** Panel holds, headline four lines, bear peeks under CTA; cookie card covers the rest. Holds up.
- **Score:** eye-catching 7/10, uniqueness 5/10, clarity 8/10
- **Steal for Sorelia:** The four numbered step tiles below the hero, in Sorelia's ink and paper, with Geist Mono step numbers; simple and phone-friendly.
- **Avoid:** Using an expanded heavy face for the headline: Sorelia reserves Archivo Expanded for the wordmark only, so the hero headline must stay in Geist.

### lemonade (https://www.lemonade.com/)
- **First impression (one line):** Friendly line-drawn neighbourhood with a serif headline and a hot-pink button.
- **Layout:** Centred: logo top centre, H1 two lines at y~135 (sheet), one-line subhead, pink CTA. Line illustration of houses, car, a person on a bench with a dog fills the left and right edges and the bottom 45%. Press logos under the illustration.
- **The one thing that grabs you:** The pink #ff0083 button against an all-grey drawing; it's the only colour on the page.
- **Visual:** Monochrome grey line illustration (isometric-ish, thin strokes), framing the text from both sides.
- **Type:** H1 ~44px real, regular serif (slab-ish), sentence case, two lines. Body sans. CTA in caps.
- **Colour:** White, greys, hot pink #ff0083. Two colours.
- **Copy:** "Forget everything you know about insurance". Subhead "Instant everything. Incredible prices. Big heart." (three-beat). CTA "CHECK OUR PRICES". No number in the hero; prices "FROM $5/MO" below.
- **Nav and CTAs:** Top text links left, "My Account" right, logo centred on its own row. One CTA. No input.
- **Signs of motion:** Illustration probably animates (character on bench, dog). Testimonials row is a horizontal carousel.
- **Below the hero:** "Incredible Prices. Pay Monthly. Bundle Discounts." with five line-illustrated product cards each with a checkbox and starting price, then giant pink stars and a tweet carousel.
- **Phone:** Centred headline at ~28px, pink CTA, illustration crops to the right house; cookie banner covers the rest. Fine.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 6/10
- **Steal for Sorelia:** One saturated accent on an otherwise colourless composition. Sorelia already has the structure: everything in ink and paper, and #ffc02e used only for the sun and the single answer.
- **Avoid:** Serif headline; and the dated grey line-art scene, which would fight the flat sun mark.

### lunchmoney (https://lunchmoney.app/)
- **First impression (one line):** Cheerful indie SaaS: big centred headline, laurel badge, and a smiling yellow mascot sitting on a dashboard screenshot.
- **Layout:** Centred column: Forbes Advisor laurel badge at y~75 (sheet), H1 two lines, subhead two lines, teal CTA with trial note. Below, a desktop dashboard screenshot (~430px wide sheet) with a phone mock overlapping its right edge and a round yellow smiley mascot perched on its top-left corner. Text ~45%, product ~55%.
- **The one thing that grabs you:** The yellow smiley mascot on the screenshot corner. It's charming and gives a small budget app a face.
- **Visual:** Real product UI (desktop + phone) with a floating teal overview callout; faint repeated food-icon pattern on the off-white background.
- **Type:** H1 ~52px real, semibold rounded-ish grotesk, sentence case, two lines, dark slate. Subhead ~26px medium, also two lines (large subhead). Mono in UI labels.
- **Colour:** Off-white #f9f8f5 with faint pattern, teal #1e5d5b CTAs, yellow mascot #ffd84a, small pastel highlight pills below. Three or four colours.
- **Copy:** "Delightfully simple personal finance & budgeting". Subhead 12 words. CTA "Get Started →". Proof: "30-day free trial · No credit card required".
- **Nav and CTAs:** Plain bar, outline "Login" + teal "Sign up →" pill. Three CTAs. No input.
- **Signs of motion:** Mascot likely bounces; callout card likely slides in.
- **Below the hero:** Four values chips (Independent, No price hikes, No ads, Human support), then a paragraph with inline coloured keyword pills ("160+ currencies", "bank sync"), then three step cards with flat stickers.
- **Phone:** Strong: badge, headline, subhead, CTA, then dashboard and phone at the bottom. Mascot survives. One of the better phone heroes here.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 8/10
- **Steal for Sorelia:** The paragraph with inline keyword pills ("547 stores", "no bank login", "on your phone") as a one-sentence product explainer just under the hero.
- **Avoid:** A yellow round smiley mascot. Like Up, it is close to Sorelia's yellow disc; Sorelia's sun must never get a face.

### origin (https://www.useorigin.com/)
- **First impression (one line):** Blue sky with clouds, a serif headline with one italic word, and a phone rising out of the bottom.
- **Layout:** Full-bleed sky photo. Centred H1 two lines at y~100-150 (sheet), short subhead, small white CTA. A large phone frame (~300px wide sheet, ~600 real) rises from the bottom edge with a glass card inside ("Grow your HSA to $180K"). Text ~45%, phone ~55%.
- **The one thing that grabs you:** The sky. It's calm and bright, and the oversized phone frame rising into it reads as "lift off". Generic but pleasant.
- **Visual:** Photo sky + oversized phone frame with frosted glass recommendation cards scrolling inside.
- **Type:** H1 ~64px real, regular serif with "proactive" in italic serif, sentence case, two lines. CTAs in small mono caps ("GET STARTED →"). Nav in tiny mono caps.
- **Colour:** Sky blue #3c86d9, white, black (below). Two colours in screen one.
- **Copy:** "Meet your proactive AI Financial Advisor." Subhead 13 words. CTA "GET STARTED". Number inside the phone: "We found 14 actions that can save you $3,457" (illustrative).
- **Nav and CTAs:** Transparent bar with mono caps links inside a dark translucent pill, white "GET STARTED" button. Two CTAs. No input.
- **Signs of motion:** Phone content is a vertical ticker of recommendation cards; clouds likely drift.
- **Below the hero:** Black rounded panel "You shouldn't have to think about your money." with laurel badges, logo row, then "Track your entire financial life." over dark UI cards (budget ring, calendar, holdings).
- **Phone:** Headline 2 lines at ~28px, phone frame fills the rest with the "14 actions" headline inside it. Good adaptation: the product sentence is visible on screen one.
- **Score:** eye-catching 6/10, uniqueness 4/10, clarity 6/10
- **Steal for Sorelia:** Mono caps for nav and small CTAs (Geist Mono), and the oversized phone frame rising from the fold with one answer card inside it.
- **Avoid:** Serif with an italic emphasised word (banned twice over) and illustrative savings figures in the hero; Sorelia can't show made-up numbers.

### range (https://www.range.com/)
- **First impression (one line):** Bright and friendly: bold black headline left, a cut-out photo of four people on a yellow sofa right.
- **Layout:** Two columns on white. Left ~45%: H1 two lines at y~130-190 (sheet), 3-line body, blue CTA, three advisor avatars "Our team is ready to meet you". Right ~45%: cut-out photo (no background) of people on a yellow sofa. Press logos along the bottom of screen one.
- **The one thing that grabs you:** The yellow sofa. One saturated object on white with a clean cut-out makes the photo feel like a brand asset rather than stock.
- **Visual:** Studio photo, people cut out on white, soft shadow; product UI (portfolio chart) appears on screen three.
- **Type:** H1 ~60px real, bold geometric grotesk (Plus Jakarta-like), sentence case, tight tracking, two lines. Body ~17px grey.
- **Colour:** White, black, yellow #fff170 (sofa and "Join Now" pill), blue #1066f0 CTA. Four colours; the blue and yellow compete.
- **Copy:** "Your wealth, fully managed." Body ~35 words with "0% AUM". CTA "Book Your Personal Demo". Number: 0% AUM.
- **Nav and CTAs:** Plain bar, yellow "Join Now" pill. Three CTAs. No input.
- **Signs of motion:** Advisor face row below is a horizontal scroller with arrows; portfolio card has carousel arrows.
- **Below the hero:** "Meet your Rangers." with a row of circular advisor headshots (first is a gradient "Rai" AI orb), then a blue-gradient panel of portfolio UI.
- **Phone:** Centred stack, photo shrinks to a small family image at the bottom. Fine.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 7/10
- **Steal for Sorelia:** One physical-feeling object in the brand yellow as the hero focal point; for Sorelia, the sun disc itself at large scale (geometric, not a sofa or a character).
- **Avoid:** A second strong accent (blue CTA) next to the yellow; Sorelia should keep yellow as the only accent with ink buttons.

### fey (https://fey.com/)
- **First impression (one line):** No hero any more: fey.com is a near-blank farewell note saying Fey joined Wealthsimple.
- **Layout:** Single narrow text column (~260px sheet, ~520 real) left of centre on #fafafa, three short paragraphs and three signature scribbles; a small stacked-lines icon at far left. Everything else is empty.
- **The one thing that grabs you:** Nothing; it's a letter.
- **Visual:** Type only, plus handwritten signatures.
- **Type:** ~15px sans, first phrase in bold black, rest grey.
- **Colour:** #fafafa, grey, black. Monochrome.
- **Copy:** Announcement; "Sign-ups to Fey are closed." No CTA beyond links.
- **Nav and CTAs:** None.
- **Signs of motion:** None.
- **Below the hero:** Nothing.
- **Phone:** Same note, full width.
- **Score:** eye-catching 1/10, uniqueness 2/10, clarity 8/10 (as a notice)
- **Steal for Sorelia:** Nothing usable from the current page.
- **Avoid:** Not applicable.

---

### Group synthesis

### Five recurring patterns
1. **Centred headline over a front-on phone mock** (copilot, origin, albert's second screen, lunchmoney, rocketmoney in a left/right variant, wealthfront tilted). The default consumer-fintech hero. It's clear but nobody owns it.
2. **Lifestyle photo of a person using a phone** as the hero visual (monarch, nubank, n26, affirm collage, public's film still, range's cut-out, rocketmoney's photo arc). Emotional, interchangeable, and it pushes the product into floating chips.
3. **Serif headlines, often with an italic word** (monarch, public, albert, lemonade, origin, wealthfront's second line). This is the trend in the group, and it's banned for Sorelia. Good: staying in Geist is a differentiator here.
4. **Proof chips and big stat rows right under the hero** (copilot chips, wealthfront 1.5M+/$100B+, klarna 122m, dave 16M, rocketmoney 10 million+, laurel badges at monarch/origin/lunchmoney). Mostly user counts and ratings Sorelia doesn't have; its honest equivalents are "547 stores", "no bank login", "cards stay on the device".
5. **QR or "get the app" bridges from desktop to phone** (rocketmoney QR card, klarna pink QR tile) and **floating UI cards on top of imagery** (monarch, copilot, origin, rocketmoney, lunchmoney callout). Phone-first apps admit the desktop page is a doorway.

### The three strongest heroes
1. **up:** The only hero in the group you'd recognise from a thumbnail. Three flat colours, one character, one line. It wins on eye-catching and uniqueness while being weak on clarity. Also the most relevant warning for Sorelia (yellow sun-like figure).
2. **wealthfront:** One giant true number states the offer in under a second, and the purple is ownable. Proof the "number as headline" device works in finance when the number is real and central.
3. **dave:** Heavy extended type plus a concrete offer ("$500") on a single colour panel: blunt, clear, and holds on phone. Clear beats clever.

Honourable mention: **public** for the cinematic restraint and the below-hero word cloud. Famous-but-ordinary: **klarna** (carousel hid its own headline, partner product in the hero), **n26** (template), **albert** (empty dark mood), **monarch** (beautiful photo, product reduced to decoration), **copilot** (polished but generic).

### Three hero concepts for Sorelia from this group
1. **"The answer is the hero"** (from nubank's in-hero input + origin's rising phone + wealthfront's single number).
   - Layout: dark #141517 frame around a #f3f3f1 paper sheet. Left: Geist headline, two lines, ~64px. Right (or below on phone): one oversized phone frame rising from the fold, showing a single store search field and one result card where the sun's ink band becomes the card's highlight bar.
   - What moves: a store name types into the field, the band slides across, the result card settles in. Loop through three real store names from the 547, with the reward shown only as a labelled placeholder until the user's own cards are added (no invented figures).
   - Headline: "Know which card to use before you pay." Sub: "547 stores. No bank login. Your cards stay on your phone."
2. **"One sun, one line"** (from up's single flat shape on a flat field, and range's single yellow object, kept geometric to stay distinct from Up's and Lunch Money's characters).
   - Layout: centred. A large #ffc02e disc (~360px desktop, ~220px phone) with the thin ink band through it at the horizon line. Headline sits directly on or under the band, so the band doubles as a text baseline. Everything else is ink on paper; yellow appears nowhere else except the one answer.
   - What moves: on load the disc rises from below the band (a sunrise, no face, no rays); on scroll it sinks behind the band and the band extends into the first section's divider.
   - Headline: "The right card, every time you pay." CTA in an ink pill: "Open Sorelia".
3. **"Stores, not features"** (from public's word cloud + klarna's scroll-lit list + lunchmoney's inline keyword pills).
   - Layout: Geist headline top-left, then a wide field of store category words in Geist (~40px), each with a small Geist Mono slot to the right. On phone, a vertical list that fills the screen.
   - What moves: one category at a time lights up from grey to ink and its mono slot fills with the sun-yellow "best card" marker (shape only, no card art or issuer names), cycling with scroll.
   - Headline: "547 stores. One right card for each." Sub: "Pick a store, see what to use. Nothing leaves your phone."

## B.4 Trading and crypto


Sites: phantom, family, rainbow, uniswap, kalshi, polymarket, traderepublic, composer, gemini, wealthsimple.
All ten sheets were present. Phantom's and Trade Republic's second/third desktop screens rendered mostly blank (lazy-loaded or scroll-pinned content), so their "below the hero" notes lean partly on text.jsonl.

---

### phantom (https://phantom.com/)
- **First impression (one line):** A soft lavender card with floating game-like 3D trinkets; friendly, but the headline is a feature list.
- **Layout:** Floating white pill nav (~760px wide, centred) over a pale lavender page (#f1efff). Hero is an inset rounded card (~1050x570, radius ~24) with ~36px margins. Centred stack: small eyebrow, 3-line headline at ~38% from top, pill CTA beneath. 3D objects (gem bottom-left, green ghost coin top-right, winged dollar bill far right) sit at the card edges. Card takes ~65% of the viewport height.
- **The one thing that grabs you:** The chunky glossy 3D coin with the ghost face. It carries brand character (mascot as currency) and gives depth against a flat purple-to-olive gradient. Works as mood, says nothing about function.
- **Visual:** 3D illustration (rendered, glossy, soft rim light), objects partially cropped by the card edge, sparkles scattered. Dark purple-to-olive radial gradient behind (#3d2f63 to #5b6a3a).
- **Type:** Headline ~56px on 1440 (about 4% of width), regular/book weight, sentence case, neutral tracking, 3 lines, white. Eyebrow ~16px at 70% white. No mono, no two-tone.
- **Colour:** Lavender page #f1efff, card gradient purple/olive, lilac accent #ab9ff2 on CTAs, white text. About 4 colours plus the 3D object colours.
- **Copy:** "Your home for trading crypto, predictions, perps, and more" (category list). Eyebrow "Where the world trades". No subhead, one CTA "Download Phantom". No proof numbers.
- **Nav and CTAs:** Floating white pill nav with 6 dropdown items, round search button, lilac "Download" pill top right. Hero has 1 CTA (lilac pill with phone icon). No inputs.
- **Signs of motion:** Floating 3D objects with sparkles strongly suggest parallax/float loops. Second screen blank implies scroll-triggered reveals.
- **Below the hero:** "Trading" chip with carousel arrows over a row of large rounded feature cards (lilac, black, grey) each with a big figure ($200, $134 "Payout Claimed") and playful yes/no ticket illustrations.
- **Phone:** Card becomes a tall dark panel with an orange arc; headline shrinks to ~22px, 3 lines; the 3D objects are dropped. Loses the only interesting thing; becomes generic.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 6/10
- **Steal for Sorelia:** The inset rounded hero card on a tinted page, which matches Sorelia's "paper with a dark frame" rule; put the sun mark as the single large object breaking the card edge instead of three scattered trinkets.
- **Avoid:** A headline that is a comma list of product categories; it reads as a menu, not a promise.

### family (https://family.co/)
- **First impression (one line):** Cheerful sticker-pile illustration bookending a classic centred headline; charming, very 2021 crypto-wallet.
- **Layout:** White page, slim top bar. Centred 2-line headline at ~y 130-190, 2-line subhead, two pill CTAs side by side. Two dense clusters of flat illustrated characters (blue square creature left, green blob, red flower, pizza slice right) fill the left and right thirds, bleeding off the viewport edges. Hero is only ~300px tall on desktop; next section starts at ~y 370.
- **The one thing that grabs you:** The left blue square character with legs and eyes, surrounded by coins, hearts and stars. Personality and colour density do the work; the headline itself is plain.
- **Visual:** Flat vector illustration, multicolour (blue #4aa8ff, red #ff3b2f, yellow #ffc93c, green #2fd27a), small icons scattered like confetti, cropped at the page edges.
- **Type:** Headline ~52px (3.6% of width), semi-bold, sentence case, tight negative tracking (~-2%), 2 lines, near-black #222. Subhead ~13px grey. No mono.
- **Colour:** White #ffffff, black CTA, plus 5-6 illustration colours. Busy.
- **Copy:** "Your favorite crypto wallet." Subhead 2 lines (~20 words). CTAs "Download on iOS", "Watch the Video". No numbers.
- **Nav and CTAs:** Flat bar, logo left, 3 text links, "Log In" ghost pill and black "Get Started" pill right. 2 hero CTAs (black pill, light grey pill with play icon). No inputs.
- **Signs of motion:** Characters look animated (eyes, poses); "Watch the Video" implies a modal video.
- **Below the hero:** "Explore Ethereum in a whole new way." bento grid of 6 cards (Easy, Secure, Fast, Powerful, Fun) with mini UI fragments, then three phone screens (Send, Receive, Swap).
- **Phone:** Illustrations collapse to a tiny row of 4 icons above the headline; headline 2 lines ~30px. Clean but loses the charm.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 6/10
- **Steal for Sorelia:** Nothing directly; the character-mascot style conflicts with Sorelia's flat sun mark. The only takeaway is the tight-tracked semi-bold sans headline at modest size, which reads premium on white.
- **Avoid:** Superlative claim with no proof ("favorite") and a hero so short the illustration does all the talking.

### rainbow (https://rainbow.me/)
- **First impression (one line):** Dark, quiet, one tall phone mockup and a headline whose key word swaps with a coloured logo chip.
- **Layout:** Near-black page (#141414). Asymmetric: phone mockup left (~350x820, x 165-515) running the full height; headline block starts at x 600 centred vertically (~y 350-490); sub-nav as a right-aligned vertical text list (Home, Crypto, Predictions...) at x ~1340; logo centred top; Download pill top right with a tiny caption; QR tile bottom right. Phone ~25% of width, text ~30%.
- **The one thing that grabs you:** The inline token chip in the headline: a small green logo square followed by the word "Nvidia" in green (#76b900), sitting in an otherwise white sentence. Rotating word plus inline icon is very clear and alive.
- **Visual:** Product UI, a real-looking phone screen (wallet balance $4,934.20, Perps, Tokens, Predictions rows), dark bezel on dark page, no shadow drama, slight bottom fade.
- **Type:** Headline ~42px (2.9% of width), bold, sentence case, normal tracking, 3 lines, white with one coloured word. Subhead ~28px, regular, mid grey (#7a7a7a), 4 lines. Big subhead almost competes with the headline. No mono.
- **Colour:** #141414 background, white, grey, plus whatever brand colour the rotating chip carries (green here). 3-4 colours visible.
- **Copy:** "The easiest way to trade [Nvidia] from your phone" with the bracket word rotating (text.jsonl shows Nvidia, Coinbase, then "any financial market"). Subhead 18 words. CTA "Download". Numbers only inside the UI.
- **Nav and CTAs:** Hamburger top left, centred logo, dark outline "Download" pill top right, vertical text sub-nav right, QR code bottom right. 1 CTA plus QR. No inputs.
- **Signs of motion:** Rotating headline word (multiple values in h1 text), right-side nav reads like a scroll-spy, coloured glow behind icons below suggests fade-ins.
- **Below the hero:** Very sparse full-screen sections per category: a glowing round icon (orange Bitcoin, purple sparkle), a ~28px title ("Crypto", "Predictions"), and a grey paragraph. Lots of empty dark space.
- **Phone:** Headline moves to the top, 3 lines at ~18px with the chip intact, phone mockup below it. Reads well; chip survives.
- **Score:** eye-catching 7/10, uniqueness 7/10, clarity 8/10
- **Steal for Sorelia:** The rotating slot in the headline. "The card that pays most at [store]" where the slot cycles store categories (Groceries, Gas, Dining) as a small chip with a category glyph, set in the sun yellow. No other brands' names needed if it rotates categories, not merchants.
- **Avoid:** A subhead set nearly as large as the headline in grey; it muddies hierarchy. Also naming real companies in the hero, which Sorelia bans.

### uniswap (https://uniswap.org/)
- **First impression (one line):** The product is the hero: a working swap box on a dark page with blurred floating token orbs.
- **Layout:** Dark #131313 page. Centred single column: 1-line headline at y ~80, swap widget (~460x200) right below at y ~115-280, then a pink-on-dark "Get started" bar and a 2-line caption. Blurry coloured token icons float randomly around (depth-of-field blur on some). Widget takes ~25% of the screen; lots of breathing room.
- **The one thing that grabs you:** The live, typeable input ("Sell 0 ETH / Buy 0 Select token"). The visitor can act immediately; the hero is a tool, not a picture.
- **Visual:** Real product UI (the swap form itself) plus abstract floating token logos with varying blur for depth.
- **Type:** Headline ~42px, regular/medium weight, sentence case, neutral tracking, 1 line, white. Caption ~12px grey with "zero app fees" in pink. Below-the-fold stats in large regular sans (~40px), not mono.
- **Colour:** #131313, Uniswap pink #fc72ff/#ff37c7 for CTA and the "Select token" pill, white, grey; token icons add colour. 3 core colours.
- **Copy:** "Swap anytime, anywhere." Caption 1 sentence (~17 words) with "23+ networks". CTA "Get started". Stats below: $4.0T all-time volume, 119.0M swappers.
- **Nav and CTAs:** Flat top bar: logo with dropdown, 5 text links, centred search field with "/" shortcut, pink "Get started" pill. Hero has 2 inputs (sell/buy amounts), token selectors, 1 CTA bar. Plus a scrolling price ticker in text.jsonl (SOL 3.23% ...).
- **Signs of motion:** Floating token orbs (drift), ticker marquee, animated digit counters ("$ ¥ £ € 4 5 6 7 8 9 0 1 2 3" in the text = odometer roll).
- **Below the hero:** "DeFi's leading protocol. Powering trillions." left, a 2x2 stats grid right ($4.0T, $2.1B, 119.0M, $1.3B in green), then "Built for all the ways you swap" product cards (web app, wallet).
- **Phone:** Headline 2 lines, swap widget full width, very usable; token orbs disappear. Phone is arguably better.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 9/10
- **Steal for Sorelia:** Make the hero a real, usable input: a store search field ("Where are you paying?") that immediately answers with "Use this card" from a sample wallet, exactly like Uniswap's box answers a swap. Fits the phone-first product.
- **Avoid:** Random blurred floating logos as decoration; it's filler and would put other brands' marks in the hero.

### kalshi (https://kalshi.com/)
- **First impression (one line):** Not a landing page at all: a dense dark news-and-markets feed, here dimmed under a sign-up modal.
- **Layout:** App shell. Top bar with green wordmark, category tabs row below, then a horizontal carousel of market cards (photo plus title plus probability chart), a "Weekly forecasts" ticker strip, "Markets to watch" photo tiles. The modal (~200x220 at sheet scale, ~400x400 real) sits centred over a 70% black scrim.
- **The one thing that grabs you:** The sign-up modal, because everything else is dimmed. Behind it, news photos of politicians carry attention; the product's hero is whatever is trending.
- **Visual:** Editorial news photography plus live line charts (green/blue) and percentage figures. No brand illustration.
- **Type:** Market titles ~26px semi-condensed bold sans, sentence case; small UI type elsewhere. Nav is uppercase tracked small caps ("MARKETS INVEST LIVE"). Numbers in a tabular sans, not mono.
- **Colour:** Near-black #0d0f10, Kalshi green #28cc95, red for drops, blue for series 2. 3-4 UI colours plus photo colour.
- **Copy:** No headline. Modal: "Create your account", 1-line subhead ("Join millions trading..."). CTAs "Continue with Google", "Continue with Apple", "Sign up with Email". Proof is volume figures on every card ($409,822 volume).
- **Nav and CTAs:** Flat dark bar with search field "Trade on anything", "Log in" ghost and green "Sign up" pill; second row of category tabs. Modal has 3 CTAs. Search input in nav.
- **Signs of motion:** Carousel arrows and dots, live counter badge ("LIVE 65"), ticker strip, charts that likely update live.
- **Below the hero:** More feed: Finance market pairs with Yes percentages, Business forecasts with mini area charts, Upcoming events, Popular this week photo cards, right rail of Monthly forecasts and Top movers.
- **Phone:** Clean single-column feed: one big photo card, chart, then weekly forecasts, bottom tab bar. Feels like a native app; arguably better than desktop.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 5/10 (you know it's markets, not how it works)
- **Steal for Sorelia:** Nothing for the hero; the feed-as-homepage only works when content changes hourly. Minor: tabular figures with a small coloured delta under them is a good pattern for showing "+3x vs your default card".
- **Avoid:** A blocking sign-up modal on first visit, and real people's faces/names in the first screen.

### polymarket (https://polymarket.com/)
- **First impression (one line):** A trading terminal, not a hero: one featured market card with a live line chart and a grid of Yes/No tiles.
- **Layout:** App shell on #1d2b39-ish navy-black. Top bar, category tabs, then a 2-column band: featured market card left (~640x240 real ~1000x380) with two fighters and a probability chart, "Breaking News" and "Hot topics" lists right (~180px). Below, "All markets" filter chips and a 4-column card grid starting at y ~400.
- **The one thing that grabs you:** The two red/pink end labels on the featured chart ("Fury 61%" / "Joshua 40%") at the line ends; big percentages are the hook.
- **Visual:** Product UI with live data; small circular photo cutouts of people.
- **Type:** Featured title ~22px bold sans; percentages ~24px bold coloured; everything else 12-14px. No real headline (h1 is the SEO title, visually hidden). No mono, tabular sans.
- **Colour:** Dark navy #15202b, blue CTA #2e5cff, green Yes #27ae60, red No #e23838, pink/red chart. 5 colours.
- **Copy:** No headline. CTA "Trade on polymarket.us". Proof is volume ("$2M Vol", "$12M Vol."), percentages everywhere.
- **Nav and CTAs:** Flat bar: logo, Predict, Perps, central search with "/" hint, blue pill CTA, help and menu icons. Dozens of Yes/No buttons below. Search input.
- **Signs of motion:** Carousel dots under the featured card, "LIVE" red dot, "Breaking" tab; chart lines updating.
- **Below the hero:** More of the same grid of market cards, a "Show more markets" button, then a footer wordmark.
- **Phone:** Featured card shrinks to a compact two-row probability box with pink/red percentage chips; bottom tab bar. Efficient.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 6/10
- **Steal for Sorelia:** Labelling the end of a line/bar directly with its value in a coloured chip (no legend) is a clean way to show "Card A 4x / Card B 1x" in a product visual. Use only real sample-data multipliers.
- **Avoid:** Being honest: famous, but the homepage is ordinary dashboard density. No hero, no brand moment; Sorelia needs the opposite.

### traderepublic (https://traderepublic.com/en-de)
- **First impression (one line):** Half-screen talking-head video and a single heavy product word; human and direct, but German jargon on an English page.
- **Layout:** 50/50 split. Left half (0-720px) is a full-bleed portrait video of a man in a red beanie speaking to camera. Right half white: headline at y ~200 (x 610), three grey checklist lines, black CTA at bottom left of the column, QR "Get the app" card top right. Thin risk banner above the whole page.
- **The one thing that grabs you:** The face. Eye contact, real-looking selfie video, red beanie as the only saturated colour. It reads like a testimonial, instantly human.
- **Visual:** Photo/video, handheld selfie framing, natural outdoor light, no grading tricks, mute toggle bottom right.
- **Type:** Headline ~34px on 1440, extra-bold, one long compound word (Altersvorsorgedepot), black. Checklist ~15px in light grey (#b5b8bd) with tiny round icons, which look half-faded (likely animating in). No mono.
- **Colour:** White, black, light grey; colour comes only from the video. 3 UI colours.
- **Copy:** Headline is just the product name. Checklist: "Tax-free until retirement", "Up to 540 € per year from the state", "Available for free". CTA "Calculate subsidies". Number 540 € used as proof.
- **Nav and CTAs:** Almost no nav: logo on the video, "Log in" text link, "Get the app" black card with QR. 2 CTAs (calculate, QR). No inputs.
- **Signs of motion:** Video with mute icon; greyed checklist suggests sequential reveal; page height 900 in text.jsonl and blank screens below suggest a pinned, scroll-driven sequence.
- **Below the hero:** Rendered blank in capture. Per text: "Invest for free until retirement" then "Earn while you spend" (5% interest, 1% Saveback), likely each as pinned scroll panels.
- **Phone:** Video goes to the top half with a different speaker (woman, close crop), headline and CTA below; the cookie bar overlaps. Works, though checklist text gets clipped by the CTA.
- **Score:** eye-catching 7/10, uniqueness 6/10, clarity 5/10 (for an English visitor)
- **Steal for Sorelia:** The strict half split with the visual filling one full-bleed half edge to edge; for Sorelia the full-bleed half could be the dark frame holding a giant sun disc, with copy on paper on the other half.
- **Avoid:** A headline that is only an internal product name; it explains nothing in 5 seconds.

### composer (https://www.composer.trade/)
- **First impression (one line):** Giant black wordmark headline smashed by colour-block pixels; the loudest, most poster-like hero in the group.
- **Layout:** Light grey page (#eeeeee). Left-aligned stack: "Meet" ~48px above "Composer" at ~170px spanning x 70-650 of 720 (at sheet scale; ~1300px wide real). Below, 3-line body and a one-line tagline, black pill CTA. Flat rectangles in green #1db567, pink #ff9ee0, cyan #3fd0f4, amber #f0a72c, and a hot pink/magenta overlay scatter across the top and right; some sit on top of the letters and recolour them (pink and blue fills inside "pos"). Type takes ~45% of the screen.
- **The one thing that grabs you:** The letters of "Composer" changing colour where coloured blocks overlap them (multiply/knockout effect). It literally shows composition and feels like a Swiss poster.
- **Visual:** Abstract geometric colour blocks with dot-grid texture inside some blocks; no product shot in the first screen.
- **Type:** Display ~170px real (~12% of viewport width), black weight grotesk, mixed case, tight tracking, 1 line; "Meet" small bold above. Body ~26px regular, 3 lines. Two-tone via overlay, not via markup.
- **Colour:** Grey #eeeeee, black #000, then 5 accents. 7 colours, held together by the grid.
- **Copy:** "Meet Composer" (name only). Body ~22 words: build algorithms with AI, backtest, execute, "No coding skills required." Tagline "Trading. Built better." CTA "Get started". Proof row right below: $37B+ trading volume, 18M+ orders, 2M+ rebalances.
- **Nav and CTAs:** Black announcement bar on top, then flat nav with 6 text links, "Login" text and tiny black "Sign Up" pill. Hero 1 CTA. No inputs.
- **Signs of motion:** The CTA is captured mid-transition (duplicated "Get started" text stacked, a rolling text hover/entrance). Blocks likely shuffle on load or scroll.
- **Below the hero:** Three-figure stats strip, "As seen on" press logos, then "AI-powered strategy creation" with a chat prompt bubble over a dark chart, then automation and pre-built strategies cards.
- **Phone:** "Composer" still huge at full width (~50px) with blocks scattered; body text overlaps the blocks and becomes hard to read. Partially breaks.
- **Score:** eye-catching 9/10, uniqueness 8/10, clarity 5/10
- **Steal for Sorelia:** A huge wordmark-scale headline where the flat sun disc and its ink band physically overlap the letters and change their colour (ink letters turn paper where the band crosses). One accent, not five, keeps it on brand.
- **Avoid:** Five-colour confetti blocks and a name-only headline; the eye is caught but the 5-second "what is it" fails.

### gemini (https://www.gemini.com/)
- **First impression (one line):** A full-bleed orange world with a glowing sun-like orb and orbit lines circling a framed phone; bold, warm, very on-theme for a sun brand.
- **Layout:** Solid orange page. Centred stack: 1-line headline y ~105-165, 2-line subhead, then a dark brown rounded panel (~570x430) holding a tilted phone mockup, then a black pill CTA at y ~750. Thin white orbit ellipses span the full width; small labelled dots ride them ("Perpetuals", "Credit Card", "Staking", "Crypto", "Stocks", "Margin"). A soft yellow radial glow sits on the left orbit at "Credit Card".
- **The one thing that grabs you:** The single colour flood plus the glowing orb on an orbit line. It gives a sense of a system in motion around the product, with one hot point of light.
- **Visual:** Product UI (phone showing sports prediction odds) in a dark inset frame, over abstract orbit line art and a radial glow. Mild perspective tilt on the phone.
- **Type:** Headline ~76px (5.3% of width), medium weight, sentence case, slightly tight tracking, 1 line, white with period. Subhead ~17px white, 2 lines. No mono in hero.
- **Colour:** Orange #ff4d0a to #e8400a, white, black CTA, dark brown panel #2a120a, yellow glow #ffb000. 4-5 colours, but reads as one.
- **Copy:** "Trade it all." Subhead 10 words listing categories. CTA "Download Gemini". No proof number in the hero; below: "2,500+ real-time prediction markets", "4,000+ stocks", "4%" back.
- **Nav and CTAs:** Pale peach bar (nav links nearly invisible white-on-peach, a contrast bug in the capture), "Sign in", white "Get started" pill. Hero 1 CTA. No inputs.
- **Signs of motion:** Orbit lines with dots imply the labels revolve; the glow likely travels; phone screen probably cycles categories.
- **Below the hero:** "Every market. One app." with 3 white cards (Predictions chart, Stocks logo cloud with search, Crypto coin carousel), then "Spend dollars, earn bitcoin" with a big "4%" and the card in a carousel.
- **Phone:** Same orange, headline ~40px 1 line, orbits continue, phone panel turns pale and is mostly covered by the cookie sheet. Holds up well.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 6/10
- **Steal for Sorelia:** Orbit lines around the phone with the sun disc as the moving point of light; each orbit stop is a store category, and when the sun reaches one, the phone shows the winning card for it. Very close to Sorelia's own mark and idea.
- **Avoid:** Filling the whole viewport with a saturated brand colour; Sorelia's rule is sunlit paper with a dark frame, so the sun should be the accent, not the background.

### wealthsimple (https://www.wealthsimple.com/en-us)
- **First impression (one line):** Dark navy hero with a big promise and a staggered wall of portrait photos; polished, editorial, a little banking-ad.
- **Layout:** Floating white pill nav inset at top (~1410 wide). Left column (x 100-480): serif eyebrow, 5-line headline from y ~115 to 285, email input plus Sign up pill. Right ~55% is a masonry grid of ~14 rounded portrait tiles of varied sizes, cropped at the top and right edges, on #1b2b40 navy.
- **The one thing that grabs you:** The "$1,000,000" line in the headline; a concrete dollar figure in large white type beats every photo.
- **Visual:** Photography, studio portraits with warm practical lamps in shot, cool navy grading, each in a rounded tile; a pause button suggests the wall animates.
- **Type:** Headline ~44px, bold geometric-ish sans, sentence case, 5 lines (very narrow column), white. Eyebrow in a small serif. Below the fold a huge serif stack ("Chequing / Trade / Invest / Advice / Business" at ~90px). No mono.
- **Colour:** Navy #1b2b40, white, black nav pill; photos add skin tones and warm lamp yellow. 3 UI colours.
- **Copy:** "The place where saving money could win you $1,000,000 every month". Eyebrow "Monthly Millionaire". CTA "Sign up" with email field. The $1,000,000 is the proof/hook.
- **Nav and CTAs:** Floating white rounded bar with 7 dropdowns, search circle, "Log in" outline, "Get started" black pill. Hero: 1 email input plus 1 CTA.
- **Signs of motion:** Pause control on the photo wall (auto-scrolling columns), likely vertical marquee of portraits.
- **Below the hero:** A paper-coloured (#f3f1ec) section of five centred giant serif words as a product menu, then a lilac gradient section "The chequing account with no everyday fees" with a phone mockup showing $312,155.55.
- **Phone:** Headline stays 4 lines at full width, email field and white Sign up stacked, photo wall shrinks below. Solid; the input above the fold is good on mobile.
- **Score:** eye-catching 7/10, uniqueness 5/10, clarity 7/10
- **Steal for Sorelia:** Set the one real figure in the headline as the visual anchor (for Sorelia, a real number like "547 stores" in Geist Mono inside the sentence), instead of a hero image.
- **Avoid:** Serif typography (banned) and a stock-feeling people wall that says nothing about the product.

---

### Group synthesis

### 5 recurring patterns
1. **The product UI or phone is the hero visual.** Rainbow (tall phone left), Uniswap (live swap box), Gemini (phone in a dark inset panel), Polymarket and Kalshi (the whole app as homepage). Trading brands trust the interface more than illustration.
2. **Category-list headlines.** Phantom ("crypto, predictions, perps, and more"), Gemini's subhead, Rainbow's subhead, Wealthsimple's giant serif product menu below. Every "super app" lists its verticals; it reads as menu, not promise.
3. **Figures as proof, set large.** Uniswap's stat grid ($4.0T), Composer's $37B+ strip, Wealthsimple's $1,000,000, Gemini's 4% and 2,500+, Polymarket/Kalshi percentages. None use a true mono face; tabular sans is the norm.
4. **Dark first screen.** Rainbow, Uniswap, Kalshi, Polymarket, Wealthsimple, and Phantom's dark-gradient card. Light heroes are the minority (Family, Composer, Trade Republic), which makes a light paper hero stand out in this category.
5. **Single pill CTA, often "Download", plus a QR tile.** Phantom, Family, Rainbow (with QR), Gemini, Trade Republic (QR card). Inputs in the hero are rare: only Uniswap (swap amounts) and Wealthsimple (email).

### 3 strongest heroes and why
1. **Composer:** The only true poster. A ~170px wordmark with flat colour blocks overlapping and recolouring the letters creates an instantly memorable image with zero photography. Weak on clarity, strongest on eye-catch and uniqueness.
2. **Gemini:** One flooded colour, one glowing orb, orbit lines with labelled stops, phone centred. It turns a feature list into a picture of a system, and the warm glow is conceptually a sun. Clarity suffers from "Trade it all." being vague.
3. **Rainbow:** Quiet dark layout where the only colour is the rotating chip inside the headline. It is the clearest message in the group (what, where, how) and the motion is meaningful, not decorative.
Honourable mention for clarity: Uniswap, because the hero is the tool. Honest note: Polymarket and Kalshi are famous but their homepages are ordinary dashboards with no hero at all.

### 3 hero concepts for Sorelia
1. **"Sun in orbit"**
   - Idea: The sun disc travels along thin ink orbit lines around a phone; each orbit stop is a store category, and the phone answers with which card wins there.
   - Layout: Paper #f3f3f1 page, dark #141517 inset rounded frame centred (~1100x560) holding the phone; orbit ellipses extend beyond the frame onto the paper; headline above the frame, 1 line.
   - What moves: The sun (with its ink band) glides to the next stop every ~3s; the stop label brightens; the phone screen swaps to that category's result (figure in Geist Mono from sample data).
   - Headline: "Know which card to tap, before you tap."
2. **"The answer is the headline"**
   - Idea: A Rainbow-style rotating slot inside one sentence, set large, where the slot is a category chip and the answer card appears beside it.
   - Layout: Left-aligned headline over ~60% width at ~88px Geist semibold, tight tracking; right 40% the dark frame with a phone showing the current answer. Sun mark small top left.
   - What moves: The chip cycles Groceries, Gas, Dining, Travel (category glyph plus word, sun yellow fill, ink text); the multiplier on the phone rolls like an odometer in Geist Mono.
   - Headline: "The card that pays most at [Groceries]." Sub: "547 stores. Nothing leaves your phone."
3. **"Poster sun"**
   - Idea: Composer's overlap trick with one colour: a giant flat sun disc behind and over a huge headline, its ink band slicing through the letters and inverting them.
   - Layout: Paper page, headline at ~11% of viewport width across 2 lines, left aligned; the ~700px sun disc sits right, half off the edge, overlapping the last words; under it a working store search input (Uniswap-style) in a dark pill.
   - What moves: On load the band slides down across the disc and through the text (letters flip ink to paper where it passes); typing a store in the input makes the disc pulse once and returns the best card from sample data.
   - Headline: "Every swipe, the right card." Input placeholder: "Where are you paying?"

## B.5 B2B fintech


Sites: rho, pilot, arc-fin, increase, column, mollie, sardine, evervault, qonto, slash, midday. All 11 sheets present (midday arrived late but is complete). Qonto's hero is mostly hidden behind a centred cookie modal; reviewed from what shows around it, the raw desktop shot and the text. Sizes below are rough px at 1440 wide.

### rho (https://www.rho.co/)
- **First impression (one line):** Black starfield with a centred white headline. Polished, but it reads like most AI-era fintech pages.
- **Layout:** Single centred column. Pill badge at y~160, headline 2 lines at y~220-380, 2-line subhead, then one row with an email input plus three buttons, then a small legal disclaimer. The visual (a dark product window) starts at the fold edge, roughly y~900. Text takes the top 45%; the rest is starfield.
- **The one thing that grabs you:** The particle starfield, whose white dots drift (some are smeared). It sets a mood but says nothing about the product.
- **Visual:** Abstract particle field. Below that, a dark product frame (balance table "Here's your balance across all accounts") in a black rounded rectangle with corner handle squares, styled like a design-tool selection box.
- **Type:** Headline ~76px, regular/light weight, sentence case, neutral tracking, 2 lines. A mono pill ("RHO IS LIVE ON PRODUCT HUNT") with a mint square bullet. Mono section eyebrows further down ("SCALES WITH YOU").
- **Colour:** #0b0b0c black, white text, mint accent #5fe3c0 on the primary button. Three colours.
- **Copy:** "Business banking for the AI era". Subhead is 2 lines (~30 words) promising 24/7 real human support. CTAs: Open Account / Request Demo / AI Demo. No proof number in the hero.
- **Nav and CTAs:** Full-width black bar: logo, 4 links, Login, Request Demo, mint "Open Account" pill. The hero has 1 email input and 3 buttons, which is too many.
- **Signs of motion:** Smeared particles mean the starfield animates. The second screen has a curved list (Cards / Treasury / Savings / Checking) rotating on an arc with a "LAUNCHING..." mono label, and a fading headline ("Easy to start" at low opacity) that implies scroll-reveal.
- **Below the hero:** The product window, then a faded logo row, then the rotating product-name wheel.
- **Phone:** Headline goes to 3 centred lines at ~40px. The starfield holds up. The cookie sheet eats the bottom half.
- **Score:** eye-catching 6/10, uniqueness 4/10, clarity 6/10
- **Steal for Sorelia:** The rotating arc list of words in a dark frame, used for store categories ("Groceries / Gas / Dining / Travel") swinging past a fixed sun marker. The word that lands at the marker is the moment a card gets picked.
- **Avoid:** Three CTAs plus an input plus a disclaimer in one hero row. Too many choices.

### pilot (https://pilot.com/)
- **First impression (one line):** A typical services-company hero in deep purple with a dashboard collage. Clear, safe and forgettable.
- **Layout:** Centred stack. Pink promo bar, purple nav, a G2 rating row, a 2-line headline at y~280-380, then a ~650px-wide product-UI collage centred at y~430-800 with a yellow GET STARTED pill under it. The collage fills ~45% of the screen.
- **The one thing that grabs you:** The yellow CTA pill on purple, because it is the only warm thing. The dashboard collage is too small and too grey to carry the page.
- **Visual:** Product UI collage. A flat table/chart card, with a "Net income $17,560.45" card and a "Federal Income Tax" checklist card floating off its corners on white cards with soft shadows, over a faint grid.
- **Type:** Headline ~52px, semibold geometric sans, sentence case, 2 lines, white. Mono caps for the nav CTA, buttons and the "TRUSTED BY 4,000+" eyebrow.
- **Colour:** #2a1460 purple, a slightly lighter purple grid, yellow #ffd23f CTA, pink #f59bf0 promo bar, white UI cards. Five colours.
- **Copy:** "Accounting and tax services for small businesses and startups". It describes the category, with no hook. No subhead in the hero. CTA "GET STARTED". Proof is "4.7 (142 reviews)" and "4,000+ businesses".
- **Nav and CTAs:** Bar nav with dropdowns, SIGN IN plus a yellow pill. One hero CTA. No inputs.
- **Signs of motion:** None visible. A small purple toast card ("You can afford a $75K hire in Q2") hints at an animated insight popping in.
- **Below the hero:** A logo bar on purple, then a pale cyan section with zig-zag feature rows (UI screenshot on a cyan dotted panel + line icon + headline).
- **Phone:** The headline goes to 4 lines and the collage shrinks to an unreadable thumbnail. The yellow CTA becomes full width, which is the best part.
- **Score:** eye-catching 4/10, uniqueness 3/10, clarity 8/10
- **Steal for Sorelia:** The small floating "insight toast" over the UI, a single plain sentence of the answer, as a pattern for Sorelia's answer chip ("Use the blue card here") over the phone frame.
- **Avoid:** A collage of tiny dashboard cards that turns to mush on a phone.

### arc-fin (https://arc.tech/)
- **First impression (one line):** Grey paper, a centred light headline and a large tilted dashboard. Calm and competent, but generic.
- **Layout:** Centred stack. Black announcement bar, then a nav, then a 2-line headline at y~190-330, a 2-line subhead, and two buttons at y~470. The dashboard (~1150px wide) is tilted back in 3D perspective from y~590 and runs past the fold. Text takes the top 60%.
- **The one thing that grabs you:** The tilted dashboard with a huge figure "Your total assets are $12,085,769.59". The perspective tilt adds the only depth on the page.
- **Visual:** Product UI on a white plane with a slight X-rotation and a soft shadow, cropped by the fold.
- **Type:** Headline ~60px, light/regular weight, sentence case, neutral tracking, 2 lines, near-black. The subhead is ~15px grey. No mono.
- **Colour:** #f2f2f0 background (close to Sorelia's #f3f3f1), ink #1c1c1c, dark teal #1f5c55 primary button. Later cards use muted pastel blue, sage and sand. Three colours in the first screen.
- **Copy:** "Intelligent cash management for technology companies". Subhead ~20 words. CTAs: "Get started >" / "Book a demo". The only number is the UI balance, which is decoration.
- **Nav and CTAs:** Minimal bar: logo, 3 links centred, Log in and an outlined Get started. Two hero CTAs.
- **Signs of motion:** The tilted plane suggests it flattens on scroll.
- **Below the hero:** "Cash Management accounts built for scale" with 3 pastel cards, each holding a small floating UI snippet and a tag chip.
- **Phone:** The headline goes to 4 lines at ~34px, and the dashboard becomes a small flat thumbnail. The tilt is lost.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 7/10
- **Steal for Sorelia:** A product surface that starts tilted back and flattens to face the viewer on scroll, done with a phone instead of a desktop dashboard on the same #f3f3f1 paper.
- **Avoid:** A light-weight headline at 60px on grey paper with nothing else bold. It reads as polite, and it would bury Sorelia's sun.

### increase (https://increase.com/)
- **First impression (one line):** Huge folded ribbon in lime-to-blue gradient. The most graphic hero in the group, and it sells "infrastructure" without any UI.
- **Layout:** Left-aligned text block in the top-left quarter: badge at y~140, a 3-line headline at y~190-330 and two buttons at y~385. A 3D zig-zag ribbon sweeps from bottom-left to top-right, takes ~70% of the screen and sits behind the text area on the right. A hairline frame grid (thin vertical rules at x~140 and x~1300) shows.
- **The one thing that grabs you:** The ribbon: 4 extruded folds with a lime #d4f53c to green to cyan #2bb8f0 gradient, flat-shaded faces, big and confident. It works because it is one shape, fills the screen and suggests rising volume.
- **Visual:** Abstract 3D: flat-lit extruded ribbon with hard facet shading, no texture, cropped by the viewport on the top and right.
- **Type:** Headline ~40px semibold. Two-tone: the bold black first sentence "Banking for ambitious technology companies." runs into a grey regular second sentence. 3 lines, sentence case. Later screens reuse the same black-then-grey two-tone pattern.
- **Colour:** White #ffffff, ink #111, lime #d8f34a badge, mint #3de0b0 CTA, ribbon gradient lime/green/cyan/blue. About 5 colours, all in one family.
- **Copy:** "Banking for ambitious technology companies." Subhead "Build great financial products with an API-first bank" is fused into the headline. CTAs: Contact sales / Sign up. Proof numbers come just below ($500B+, 99.9999%, 9M+), set in light ~40px numerals.
- **Nav and CTAs:** Thin bar: wordmark in caps, 6 links, Sign in and a dark "Sign up" pill. Two hero CTAs.
- **Signs of motion:** The logo row is cut off at both edges ("eck", "Elise"), so it is a marquee. The code block later has a blinking caret.
- **Below the hero:** A marquee of customer logos, then 3 big stat numerals, then a bento grid of product cards (code editor, card issuing, ledger chart, compliance form, loan table).
- **Phone:** Text stays left-aligned and readable. The ribbon gets cropped to a corner wedge, but the colour still carries.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 6/10
- **Steal for Sorelia:** The two-tone headline: a bold ink first sentence and a grey second sentence in one paragraph. It fits Geist with no italic or serif. Also one big flat-shaded shape, which for Sorelia would be the sun disc itself, cropped by the viewport.
- **Avoid:** A gradient ribbon that only means "scale". Sorelia's shape should say something (the sun and the band), not be decoration.

### column (https://column.com/)
- **First impression (one line):** Dotted world map with a route line. Classy but expected for a bank, and it is mostly pale.
- **Layout:** Headline block on the left at y~350-500 (FDIC chip, 2-line headline, 2-line subhead, 2 buttons). A full-bleed halftone world map takes the whole hero behind the text. A dotted route line runs from the Americas towards Europe and ends at a small floating UI card at x~920. Logo row at the bottom edge.
- **The one thing that grabs you:** The dotted path with its end-point dot, a thin line leaving the text and travelling. Small, but it gives the eye a direction.
- **Visual:** Abstract halftone dot map in a cyan-to-green gradient, very low contrast, plus a tiny product card (transfer list) with a soft shadow.
- **Type:** Headline ~50px bold, tight tracking, navy #1a1f4d, sentence case, 2 lines. Mono caps eyebrow chips ("TRUSTED AT SCALE", "DEVELOPER FIRST") in boxed tags.
- **Colour:** Off-white #f6f7f8, navy ink, a teal-to-blue dot gradient, an indigo #3e4cb0 announcement bar. Four colours.
- **Copy:** "Move, hold, and lend the dollar at scale". A verb triplet. Subhead ~18 words. CTAs: "Sign up >" / "Documentation". Proof numbers come in the next section ($4.5T+, 99.999%, No. 1, $100B+) in teal numerals.
- **Nav and CTAs:** Thin bar: lowercase wordmark, 4 links with dropdowns, Sign in and an outlined "Get started" with a chevron. Two CTAs.
- **Signs of motion:** The route line is part-dotted, part-dashed, which reads like it is drawing itself. The second screen's dot scatter has fading vertical trails, so the dots rise.
- **Below the hero:** "Moving hundreds of billions a month" two-tone headline (navy plus grey), a rising dot chart and 4 stats, then a customer tab switcher with an orange account card.
- **Phone:** The map moves above the text and the route line stays. The headline drops to ~28px on 2 lines. That works well.
- **Score:** eye-catching 5/10, uniqueness 5/10, clarity 7/10
- **Steal for Sorelia:** A thin dotted path drawn from the headline to the answer: a line that travels from a store name to the winning card slot. It gives direction without adding anything heavy.
- **Avoid:** A full-bleed visual so pale (dots at ~20% contrast) that it barely registers, which wastes the hero.

### mollie (https://www.mollie.com/)
- **First impression (one line):** A giant headline with a rolling last line over an editorial café photo. Warm and real.
- **Layout:** Asymmetric. Left: mono eyebrow at y~183 and a headline at x60, y~210-380, ~800px wide. Right column (x~1040): 3-line subhead and 2 buttons, top-aligned with the headline. Below at y~437, a full-width rounded photo/video panel (1400x460+) with an inset ~20px margin runs past the fold. Text takes ~40% of the screen and the photo ~55%.
- **The one thing that grabs you:** The rolling headline. "The platform for" stays fixed in black while the second line cycles vertically ("every payment / fast, flexible funding / managing your money / less financial admin / your next market"), grey and half-clipped mid-roll. It is big (~90px) and it moves, so you read it.
- **Visual:** Photography/video. A top-down café counter (cookies, milk jug, natural daylight), desaturated and warm. A small translucent UI toast ("Payment approved - €24.50") floats over the photo. Thumbnails at the bottom (ONLINE / IN-PERSON / CAPITAL / BUSINESS ACCOUNTS) switch scenes.
- **Type:** Headline ~90px, regular weight, tight negative tracking, sentence case. Two-tone: the fixed line in black #111 and the rolling line in grey #777. Mono caps eyebrow and thumbnail labels.
- **Colour:** White, ink, dark brown #3b2a20 CTA, a warm beige #f4f1ec secondary button, photo tones. Effectively 3 colours plus the photo.
- **Copy:** "The platform for [every payment]", a fixed stem plus a rotating payoff. Subhead ~25 words. CTAs: "Get started now" / "Contact sales". Proof is the eyebrow "350,000 businesses".
- **Nav and CTAs:** Plain bar: lowercase wordmark, 5 links, Contact, Login and a brown "Sign up" pill. Two CTAs, no input.
- **Signs of motion:** The rolling text is caught mid-transition. The video panel has scene thumbnails like a carousel. The UI toast fades in over the video.
- **Below the hero:** A logo row, then a 2x5 grid of product links with icons, then 2 big feature cards ("Accept 38 payment methods" with a grid of method icons; the terminal devices).
- **Phone:** The headline shrinks to ~26px and centres, losing its scale. The photo panel with 3 stacked toasts ("Payment received", "Fraud attempt blocked", "...added to your checkout") is better than on desktop.
- **Score:** eye-catching 8/10, uniqueness 6/10, clarity 7/10
- **Steal for Sorelia:** A fixed stem with a rolling store name: "Best card at [Costco / Shell / Starbucks...]", ink stem plus a grey rolling slot, and the card answer updating in sync below. This is the strongest pattern for Sorelia in the group. Store names are allowed; card art and issuer names are not.
- **Avoid:** Shrinking the rolling headline to 26px on phone. Sorelia is phone-first, so the roll has to stay big there.

### sardine (https://www.sardine.ai/)
- **First impression (one line):** A soft blue-grey gradient with a cropped agent dashboard on the right. Competent, enterprise, interchangeable.
- **Layout:** Two columns, about 50/50. Left: a marquee pill at y~177, a headline at y~225-340, an odd ~80px gap, a 3-line subhead at y~437 and an email + button combo at y~570. Right: a dark-sidebar product window bleeding off the right edge from x~727, y~203.
- **The one thing that grabs you:** The empty space after "platform for", where a rotating word is mid-swap ("financial crime", ghosted on phone). Here the gap reads as a bug.
- **Visual:** Product UI (an "Agents" list with skill chips), washed out at ~40% opacity with a mouse cursor and a send button mid-animation. Cropped by the viewport.
- **Type:** Headline ~60px semibold, tight tracking, slate #4a5068 rather than black, sentence case, 2 visible lines plus a rotating third. Mono caps in the WHITEPAPER chip and later in "PRODUCT" eyebrows.
- **Colour:** Pale blue-grey gradient #e8edf5, slate ink, navy #141a4a announcement bar, a blue #3b4bdf chip. Four colours. Lavender cards come later.
- **Copy:** "The agentic risk platform for [financial crime]". Subhead ~25 words. CTA "Contact us" with an email field. No number in the hero; the Forrester badge is in the top bar.
- **Nav and CTAs:** Bar nav, 6 links, Log in and a dark "Contact us" pill. One input and one button.
- **Signs of motion:** A ticker chip with clipped text on both sides (marquee). The rotating headline word. An animated cursor in the UI demo. Ghosted logos under the email field, fading in.
- **Below the hero:** "Risk operations at machine speed" with 2 product cards (light and dark) holding chart UIs, a whitepaper banner with a book mockup, then an isometric illustration.
- **Phone:** The rotating word shows ghosted on its own line, which works better than desktop. The cookie modal covers the rest.
- **Score:** eye-catching 4/10, uniqueness 3/10, clarity 5/10
- **Steal for Sorelia:** Nothing new. It is the same rotating-word pattern Mollie does better. One lesson: reserve the rotating slot's height so the line never collapses into a gap.
- **Avoid:** A washed-out product screenshot with a fake cursor as the hero visual. It looks unfinished.

### evervault (https://evervault.com/)
- **First impression (one line):** Dark violet-black with a centred headline above a live transaction table. The table is the hero and it is the best part.
- **Layout:** Centred stack. Headline 2 lines at y~200-330, a 3-line subhead, 2 pill buttons at y~480, a logo row at y~575, then from y~668 a 2-panel UI: a left toggle list (~310px) and a right transaction table (~870px), running past the fold. Text takes ~55% and the UI ~35% above the fold.
- **The one thing that grabs you:** The transaction rows: mono IDs "EV:QKTC:XX3AMU87FW", card-brand chips, processor tags, a green "APPROVED" and right-aligned amounts. A total ("$51,371.81") and an acceptance rate ("94.2%" in green) sit at the bottom. It looks like a working system, not a marketing image.
- **Visual:** Product UI rendered as a live data feed. A dark card with hairline borders on near-black, no tilt, no shadow tricks. A purple light bloom appears in the next section.
- **Type:** Headline ~64px medium, sentence case, 2 lines, white, centred. The subhead is grey ~17px. Mono for token IDs and the "ALWAYS ON" chips. Tabular figures for amounts.
- **Colour:** #0a0612 violet-black, white, purple #7b4dff accents (toggles, chat bubble, badges), green #3ccf7a for APPROVED. Four colours.
- **Copy:** "Take control of your payments". Imperative, 5 words. Subhead ~28 words. CTAs: "Book a demo ->" (light pill) / "Get started" (dark pill). Proof is a logo row. The numbers in the table are sample data.
- **Nav and CTAs:** Floating inset pill nav (rounded capsule holding 7 links) between the logo and the right-hand CTA. "Talk to an Expert" pill. Two hero CTAs.
- **Signs of motion:** The table rows look like they stream in (repeated $1,240.00 rows, an "adyen" tag cut by the cookie toast). Toggles on the left (BIN Lookup on, Apple and Google Pay off) suggest that flipping them changes the feed.
- **Below the hero:** "Modular components for modern payments" over a purple gradient glow, then a 3-column product list with icons and New/Free badges, then compliance badges.
- **Phone:** The nav collapses to a pill. Headline 2 lines at ~32px. The UI table is pushed below the first screen, so the best element disappears.
- **Score:** eye-catching 7/10, uniqueness 6/10, clarity 6/10
- **Steal for Sorelia:** A live feed of decisions as the hero: rows of "store, category, the card it picked, rate" in Geist Mono, streaming in, each ending in a sun-yellow pick marker. Toggles on the side for the cards you carry, so switching one off reshuffles the picks. Rates must be real values from Sorelia's data.
- **Avoid:** Pushing the proof object below the fold on phone. Sorelia's feed must be in the first phone screen.

### qonto (https://qonto.com/en)
- **First impression (one line):** Heavy black headline over a curved carousel of lifestyle photos. Only partly visible because a cookie modal covers the centre.
- **Layout:** Centred. Trustpilot row at y~186, then a big 2-line headline at y~225-335, a 1-line subhead, a CTA (hidden by the modal), then at y~545-870 a horizontal carousel of 5 rounded photo cards. The outer cards bend away in perspective, like the inside of a cylinder.
- **The one thing that grabs you:** The curved carousel. The edge cards are skewed and shrink, so the strip feels like a wraparound wall. It turns a plain image row into an object.
- **Visual:** Photography plus 3D chart fragments: a laptop with a dashboard on a desk, a dark card close-up, a hand holding a payment terminal and a black card, and a bar/line chart card. Warm, natural light, matte.
- **Type:** Headline ~80px bold, tight tracking, near-black, sentence case, 2 lines, centred. No visible mono.
- **Colour:** Light grey/white, ink #111, a black CTA, a sand promo bar, warm photo tones. About 3 colours.
- **Copy:** "Business banking that connects all your numbers." Subhead is 1 line. CTA "Open an account". Proof is "4.8 of 5 Trustpilot", then "750,000+ clients" below.
- **Nav and CTAs:** Bar nav with 6 links, a language switch, Sign in and a black "Open an account" button. One hero CTA.
- **Signs of motion:** The curved carousel implies continuous horizontal drift.
- **Below the hero:** A black band with 3 trust facts (Made in France flag, 750,000+ clients, 24/7 support), then a dark bento grid of product cards with phone and card renders.
- **Phone:** The modal covers almost everything. The carousel shows 2 cropped cards at the bottom.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 6/10 (the modal hides too much to judge fully)
- **Steal for Sorelia:** The cylinder-curved strip, used for a row of store tiles (category icons or store names) that drifts around the phone frame. It adds depth with no 3D engine.
- **Avoid:** A cookie modal centred over the headline. If Sorelia ever needs consent UI, it must never sit on the hero.

### slash (https://www.slash.com/)
- **First impression (one line):** A cinematic product shot in black and grey, with a serif headline. The most premium-feeling hero here, but it leans on card art and serif, both banned for Sorelia.
- **Layout:** Left text block at x~145, y~195-450 (rating pill, 1-line headline, 2-line subhead, email + button). The 3D render takes the right 65%: a phone lying on a speckled concrete block, a white card on its screen, a light beam from top-left.
- **The one thing that grabs you:** The light shaft hitting the phone on the concrete block. Hard, theatrical lighting on one object. It works because everything else is near-black.
- **Visual:** 3D physical object render: a phone with a card on screen, on a terrazzo plinth, with a volumetric light beam and deep shadows, cropped by the fold.
- **Type:** Headline ~68px serif, regular weight, sentence case, 1 visible line. The text shows a rotating word ("Slash the [fees / friction / fine print]"). Sans subhead. A later section mixes in an italic serif ("A strong financial foundation").
- **Colour:** #0a0a0a black, white, mid greys, a tiny blue NFC glyph. Effectively monochrome, 2-3 colours.
- **Copy:** "Slash the fees, the friction, the fine print". A brand-name pun with a cycling object. Subhead 1 sentence (~12 words). CTA "Get Started" with "What's your email?". Proof: "4.8 stars 600+ reviews" and "$25bn+ in annual payments" under the fold.
- **Nav and CTAs:** Bar nav with a hairline bottom border: wordmark, 6 links, Sign In and an outlined "Get Started" pill. One input and one button.
- **Signs of motion:** The rotating headline word. The light beam and the soft glow suggest a slow camera move.
- **Below the hero:** "Trusted by 10,000+ businesses" with dark customer video cards and small stats, then "A strong financial foundation" with 3D shield and credit-approval UI cards.
- **Phone:** It adapts well. The headline stays 1 line, the email + button stay side by side, and the render crops to the phone on rock. Still moody.
- **Score:** eye-catching 8/10, uniqueness 6/10, clarity 6/10
- **Steal for Sorelia:** One hard light source on one object, done in Sorelia's language: the sun disc as the light source casting a warm shaft across a plain phone on #f3f3f1 paper. Same drama, but in daylight instead of nightclub black.
- **Avoid:** Serif and italic headlines plus card art in the hero. All three are on Sorelia's banned list.

### midday (https://midday.ai/)
- **First impression (one line):** Black, serif, centred, with a product screenshot in a grainy grey spotlight. Tasteful and quiet, nearly a template.
- **Layout:** Centred stack. Pill at y~240, a 2-line headline at y~280-420, a 2-line subhead, one white button at y~565, a fine print line and a row of 6 tiny integration icons. The product window starts at y~710 inside a ~1250px grainy gradient panel and continues through the next screen. Text takes ~70% of the first screen.
- **The one thing that grabs you:** The noisy grey-to-black gradient behind the app window, like a soft spotlight on film grain. It adds texture to an otherwise flat black page.
- **Visual:** Product UI (dark dashboard "Morning Viktor" with KPI tiles and an "I want to..." assistant prompt), framed flat on a grain-textured gradient panel. No tilt.
- **Type:** Headline ~68px serif, regular weight, sentence case, 2 lines, white. The subhead is grey sans ~17px. No mono.
- **Colour:** #0c0c0c black, white, greys only. 2 colours. The grain adds tone.
- **Copy:** "The business stack for modern founders". Subhead ~20 words listing features. CTA "Start your trial", with "14-day free trial · Cancel anytime" under it. No proof number.
- **Nav and CTAs:** Sparse bar: a sun-like asterisk logo on the left, 4 grey links and Sign in on the right. One CTA.
- **Signs of motion:** The assistant prompt with "I want to..." suggestions implies typing. "How it works" has a vertical stepper with one active item and faded ones (scroll-driven). The gradient panel may be shader-animated.
- **Below the hero:** A sticky "How it works" stepper (transactions unified, invoices, reconciliation) beside an empty frame that fills on scroll.
- **Phone:** It keeps its stack and the serif stays elegant. The app window becomes an unreadable thumbnail.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 6/10
- **Steal for Sorelia:** Film grain on the gradient panel behind the product frame, but warm: a fine grain on a soft #ffc02e sun glow behind the phone, so the hero feels lit rather than flat.
- **Avoid:** Serif headline plus all-grey palette. Without colour, the product has no signature.

### Group synthesis

### 5 recurring patterns
1. **Centred headline, then a big product window at the fold** (rho, pilot, arc-fin, evervault, midday). The default B2B fintech hero. The product sits half below the fold and works as a scroll cue, but on phone it shrinks to an unreadable thumbnail every time (pilot, arc-fin, midday, evervault).
2. **Rotating word in the headline** (mollie, sardine, slash, rho's word wheel below the fold). A fixed stem plus a cycling payoff. Mollie does it best because the roll is huge and shown mid-motion. Sardine shows the failure mode: an empty gap when the slot is not reserved.
3. **Two-tone headlines: ink for the claim, grey for the rest** (increase, column, mollie, and rho's faded scroll headings). A cheap and effective hierarchy with no italic or serif needed.
4. **Mono caps for eyebrows, chips and data** (rho, pilot, column, mollie, sardine, evervault). Mono marks the system and data layer. Evervault is the only one that uses mono for real data (token IDs) rather than as a label style.
5. **Proof numbers kept out of the hero and placed in a stat band right below** (increase, column, slash, qonto). Big light numerals ($500B+, 99.9999%), not inside the headline. Ratings pills ("4.8 stars") sit above the headline instead (pilot, slash, qonto).

Also common: an announcement bar on top (9 of 11), dark heroes (rho, evervault, slash, midday) and a cookie UI that wrecks the first screen (qonto, sardine, column, slash).

### The 3 strongest heroes
1. **Mollie.** The only hero where the headline itself moves. The 90px rolling second line shows range ("every payment / funding / less admin") without adding a single UI card. The real, warm photo grounds it, and the floating toast ties the photo to the product.
2. **Increase.** One huge flat-shaded shape owns the screen and the copy stays small and confident in the corner. It is graphic, memorable at a glance and uses no product screenshot at all. The two-tone headline is well done.
3. **Evervault.** The hero visual is a believable working system: mono IDs, processor tags, APPROVED states and an acceptance rate. It proves the product by showing it decide. That is the closest analogue to what Sorelia does (pick the right route per transaction).

Honourable mention: Slash has the best lighting and mood, but it depends on card art, serif and black, none of which Sorelia can use. Famous but ordinary: Rho (starfield plus centred text), Pilot, Arc and Midday are all competent templates.

### 3 hero concepts for Sorelia
1. **"Rolling store, instant answer"**
   - Idea: Mollie's rolling headline joined to an answer.
   - Layout: A left-aligned Geist headline at ~96px desktop and ~56px phone. Line 1 is the fixed ink stem; line 2 is a reserved-height slot where store names roll in grey. To the right on desktop (below on phone), a phone frame shows one answer card: the sun mark, the store, the winning card's nickname and the rate in Geist Mono.
   - What moves: The store name rolls vertically every ~2s. In sync, the phone answer swaps and the sun disc's ink band slides to the new rate. The answer line has a brief yellow underline flash.
   - Headline: "Which card at [Costco]?" with the subhead "Sorelia picks from the cards you already carry. 547 stores, no bank login."
2. **"The decision feed"**
   - Idea: Evervault's live table, rebuilt for shoppers.
   - Layout: A two-tone headline on top, centred ("Every store has a best card. Sorelia knows which one you hold."). Below it, a full-width rounded panel on #f3f3f1 with hairline rows. Each row holds the store, a category chip, the chosen card (your nickname, never issuer art), the rate in Geist Mono, and a yellow disc dot marking the pick. On phone, the panel shows 4 rows and sits in the first screen.
   - What moves: Rows stream in from the top like a live log. A small "Cards in your wallet" toggle list on the side (desktop) or a top chip row (phone) lets the visitor switch a card off, and the feed re-picks with a short highlight.
   - Headline: "Every store has a best card." (ink) followed by "Sorelia finds it in the ones you carry." (grey)
3. **"Sun as the light source"**
   - Idea: Slash's single hard light plus Increase's single big shape, in daylight.
   - Layout: A giant #ffc02e sun disc (~900px) cropped by the top-right of the viewport, with Sorelia's thin ink band cutting across it, on #f3f3f1 paper with fine grain. The headline sits bottom-left in ink at ~88px. A phone stands in the sun's light with a soft long shadow; its screen shows the current store's answer.
   - What moves: On scroll, the ink band slides down the disc like the sun setting through a horizon line. Each band position reveals a different store and answer on the phone. The phone's shadow rotates slightly with the band.
   - Headline: "Know which card to use. Before you pay."

## B.6 AI and developer tools


Sites: twelvelabs, linear, vercel, raycast, arc, framer, runway, perplexity, elevenlabs, granola, attio, superhuman, cursor, resend, warp, posthog.
Reviewed from sheets/<name>.jpg (plus shots/twelvelabs-*.jpg and shots/linear-d.jpg at full size) and text.jsonl. TwelveLabs and Linear motion notes also use the live-visit context from the owner's session.

---

### twelvelabs (https://www.twelvelabs.io/)
- **First impression (one line):** A real camera feed with an AI that answers questions about it, live, on top of the footage. The product is the hero, shown working on real video.
- **Layout:** Hero is one rounded inset frame (about 1360x760, 40px margin from viewport edges, radius ~32px) on a white page; the frame takes ~85% of the first screen and the white gutter below shows the page "behind" it. Floating pill nav sits top-centre inside the frame (~355x64, light grey #d9d7d4 glass, radius ~16). Headline bottom-left at x=80, baseline ~600, occupying the left ~40% of the frame. Q&A panel bottom-right (~400x180, x~960, y~565), sitting across the footage diagonally opposite the headline. Video fills the whole frame edge to edge behind both.
- **The one thing that grabs you:** The question-and-answer panel over the footage. It types a plain question ("Did the robot clear the dishes and wipe the counter?"), then a mono timestamp chip (00:00:06) and a terse verdict ("Not done: mug and plate in the sink, counter half wiped."). It works because it proves the claim in the headline in one exchange: you see the input (the video), the question, the evidence pointer (timestamp) and the answer at once. The answer is specific and slightly funny (the robot failed), which reads as honest rather than marketing.
- **Visual:** Real-world video, full bleed inside the rounded frame. Treatment: darkened (~45% black overlay, warm kitchen light pushed to brown), and rendered through a fine character/dot mosaic. At phone size the texture is clearly an ASCII grid: rows of orange and grey glyphs ("(((", "$$$", digits) that pick up the image's brightness, so the footage looks like it is being read by a machine. On desktop it reads as a fine dot/scanline screen. Scenes cycle (robot in a kitchen, trucks at a port gate) with a new question per scene, e.g. "Log every vehicle leaving through the gate." Depth comes from three planes: textured video, glass answer panel, crisp white type.
- **Type:** Headline "The video understanding platform", ~84px on 1440 (about 6% of viewport width), regular weight (~400), sentence case, tight tracking (~-2%), 3 lines, white. Subhead ~19px, white at ~80%. Grotesk with slightly quirky geometry (TwelveLabs' own sans; looks close to a wide-ish Neue Montreal). Mono only in the timestamp chip (black chip, white mono ~12px, 1px light border). No two-tone styling.
- **Colour:** Footage browns and greys, white type, near-black #161616 for the nav CTA and timestamp chip, light warm grey #e3e1de for the nav pill. Effectively 3 colours plus the footage; the orange in the ASCII glyphs is the only warm accent and it comes from the video, not the brand.
- **Copy:** "The video understanding platform" (category claim, 4 words). Subhead one line: "Everything a camera sees, turned into intelligence people and machines can act on." CTAs: "Try for free" (solid white) and "Contact sales" (outline). No numbers in the hero; the only figure is the timestamp, which is evidence, not a stat. Next section uses "Sample footage, 2,140 videos" as a real-feeling count.
- **Nav and CTAs:** Floating centred pill: hamburger square, logo, black "Try for free". Two hero CTAs plus the nav CTA. No input fields in the hero.
- **Signs of motion:** Plenty. Video playback; scene cycling; the question types in character by character; the answer streams in with a scramble-decode effect (characters flicker through random glyphs before settling); the timestamp chip appears between question and answer. Below, three narrow vertical capsules (~52x450) are mid-expansion: on scroll they widen into video cards with labels sliding in ("Al..." clipped at the bottom), a reveal-by-aperture effect.
- **Below the hero:** White section, centred two-line statement "For the stories we create. / And the world we build." (~48px), then the three capsule video slits that open on scroll. Then a dark (#141414) section "One platform. Every layer of understanding." with a segmented control for the three models (Marengo / Pegasus / Jockey, each with a small horse-family icon) and a live search demo: input "a woman in a red |" with a caret, filter tabs Text / Audio / Image / Image + text, a mono "2,140 videos indexed" status with a pink dot, and a result grid of video thumbnails.
- **Phone:** The best version of the hero. The rounded frame stays (16px margin), the nav pill becomes full width, and the Q&A panel moves to the top directly under the nav, full width, so the very first thing you read is the question and answer, then the headline below at ~68px. The ASCII texture is more visible at this scale and looks great. The headline is pushed below the fold by the panel (only "The video" visible above the cookie sheet), which is a fair trade here because the panel explains more than the headline does.
- **Score:** eye-catching 9/10, uniqueness 9/10, clarity 9/10
- **Steal for Sorelia:** The whole mechanic, translated: a real scene in a rounded inset frame, a glass panel that types the user's question, a mono chip as the evidence, and a short streamed answer. See "TwelveLabs, taken apart" below.
- **Avoid:** The darkened, desaturated footage. It makes the page moody and heavy; Sorelia is sunlit paper, so any photo/scene should stay bright and the glass panel should be ink on light, not a dark block on a dark image.

#### TwelveLabs, taken apart (for the build)
1. **Frame:** page background shows as a 24 to 40px border around a rounded rectangle (radius ~32 desktop, ~28 phone). The hero lives entirely inside it. This is the same "window inset on a border" move as Linear, but with a photo instead of a UI.
2. **Texture layer:** the video is drawn through a glyph or dot grid (cell ~6 to 8px). It turns ordinary stock-like footage into something that looks machine-read, and it hides compression artefacts. It also makes the frame feel like a screen rather than a photo.
3. **The exchange, in order:** (a) panel fades in empty with a speech-bubble icon; (b) question types at roughly 30 to 40 chars per second, plain language, ends with "?" or is an instruction; (c) hairline divider; (d) mono timestamp chip pops in; (e) answer decodes with scrambled glyphs resolving left to right over ~600ms; (f) hold ~3s; (g) crossfade scene and repeat with the next question.
4. **Why it converts:** question in the user's own words, answer that is short, specific and checkable, and a pointer to the evidence. No numbers are invented; the timestamp is the proof.
5. **Sorelia translation:** frame = rounded paper-coloured inset; scene = a bright, generic store moment (a checkout counter, a fuel pump, a café counter) with no logos and no card art, possibly drawn through a fine halftone of sun-yellow dots instead of ASCII; question = what the user would ask at the till ("Which card here?" or "Paying for groceries."); chip = the store category in Geist Mono (GROCERY, FUEL, DINING) rather than a timestamp; answer = the card to use, decoded in, shown as a Sorelia-styled plain card slab (colour block plus the user's nickname, never issuer art). Any multiplier shown must come from Sorelia's real data for that card and category; otherwise show the decision only, not a figure.

---

### linear (https://linear.app/)
- **First impression (one line):** A dark app window sitting inside a white page, calm and expensive, with the product UI as the hero visual.
- **Layout:** White strip on top (~64px) carries the announcement ("Introducing the new Linear") and outlines the frame; the whole page below is a near-black rounded window (#0f1011, radius ~16, 8px white border left/right). Headline left-aligned at x=85, y~300 to 380, two lines; CTAs below at y~440; a "New Workbench" pill on the far right at the same height. Product UI screenshot starts at y~540 and runs off the bottom, ~1300px wide, so the first screen is ~45% text zone, ~40% UI.
- **The one thing that grabs you:** The product screenshot rising out of the bottom with a second floating panel (an agent chat "Trip summary build this") overlapping it at bottom right. It reads as a real workspace with work in progress, not a mock.
- **Visual:** Product UI, dark, crisp, cropped by the fold; slight top-edge fade; layered panels for depth (main app + floating agent dialog with a shadow).
- **Type:** ~44px headline on 1440 (~3%), semibold (~590), sentence case, tight tracking, 2 lines, white. Small for a hero, which makes it feel confident. Inter Display-like grotesk. Mono only in small labels below ("POWERING MORE THAN 50,000 COMPANIES", tracked caps).
- **Colour:** #0f1011 window, white text, grey #8a8f98 secondary, a single teal accent in the UI icons and a yellow star. 2 colours plus tiny UI accents.
- **Copy:** "Where your teams plan, build, and review software" (where + verbs triad). No subhead. CTAs "Get started" (light pill) / "Request a demo" (dark pill). Proof number "50,000 companies" sits under the fold with logos.
- **Nav and CTAs:** Bar inside the dark window, small links, "Sign up" white pill. Two hero CTAs plus a "New" pill link. No inputs.
- **Signs of motion:** Headline fades in on load (live visit). The UI panels look staged to slide up; the agent dialog likely animates in.
- **Below the hero:** Logo row, then "Build on a shared foundation." with a grey second sentence (two-tone headline), a flow diagram Intake > Plan > Build > Review with connector lines, then three feature cards with faint illustrations.
- **Phone:** Frame survives as a dark card on white; headline drops to ~24px, UI screenshot becomes a tiny unreadable thumbnail. The UI loses its punch on phone.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 7/10
- **Steal for Sorelia:** The inset window on a light border: Sorelia's dark frame (#141517) as a rounded window inside the #f3f3f1 page, headline fading in. Matches the existing "sunlit paper + dark frame" rule exactly.
- **Avoid:** A desktop-scale UI screenshot as the hero visual; on a phone-first product it shrinks to noise.

### vercel (https://vercel.com/)
- **First impression (one line):** The logo as a monument: a black triangle backlit by a white halo on a black page.
- **Layout:** Three columns on black. Headline left (x=12, two lines), the glowing triangle dead centre (~100px tall, halo ~250px), three short lines of copy right. Logo strip pinned at the bottom of the first screen. Lots of empty black; the triangle is ~5% of area but owns the screen.
- **The one thing that grabs you:** The triangle silhouetted by an eclipse-like glow. Pure brand mark used as the visual. Works because the mark is simple enough to carry it.
- **Visual:** Abstract / logo, 3D-lit (rim light), no product.
- **Type:** ~40px headline, regular, sentence case, tight, 2 lines, white. Geist. Right column ~11px. Phone uses Geist Mono for the subline "To ship apps and agents".
- **Colour:** #000, white, one blue "New" badge. 2 colours.
- **Copy:** "Agentic Infrastructure" (2-word category). Right-side triad: "For coding agents / To ship apps and agents / Automated by agents" (likely cycles). CTAs "Deploy now" / "Talk to sales". No numbers in hero.
- **Nav and CTAs:** Flat bar, three right-side buttons (Get a Demo, Log In, Sign Up). Two hero CTAs.
- **Signs of motion:** Right column lines look like a rotating set; the halo may breathe.
- **Below the hero:** "Build agents on infrastructure that thinks like them" with a customer chat UI and a stat line about the customer in two-tone grey/white.
- **Phone:** Centred stack, triangle above headline, full-width pill CTAs. Arguably cleaner than desktop.
- **Score:** eye-catching 7/10, uniqueness 6/10, clarity 4/10
- **Steal for Sorelia:** The mark as the hero object: the sun disc with its ink band, big and lit, as the centrepiece. Sorelia's mark is more distinctive than a triangle, so it would carry even more.
- **Avoid:** A two-word buzzword headline that does not say what the product does.

### raycast (https://www.raycast.com/)
- **First impression (one line):** Huge red diagonal slashes on black with a soft grain: a poster, not a website.
- **Layout:** Centred. Floating rounded nav bar (inset ~60px). Headline dead centre over the graphic, sub below, single CTA near the bottom with mono small print. Graphic covers ~70% of the screen.
- **The one thing that grabs you:** The red diagonal stripes (#ff3b3b to #b0001a) with a grainy, dithered edge and light falloff. Brand stripe motif scaled to fill the screen. Strong because of colour and scale.
- **Visual:** Abstract 3D/brand pattern, lit from top right, film grain.
- **Type:** ~40px, semibold, sentence case, 2 lines, white with shadow. Mono for "macOS Tahoe and Apple Silicon required" and "Install via Homebrew".
- **Colour:** #070a0d, red family, white. 2 hues.
- **Copy:** "Your shortcut to everything." Subhead ~2 lines. CTA "Download for Mac". No numbers.
- **Nav and CTAs:** Floating inset bar, one CTA in hero, one in nav.
- **Signs of motion:** Stripes likely animate or parallax; second screen shows a macOS window with a dock that cycles features.
- **Below the hero:** "Take shortcuts, not detours." two-tone, then a full simulated Mac desktop with the launcher (clipboard history) and a feature dock.
- **Phone:** Stripes crop to the top half, headline sits on them; works well.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 6/10
- **Steal for Sorelia:** Scaling the mark's geometry into the background: the ink band of the sun as a giant horizontal stripe crossing the hero, with grain on the yellow.
- **Avoid:** Text set directly on a busy graphic; legibility relies on drop shadow.

### arc (https://arc.net/)
- **First impression (one line):** A farewell letter, black page with faint handwritten signatures, not a product hero at all.
- **Layout:** Centred title block on a black band (~280px tall) with scattered grey signatures; a torn/wavy edge into white. Timeline below. Hero ~30% of screen.
- **The one thing that grabs you:** The signatures of team members in the background and the deckled edge. Human and emotional.
- **Visual:** Handwriting illustration, low contrast.
- **Type:** Serif headline (~44px) "A farewell to Arc". Serif is banned for Sorelia.
- **Colour:** #111, white, grey signatures. 2 colours.
- **Copy:** "A farewell to Arc" / "Arc is shutting down in 11 days". Real countdown number. CTA "Read announcement".
- **Nav and CTAs:** No nav. One CTA. Sticky bottom bar promoting Dia with "Download Dia".
- **Signs of motion:** Scroll-driven timeline (dots light up).
- **Below the hero:** Timeline, then "Bring your Arc setup to Dia" with tabbed feature cards.
- **Phone:** Same, compact; fine.
- **Score:** eye-catching 5/10, uniqueness 7/10, clarity 9/10 (for its purpose)
- **Steal for Sorelia:** Nothing for the hero; it is a shutdown notice. The deckled/torn edge transition is the only reusable detail, and it does not fit Sorelia's flat geometry.
- **Avoid:** Serif type.

### framer (https://www.framer.com/)
- **First impression (one line):** Standard dark SaaS: left-aligned headline, then a big product video of the editor with a glowing blue frame.
- **Layout:** Headline top-left (y~95), sub and CTA below, product video panel (~600x350) below that spanning the content width. Text 30%, video 60%.
- **The one thing that grabs you:** The neon blue outline around the canvas in the demo video. It is the only colour on screen.
- **Visual:** Product UI video with timestamp (0:36), agent chat on the right building a page.
- **Type:** ~38px, medium, sentence case, 2 lines. No mono.
- **Colour:** #000, white, electric blue #1f4bff glow. 2 to 3.
- **Copy:** "Framer is the pro website builder with a world-class design agent" (13 words; claim-heavy). Sub 1 line. CTA "Get started for free".
- **Nav and CTAs:** Bar. One hero CTA plus "Connect with" icons.
- **Signs of motion:** Video with visible duration.
- **Below the hero:** Logo grid, then a big editor screenshot.
- **Phone:** Video becomes a tiny glowing rectangle; headline breaks to 4 lines.
- **Score:** eye-catching 5/10, uniqueness 3/10, clarity 8/10
- **Steal for Sorelia:** Nothing; it is the generic dark product-video template. Framer is famous, the hero is ordinary.
- **Avoid:** "World-class" superlatives in the headline.

### runway (https://runwayml.com/)
- **First impression (one line):** Cinematic close-up photo in a rounded frame with white type on the lower left; a magazine cover for AI media.
- **Layout:** Rounded inset frame (~1400x300 visible, radius ~12) under a bar nav and a blue promo strip. Headline lower-left inside the frame. Cookie banner covers half the first screen on both sizes.
- **The one thing that grabs you:** The macro image of a dark curved surface with an orange light streak. Moody and expensive.
- **Visual:** Photo/generated still, dramatic lighting, cropped wide.
- **Type:** ~36px, regular, sentence case, 2 lines, white.
- **Colour:** Black, orange light, white; promo bar indigo #3b3bd6. 3.
- **Copy:** "Intelligent tools for scaling content and teams." Sub 2 lines. CTA "Try Runway for free". No numbers.
- **Nav and CTAs:** Bar with many dropdowns plus 3 right buttons. One hero CTA.
- **Signs of motion:** Likely a video loop in the frame.
- **Below the hero:** "Three platforms built on-top of the same Real-World Intelligence models" with three photo cards; then a tabbed "How Runway is Used" panel with a pencil sketch.
- **Phone:** Entirely covered by the cookie consent sheet in the capture.
- **Score:** eye-catching 6/10, uniqueness 4/10, clarity 5/10
- **Steal for Sorelia:** Nothing new beyond the rounded media frame, which TwelveLabs does better.
- **Avoid:** A headline that could belong to any company ("scaling content and teams").

### perplexity (https://www.perplexity.ai/)
- **First impression (one line):** No marketing page; the product itself, an empty search box asking "What do you want to know?"
- **Layout:** App shell: left sidebar (~140px), centred logo, question and a large input (~320x60) at ~35% height, two suggestion cards below. Rest is empty dark.
- **The one thing that grabs you:** The input. The page is a working tool on first load.
- **Visual:** Product UI only.
- **Type:** ~22px question, regular. Small UI type.
- **Colour:** #1c1c1e, white, teal #20808d cards. 3.
- **Copy:** "What do you want to know?" (rotates with "What should we work on?"). Placeholder "Ask anything…". No numbers.
- **Nav and CTAs:** Sidebar app nav, "Sign In", "View plans". One input field is the CTA.
- **Signs of motion:** Rotating headline (the h1 text contains multiple phrases); placeholder likely types.
- **Below the hero:** Nothing; the page is 900px tall (second and third screens are blank in the sheet).
- **Phone:** Centred question, input hidden behind cookie sheet; very empty.
- **Score:** eye-catching 3/10, uniqueness 5/10, clarity 7/10
- **Steal for Sorelia:** The hero as a working tool: a store search field on first load that answers immediately (Sorelia has 547 stores and works on-device, so this can be real, not a demo).
- **Avoid:** An empty dark void with no explanation for first-time visitors.

### elevenlabs (https://elevenlabs.io/)
- **First impression (one line):** Light, airy, a row of glossy gradient orbs like voice "planets" in a carousel.
- **Layout:** Headline top-left (2 lines), paragraph top-right, CTAs under headline. Below, a light grey rounded panel (~590x310) with three product tabs and a horizontal orb carousel, centre orb largest (~130px) with a play button.
- **The one thing that grabs you:** The orange/coral centre orb with play button. Tactile, colourful, invites a click to hear a voice.
- **Visual:** Abstract 3D gradient spheres, soft studio lighting.
- **Type:** ~36px, light/regular, sentence case, 2 lines. Wide grotesk. No mono.
- **Colour:** #fafafa, black, orb gradients (orange, purple, brown). 4+.
- **Copy:** "Bringing technology to life" (vague). Sub ~3 lines. CTAs "Sign up" / "Contact sales". A "$1 first month" promo bar.
- **Nav and CTAs:** Bar, plus pill tabs and a sticky "Sign up" in the panel. 3 CTAs.
- **Signs of motion:** Carousel arrows, partially cut orbs at edges, play buttons, orbs likely shimmer.
- **Below the hero:** Logo grid, then "Two platforms built on the same research foundation" with dashboard screenshots.
- **Phone:** Orb carousel survives, centre orb large; nice.
- **Score:** eye-catching 6/10, uniqueness 6/10, clarity 5/10
- **Steal for Sorelia:** A horizontal carousel of a few big round objects with the centre one in focus: Sorelia's sun disc could be the focused item in a strip of category discs.
- **Avoid:** A headline that names nothing ("Bringing technology to life").

### granola (https://www.granola.ai/)
- **First impression (one line):** Warm, editorial and human: big serif headline with a collage of a notes window, lime paper and video-call faces.
- **Layout:** Split: headline left (~45%), collage right (~50%) bleeding off the top. Collage: lime green panel, app window "Q3 GTM sync" with bullet notes, phone-sized video call tiles, a blurred colourful photo behind.
- **The one thing that grabs you:** The layered collage with the lime #c5d93a block. Real-looking notes content.
- **Visual:** Product UI collage plus photography, flat layering.
- **Type:** Serif display ~72px, 4 lines. Banned for Sorelia.
- **Colour:** White, black, lime, dark green CTA #4a6b12. 3 to 4.
- **Copy:** "The AI notepad for back-to-back meetings" (category + specific situation). Sub "Notes, actions and memory. Without a meeting bot." CTA "Download for free".
- **Nav and CTAs:** Minimal bar, two pills. One hero CTA.
- **Signs of motion:** "Enhancing notes" spinner in the window; text in the notes is half-faded orange (being written).
- **Below the hero:** "Effortless notes, enhanced instantly." with three icon rows on a dashed grid; then giant "For the doers".
- **Phone:** Headline still huge; collage pushed below; iOS-specific CTA. Good adaptation.
- **Score:** eye-catching 7/10, uniqueness 7/10, clarity 9/10
- **Steal for Sorelia:** Headline formula: product + exact situation ("for back-to-back meetings") and a two-sentence sub that says what it does not do ("Without a meeting bot." maps to Sorelia's "Never logs into your bank.").
- **Avoid:** Serif display type.

### attio (https://attio.com/)
- **First impression (one line):** Centred headline over a big app window on a white-to-lavender wash; tidy, conventional.
- **Layout:** Centred stack: eyebrow pill, headline (1 line), 2-line sub, two CTAs, then app window (~540x320) below. Text 45%, UI 55%.
- **The one thing that grabs you:** Not much; the app window with a typing caret in an agent chat.
- **Visual:** Product UI in a macOS window frame, soft gradient behind.
- **Type:** ~34px, medium, sentence case, tight, 1 line.
- **Colour:** White, black, pale lavender wash. 2 to 3.
- **Copy:** "Welcome to agentic revenue." Sub 2 lines. CTAs "Talk to sales" / "Start for free".
- **Nav and CTAs:** Bar, 2 hero CTAs, 2 nav CTAs.
- **Signs of motion:** Caret in chat; "Thinking" on phone; strikethrough meetings suggest a scripted demo.
- **Below the hero:** Logo grid, then a two-tone headline "The intelligent system that never sleeps." with grey follow-on, side-tabbed feature list.
- **Phone:** Clean but the window is a tiny thumbnail.
- **Score:** eye-catching 4/10, uniqueness 3/10, clarity 5/10
- **Steal for Sorelia:** The two-tone headline below the hero (black sentence + grey sentences) for section intros.
- **Avoid:** Centred headline + window: the default SaaS hero.

### superhuman (https://superhuman.com/)
- **First impression (one line):** A big lifestyle photo of a man looking across a dusk field; calm, aspirational, could be a perfume ad.
- **Layout:** Full-width photo (~100% width, ~85% height) with centred headline, sub and CTA in the sky area. Lavender announcement strip above.
- **The one thing that grabs you:** The photo's colour (blue-violet sky, orange beanie). Mood, not product.
- **Visual:** Lifestyle photography, golden hour.
- **Type:** ~40px, regular, sentence case, 2 lines, white.
- **Colour:** Sky blue/violet, orange, white, navy CTA #1d1b4b with violet arrow. 4.
- **Copy:** "Superpowers, everywhere you work". Sub 1 line. CTA "Get Superhuman". Mentions parent brand.
- **Nav and CTAs:** Bar, one hero CTA.
- **Signs of motion:** Possibly slow video; grass blur.
- **Below the hero:** Logo row, then "Get help from agents right where you work" with coloured feature cards.
- **Phone:** Photo crops to the face; works.
- **Score:** eye-catching 6/10, uniqueness 4/10, clarity 3/10
- **Steal for Sorelia:** Nothing; a photo that says nothing about the product.
- **Avoid:** Mood imagery that hides what the product does.

### cursor (https://cursor.com/)
- **First impression (one line):** A rebrand notice ("Cursor is now Grok Build") centred on black, then a product window on a landscape painting.
- **Layout:** First screen: centred logo-wordmark, 3 lines, two CTAs, nothing else. Second screen: headline left, then a product window set on an impressionist painting backdrop (~650x360).
- **The one thing that grabs you:** The painting behind the product window (second screen): unexpected warmth for a coding tool.
- **Visual:** Product UI over fine-art backdrop.
- **Type:** Small (~16px body), the wordmark is the headline. Second screen ~22px. Mono inside the CLI window.
- **Colour:** #0b0b0b, white, warm brown #1a1712 second screen. 2.
- **Copy:** "Cursor is your coding agent for building ambitious software." CTAs "Download" / "View announcement".
- **Nav and CTAs:** Bar, 2 CTAs.
- **Signs of motion:** Agent "Thought 6s", "Generating plan" states suggest a scripted demo.
- **Below the hero:** Logo row, then feature blocks each with a product window on painted backdrop.
- **Phone:** Centred notice, fine.
- **Score:** eye-catching 3/10 (notice) / 6/10 (product screen), uniqueness 5/10, clarity 4/10
- **Steal for Sorelia:** Product shown on a backdrop that sets mood (for Sorelia: phone on a flat sun-yellow field).
- **Avoid:** Leading with a corporate announcement instead of the product.

### resend (https://resend.com/)
- **First impression (one line):** Dark, glossy, big serif headline; on phone a 3D chrome cube floats above it. The desktop cube did not render (WebGL blank in headless capture).
- **Layout:** Headline left (x=85), 2 lines; sub, 2 CTAs; right half empty on desktop (where the WebGL cube should be). Phone: cube centred above headline.
- **The one thing that grabs you:** The 3D cube of glossy black blocks (phone); on desktop only a faint diagonal light streak.
- **Visual:** 3D abstract object, reflective.
- **Type:** Serif display ~60px. Banned for Sorelia. Mono in code below.
- **Colour:** #000, white, orange accent later ("this afternoon"). 2.
- **Copy:** "Email for developers" (3 words: product + who). Sub 2 lines. CTAs "Get started" / "Setup prompt".
- **Nav and CTAs:** Bar, 2 CTAs.
- **Signs of motion:** Cube rotates/assembles; light sweep.
- **Below the hero:** Logo grid, an app-icon-style envelope, "Integrate this afternoon" with an orange two-tone phrase, SDK icons and a code block.
- **Phone:** Better than desktop because the cube shows.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 9/10
- **Steal for Sorelia:** Headline length and directness: product + who, three words. Also the app-icon object (the envelope tile) as a section opener.
- **Avoid:** Serif and a hero that depends on WebGL for its only visual.

### warp (https://www.warp.dev/)
- **First impression (one line):** Technical-drawing aesthetic: mono headline, a "fig. 1" dot-grid diagram of tasks lighting up, graph-paper page.
- **Layout:** Headline top-left (2 lines), sub, 2 CTAs; below, a framed figure (~540x250) with a 28x8 grid of small squares, some blue, legend and counts beneath. Faint grid lines on the whole page.
- **The one thing that grabs you:** The live dot matrix ("8 x 28 · live"), squares switching between queued/working/waiting/shipped. Data as a visual.
- **Visual:** Abstract data viz, figure-captioned like a paper ("[ fig. 1, the factory ]").
- **Type:** Mono display (~32px), regular, sentence case, 2 lines. Mono everywhere, including nav in caps.
- **Colour:** Off-white #fafafa with lavender tint, ink, electric blue #3a2bff, yellow-lime nav CTA #e6f04a. 3 to 4.
- **Copy:** "The software factory infrastructure platform" (stacked nouns). Live counts under the figure (tasks, active, PRs shipped).
- **Nav and CTAs:** Bar with caps mono, highlighter-yellow "BOOK A DEMO" pill. 2 hero CTAs.
- **Signs of motion:** "live" label, squares toggling, sound toggle icon.
- **Below the hero:** Logo marquee, "Define how your organization builds software." with a node-graph blueprint, then a YAML file browser.
- **Phone:** Figure shrinks but the grid still reads; good.
- **Score:** eye-catching 6/10, uniqueness 8/10, clarity 4/10
- **Steal for Sorelia:** The figure caption in Geist Mono ("fig. 1, your wallet") and a small live dot grid: 547 dots for 547 stores, lighting up the stores a card wins. Real number, real data.
- **Avoid:** Mono for the headline itself (Sorelia keeps mono for figures only) and a noun-stack headline.

### posthog (https://posthog.com/)
- **First impression (one line):** A fake desktop OS: grassy wallpaper, desktop icons left and right, the page is a window. Playful and loud.
- **Layout:** Menu-bar nav, icon columns at both edges, a central rounded "window" (~570x400) with headline left, a signup card right, and a tabbed purple demo panel below.
- **The one thing that grabs you:** The desktop metaphor and the hand-drawn hedgehog world; plus the self-aware cookie banner with a cut-out politician.
- **Visual:** Illustration (wallpaper), OS chrome, product chat demo.
- **Type:** ~26px bold headline with highlighted "context layer" in blue on a light blue box; highlighted phrases in the sub (yellow marker).
- **Colour:** Grass green, beige, orange CTA #f1a82c, purple #b62ad9, blue. 5+.
- **Copy:** "Your product's context layer". Proof "Join 500,000+ teams", "97% of users pay us $0". CTAs "Get started" / "Install with AI".
- **Nav and CTAs:** OS menu bar, 3+ CTAs.
- **Signs of motion:** Draggable windows, pause button on the demo.
- **Below the hero:** The page is a single 900px app; nothing below (blank in sheet).
- **Phone:** Window becomes a stacked card; desktop metaphor lost but still readable.
- **Score:** eye-catching 7/10, uniqueness 9/10, clarity 5/10
- **Steal for Sorelia:** Highlighter marking on key words of the sub (sun-yellow #ffc02e behind 2 to 3 words). Fits the brand's yellow.
- **Avoid:** Five-colour chaos and too many CTAs.

---

### Group synthesis

### 5 recurring patterns
1. **Inset rounded frame on a contrasting border** (twelvelabs, linear, runway, posthog, raycast's floating nav). The hero is a "window" or "screen" inside the page. Sorelia's dark frame on paper is already this pattern; the strongest versions put something live inside the frame.
2. **Dark page, white grotesk, near-monochrome** (linear, vercel, raycast, framer, cursor, resend, perplexity). Most of the group is black. It reads premium but interchangeable; a light, sunlit hero would stand out against this whole cohort.
3. **Product UI as the visual, cropped by the fold** (linear, framer, attio, granola, cursor, elevenlabs below fold). Works on desktop, collapses to an unreadable thumbnail on phone every time.
4. **A scripted "AI doing the work" moment** (twelvelabs Q&A, attio caret, linear agent panel, granola "Enhancing notes", cursor "Thought 6s", posthog chat, perplexity input). Question in, answer out. TwelveLabs is the only one where the answer is short enough to read in the hero and tied to visible evidence.
5. **Two-tone headlines and mono micro-labels** (linear, attio, vercel, raycast below the hero; warp, twelvelabs, raycast mono small print). Black sentence + grey follow-on; mono for status, counts and timestamps.

Ordinary despite fame: Framer, Attio, Superhuman and Runway heroes are template-level. Cursor's first screen is a corporate notice. Perplexity's is an empty app.

### 3 strongest heroes
1. **TwelveLabs.** It shows the product answering a real question about a real scene, with evidence (timestamp chip) and a specific, slightly humble answer. Texture (ASCII/dot mosaic) makes ordinary footage feel machine-read; the inset frame and floating pill nav keep it tidy; on phone it gets better because the Q&A moves to the top.
2. **Raycast.** Brand geometry scaled to fill the screen with colour, grain and light. Instantly recognisable and owned; one CTA.
3. **Warp.** A live data figure as the visual, captioned like a technical paper. Unique in the group, honest (live counts), and it survives on phone.
(Honourable mention: Granola for the clearest headline formula; Linear for restraint and the framed window.)

### 3 hero concepts for Sorelia

**A. "Ask at the till" (TwelveLabs mechanic, sunlit)**
- Idea: a bright store scene in a rounded inset frame; a glass panel types the question you would ask at checkout and decodes the answer: which of your cards.
- Layout: #141517 dark rounded frame inset 24px on #f3f3f1; inside it, a bright generic scene (counter, pump, café; no logos, no card art) drawn through a fine sun-yellow halftone. Headline bottom-left in Geist ~72px white; Q&A panel bottom-right on desktop, top on phone (exactly as TwelveLabs does).
- What moves: scenes cycle every ~6s; question types; a Geist Mono category chip (GROCERY / FUEL / DINING) pops; the answer scramble-decodes into a plain Sorelia card slab (colour block + card nickname). Multiplier shown only if it comes from Sorelia's real data.
- Headline: "The right card, before you pay." Sub: "Pick a store. Sorelia picks the card in your wallet that pays most. It never logs into your bank."

**B. "The sun is the search" (Vercel/Raycast mark-as-hero + Perplexity working input)**
- Idea: the sun disc is huge and central; its ink band is a real search field. Type a store, the band shows the winning card.
- Layout: paper background, sun disc ~520px desktop / ~300px phone, centred; the ink band cuts across it at the mark's proportions and holds a Geist input ("Search 547 stores"). Headline above in Geist ~56px, sub below.
- What moves: placeholder cycles through store categories; on typing, results drop out of the band like a ticket; the disc's yellow shifts slightly brighter when a match is found. Works offline because the 547 stores are on-device.
- Headline: "Which card here?" Sub: "547 stores. Your cards. One answer, on your phone."

**C. "Fig. 1, your wallet" (Warp live figure, Linear frame)**
- Idea: a dot grid of all 547 stores, each dot coloured by which of your cards wins there; tapping a category lights its dots.
- Layout: Linear-style dark rounded window inset on paper; headline top-left; below it a captioned figure in Geist Mono ("fig. 1, 547 stores, 3 cards"), dots in sun-yellow, ink and grey. On phone the grid becomes 19 columns, still legible.
- What moves: dots fill in a sweep on load (headline fades in like Linear); category chips (Groceries, Fuel, Dining, Travel) highlight their dots; a mono counter updates with the real count of stores each card wins in the demo wallet.
- Headline: "Every store, the right card." Sub: "Sorelia knows which card in your wallet pays most at 547 stores. Cards stay on your phone."

## B.7 Hardware, studios, brand-led


Sites: teenage, nothing, rive, spline, daylight, igloo, lusion, basement, poolsuite, oura, whoop, things, amie, endel.
Sheets were read at roughly half scale (desktop 1440x900 shown at ~720 wide), so px values below are converted back to the real 1440 viewport and are rough.

---

### teenage (https://teenage.engineering/)
- **First impression (one line):** A wall of matte white clay tiles, numbered 1 to 25, that you want to press.
- **Layout:** Black header bar ~190px tall across the full width holding the wordmark plus four icon-labelled nav groups. Below it a light grey (#e9e9e9) intro strip ~170px with three centred uppercase lines. Then a 4-column grid of square tiles (~355px each, 4px black gutters) that fills the rest of the screen and continues for 7 rows; tile 25 is a 2x2 double. No headline in the usual sense; the grid is the hero (~75% of the first screen).
- **The one thing that grabs you:** The tiles. Each is a white-on-white embossed relief (peace sign, triangle, sphere, hand, umbrella, cassette, piano keys, hex nut) lit softly from the top left, so the whole page reads as one physical object. It works because it's tactile and consistent: one material, one light source, one grid.
- **Visual:** 3D render made to look like a physical object: matte white plastic/clay reliefs, soft studio light, shallow shadows, no colour except one small green tag on tile 8.
- **Type:** Small. Intro text ~14px uppercase, light weight, wide tracking, 3 lines. Tile numbers ~12px top-right. Nav labels ~22px lowercase light with 10px sub-links. No large headline at all.
- **Colour:** #000 header, #e6e6e6 tiles, #f0f0f0 intro strip, one green (#1e7a3c) accent. Effectively 2 colours plus one dot.
- **Copy:** "welcome to our advent calendar for 2026" plus a 3-line explainer. No CTA button; the tiles are the CTA. No numbers as proof.
- **Nav and CTAs:** Full-width black bar, nav as icon + word + tiny sub-links, product logo mark at right. Zero buttons, zero inputs.
- **Signs of motion:** None visible in stills; tiles imply a hover or open state (advent doors).
- **Below the hero:** More rows of the same grid to tile 25. The grid is the whole page for the season.
- **Phone:** 2-column grid of the same tiles; header shrinks to a cart icon and a kebab menu. Works fine, loses the nav illustrations.
- **Score:** eye-catching 8/10, uniqueness 9/10, clarity 5/10 (you know it's a calendar, not what TE sells).
- **Steal for Sorelia:** A grid of embossed category tiles (groceries, fuel, dining, travel, pharmacy...) in one paper material with one light source, where the sun disc sits in one tile as the "lit" one. Pressing a tile flips it to the best card from your own wallet.
- **Avoid:** Hiding what the product does. Sorelia needs the answer in 5s; TE can afford mystery because people already know them.

### nothing (https://us.nothing.tech/)
- **First impression (one line):** A greyed-out product macro behind a cookie wall, with a thin serif sale headline.
- **Layout:** Full-bleed photo hero (close-up of a light grey phone/earbud case, ~100% of the screen). Floating inset nav bar ~720px wide centred at top with a yellow promo strip above it. Headline bottom-left at ~y 700, small outlined "Shop sale" button under it. A large consent modal (~600px) sits centred on top.
- **The one thing that grabs you:** Nothing really; the consent modal dominates. Behind it the product macro is soft and washed out, so there's no strong focal point.
- **Visual:** Physical product, extreme crop, soft studio light, low contrast, desaturated with small red accents on the hardware.
- **Type:** Headline ~44px light serif, sentence case, 2 lines, white on light grey (weak contrast). Small dot-matrix/mono eyebrow "gifting from nothing (r)". Dot-matrix logo. Uppercase mono for nav and buttons.
- **Colour:** Grey photo (#cfd0d4 range), white type, pale yellow (#fdf2b8) promo strip, small red. 3 to 4 colours.
- **Copy:** "Sounds like you're saving on award-winning tech" (pun plus sale). No subhead. CTA "Shop sale". No numbers.
- **Nav and CTAs:** Floating inset bar with mono labels (Audio, Phones, Work, Watches, CMF, Community) plus icons. One CTA. No inputs.
- **Signs of motion:** Likely a video or carousel hero (seasonal campaign), nothing certain from the still.
- **Below the hero:** "Shop by category" serif heading, 4 product cards on pale grey (earbuds, headphones, phones, CMF watch), then a full-bleed dark macro of a grey device with a "TALK" button for "Want Ear (note) first?".
- **Phone:** Consent modal covers the whole screen; hero not visible at all.
- **Score:** eye-catching 4/10, uniqueness 5/10, clarity 4/10.
- **Steal for Sorelia:** The tiny mono eyebrow above the headline (a short Geist Mono label) is a cheap way to make a hero feel engineered. Nothing bigger worth taking.
- **Avoid:** Serif headlines on a low-contrast photo; Sorelia bans serif and needs ink-on-paper contrast.

### rive (https://rive.app/)
- **First impression (one line):** A dark game-engine console with a rendered SUV and a live car dashboard widget.
- **Layout:** Dark full-bleed 3D scene (SUV on a red/pink-lit set at sunset) fills the top ~50%. Left column (x 120 to 680): thin rule, mono eyebrow, 2-line uppercase headline, 2-line subhead, white boxed CTA, a text link, then a "runs natively on all major platforms" icon row. Right column (x 1060 to 1320): the "01 / 09 NOW PLAYING" case-study card with a car dashboard UI (speed gauge reading 80, temperature) on top and spec rows below.
- **The one thing that grabs you:** The dashboard widget overlapping the 3D scene: a real, running UI inside the hero proves the product. The "01 / 09" counter tells you there are 8 more.
- **Visual:** 3D render (car, set) plus live product output (dashboard UI) in a dark glass panel. Cinematic, moody.
- **Type:** Headline ~56px, wide geometric display face (Orbitron-like), all caps, heavy, 2 lines. Eyebrow and buttons in uppercase mono ~11px tracked. Body ~15px grey.
- **Colour:** #0a0a0a background, white type, pink/red (#e8455e) set lighting, amber (#f0a020) gauge. 4 colours.
- **Copy:** "Build games, apps, and interactive UI" with eyebrow "Agent speed. Artist control." Subhead 2 lines. CTA "Start building free" plus "Copy a starter prompt" link. No proof numbers.
- **Nav and CTAs:** Thin dark top bar, small uppercase links with chevrons, "NEW" badge, white boxed "Get started". Hero: 1 primary button, 1 text link, plus "Try it live" and "Get source" ghost buttons on the case card.
- **Signs of motion:** "01 / 09 now playing" plus a progress row means an auto-advancing showcase; the 3D scene is surely live.
- **Below the hero:** "Play. Make. Earn royalties." with a horizontal carousel of game cover cards, then a "How to get started" 5-step list with a glowing rainbow-bordered prompt box.
- **Phone:** Scene on top, headline wraps to 3 lines in the wide face, case card dropped. Clean, but the display face eats width.
- **Score:** eye-catching 8/10, uniqueness 7/10, clarity 7/10.
- **Steal for Sorelia:** The "01 / 09 now playing" pattern: a live answer card that cycles through real store categories with a mono counter (e.g. "01 / 12 groceries") showing which of your cards wins, so the hero literally demonstrates the product.
- **Avoid:** A third-party brand's product as the hero object (the SUV); Sorelia bans other companies' names and card art in the hero.

### spline (https://spline.design/)
- **First impression (one line):** Black page, centred headline with Figma-style selection boxes around words, editor UI rising from below.
- **Layout:** Centred single column. Promo strip ~40px, nav ~60px. "New / Spline 2.5" pill at y ~225, 2-line headline centred at y ~300 to 420, 1-line subhead, two pill CTAs side by side at y ~535. The product editor (agent panel left, 3D canvas centre) starts at y ~740 and is cut by the fold; it's really the second screen.
- **The one thing that grabs you:** The headline is being edited: "3D design" has a blue selection rectangle with corner handles, and "team" and "agents" are underlined like hover states, while "your" and "and" are dimmed grey. The headline demonstrates the tool.
- **Visual:** Product UI (dark editor showing a contour terrain with a red trail and an agent chat log). Flat, no device frame, rounded 16px panel.
- **Type:** Headline ~68px, regular/medium weight sans, sentence case, tight tracking, 2 lines, two-tone (white key words, grey connectors). Selection box in blue (#5b6cff). Mono used for the "How it works" labels below.
- **Colour:** #000 background, white, grey #7a7a7a, selection blue, small green in promo strip. 4 colours.
- **Copy:** "The 3D design tool for your team and agents." Subhead 1 line. CTAs "Get started for free" (white pill) and "Set up agent" (dark pill with three agent icons). No numbers.
- **Nav and CTAs:** Thin bar, logo left, 5 text links, "Talk to sales" outline pill and "Get started" white pill right. Hero: 2 CTAs.
- **Signs of motion:** Selection box and underlines suggest the headline animates (cursor selecting words); "Agent is editing" with chat log suggests a scripted demo playing.
- **Below the hero:** Logo strip (GIPHY, Webflow, OpenAI, Microsoft, Meta...), then "From prompt to production in one file" as 4 step cards (Prompt, Connect, Build, Ship).
- **Phone:** Same centred stack, headline 2 lines at ~28px with the selection box intact, CTAs stack, editor preview peeks below. Holds up well.
- **Score:** eye-catching 6/10, uniqueness 7/10, clarity 8/10.
- **Steal for Sorelia:** Treat the headline as a live interface: one word sits inside the sun's ink band or a selection-style box that moves between words (e.g. the category word swaps), so the type itself does the demo. Fits Geist and the band mark.
- **Avoid:** Pushing the product proof below the fold; on desktop the first screen is only words and buttons.

### daylight (https://daylightcomputer.com/)
- **First impression (one line):** A paper-like tablet lying on grass in warm late sunlight, with leaves drifting over it.
- **Layout:** Inset rounded image frame (~18px margin on a pale #f6f1ec border, ~24px corner radius) holding a full-bleed photo/video. Headline top-left (x 66, y 115 to 170), 2-line subhead under it. Device sits centre-right, rotated ~15 degrees, taking ~35% of the width. Video thumbnail bottom-left (~290x180). Newsletter card and orange "Order now" button bottom-right. Nav is a frosted pill top-right with a "daylight kids bundle" sticker badge overlapping it.
- **The one thing that grabs you:** The light. Dappled sun and leaf shadows move across the device and grass (confirmed on a live visit: leaves drift, light moves), so a still product shot feels alive and warm. The calm is the pitch.
- **Visual:** Physical object in a real setting, top-down, natural sunlight, shallow shadows, film-grain warmth. The device screen shows a botanical line drawing, so the product's screen quality is shown, not told.
- **Type:** Headline ~60px, light/regular sans, sentence case, tight tracking, 1 line on desktop, white on the photo. Subhead ~22px white 2 lines. Uppercase small caps for "In stock · ships in 3-5 business days".
- **Colour:** Dark olive grass (#2e2c14), warm paper device (#d9d0c2), white type, orange accent (#ff9e0b) for the CTA, thumbnail border and newsletter border. 4 colours, all warm.
- **Copy:** "The computer, de-invented." Subhead "Meet DC-1. A new kind of computer, designed for deep focus and wellbeing." CTA "Order now". Stock line as trust. No proof numbers.
- **Nav and CTAs:** Floating frosted pill (Home, Product, FAQ, orange order button partly hidden by the sticker). One primary CTA, one video thumbnail, one newsletter popup (input field behind it).
- **Signs of motion:** Background is video (moving light, drifting leaves); play icon on the thumbnail; newsletter card has a close X so it slides in.
- **Below the hero:** Screenshot shows blank paper (#f9f5f1) below, lazy-loaded; text says next is "The world's first full-speed paper-like display" with feature points (smooth interactions, a calm experience, for your health).
- **Phone:** Same frame, headline 2 lines top, device smaller and centred, thumbnail bottom-left, nav collapses to "Order now" + menu. Very close to desktop and still lovely.
- **Score:** eye-catching 9/10, uniqueness 8/10, clarity 7/10.
- **Steal for Sorelia:** This is the closest match to Sorelia's sunlit-paper brand. A phone lying on #f3f3f1 paper inside a dark #141517 inset frame, with slow moving sun light and a single soft shadow crossing it, the screen showing Sorelia's answer for one store category. Accent only in sun yellow.
- **Avoid:** The pile-up of a sticker badge, newsletter popup, stock line and CTA all fighting in the corners of a calm image.

### igloo (https://www.igloo.inc/)
- **First impression (one line):** Desktop sheet is a blank grey canvas; phone sheet shows a glowing ice-block igloo on a snowy rock.
- **Note:** WebGL site; the desktop capture rendered blank (flat #9ea3ad) in headless Chrome and text.jsonl has no h tags and no top text. The phone capture did render the scene. The rest is from that phone frame plus what is known to be visible on the live site.
- **Layout:** Full-screen WebGL scene, no conventional hero block. The igloo sits centre/lower-centre on a rock in a grey mountain landscape. On the live site small mono UI labels sit in the corners (logo, sound toggle, scroll hint), and scrolling drives the camera through the scene into later sections.
- **The one thing that grabs you:** The object itself: an igloo built of translucent ice blocks with glowing white edges and tiny etched glyphs, rendered with real snow and fog. It's an emblem, not a product shot.
- **Visual:** 3D, cinematic, cold fog, cool grey palette, depth of field, glowing edges.
- **Type:** Not visible in capture. On the live site type is minimal: small uppercase mono labels, no large headline in the first screen.
- **Colour:** Cool greys (#9ea3ad, #c9ced6), white glow. 1 hue.
- **Copy:** None captured. Title is just "Igloo Inc."
- **Nav and CTAs:** None visible in capture; live site uses tiny corner labels rather than a nav bar.
- **Signs of motion:** Entirely motion-driven; scroll moves the camera, blocks animate.
- **Below the hero:** Not captured (page height reported as 900, i.e. scroll is hijacked inside the canvas).
- **Phone:** Scene renders with the igloo cropped centre; reads well as an image.
- **Score:** eye-catching 9/10 (when it loads), uniqueness 9/10, clarity 2/10.
- **Steal for Sorelia:** Make the mark a physical, lit object: the sun disc as a real rendered matte disc with the ink band cut through it, sitting on paper with a true shadow. One object, one light.
- **Avoid:** A hero that is blank without WebGL and says nothing in text; Sorelia must load and explain itself instantly on a phone.

### lusion (https://lusion.co/)
- **First impression (one line):** A rounded black window full of glossy blue, white and black 3D jacks tumbling.
- **Layout:** Pale lavender page (#efeff8). Top row: logo left (x 35), 3-line statement headline offset to x ~400 (not the left edge), round toggle, dark "Let's talk" pill and "Menu" pill right. Below, a rounded (~16px) dark canvas from x 72 to 1368 and y 200 to 850 (~72% of the screen). A thin row of + marks and "Scroll to explore" sits under it.
- **The one thing that grabs you:** The physics pile of glossy cross-shaped objects in a restricted palette (cobalt #1d2de0, white, black) inside a framed window; it looks touchable.
- **Visual:** 3D, glossy plastic, studio lighting, real-time physics, framed in an inset rounded rectangle.
- **Type:** Headline ~34px regular sans, sentence case, 3 lines, offset to the second grid column. Uppercase tiny labels for buttons and scroll cue.
- **Colour:** Lavender-white page, near-black canvas (#15161a), cobalt blue, white, grey. 4 colours.
- **Copy:** "We create 3D visual storytelling and interactive web experiences..." (16 words, a capabilities sentence). CTA "Let's talk". No numbers.
- **Nav and CTAs:** Floating pills top-right, one dark CTA. No inputs.
- **Signs of motion:** "Scroll to explore", live 3D physics that reacts to the cursor; below-fold renders blank in capture (scroll-driven WebGL).
- **Below the hero:** Not captured (blank). Text shows "Bold ideas, brought to life", a "Play reel" split-letter animation (PP LL AA YY), then featured work.
- **Phone:** Headline sits under the logo, canvas becomes a tall rounded rectangle; arguably better, the objects fill a portrait frame nicely.
- **Score:** eye-catching 8/10, uniqueness 6/10 (the "studio 3D blob in a frame" is common now), clarity 6/10.
- **Steal for Sorelia:** The inset rounded dark canvas on a light page as the hero container: a #141517 window on #f3f3f1 paper, inside which the one moving thing (the sun) lives.
- **Avoid:** A long, generic studio-speak headline; Sorelia's line should be short and concrete.

### basement (https://basement.studio/)
- **First impression (one line):** A dark, pixelated 3D render of a studio loft with an arcade cabinet and a basketball hoop.
- **Layout:** Full-bleed 3D scene fills the first screen (100%). Thin top bar with logo, centre links (with counts in superscript), "Online" status and "Contact us". A small "Human / Machine" toggle pill sits bottom-centre. The headline is not in the first screen; it starts the second screen, left-aligned, 3 lines.
- **The one thing that grabs you:** The scene: a moody, lived-in room (staircase, arcade machine glowing red, neon scribbles) with a pixel-dither dissolve effect, which reads as a studio with personality.
- **Visual:** 3D environment, low light, warm spot pools on the floor, pixel/dither post-processing.
- **Type:** Headline (second screen) ~76px, medium sans, sentence case, tight tracking, 3 lines, white on black. Small 13px nav. Mono for the toggle.
- **Colour:** #000 / dark brown room, warm amber lights, one orange-red (#ff4d1a) for the active toggle and arcade. 3 colours.
- **Copy:** "A digital studio & branding powerhouse making cool shit that performs." Subhead 3 lines. No CTA in hero. No numbers.
- **Nav and CTAs:** Thin black bar; "[/] to chat" and "Online" are playful touches. One toggle, zero hero buttons.
- **Signs of motion:** Dither dissolve on parts of the scene; the Human/Machine toggle switches modes; scene is clearly interactive.
- **Below the hero:** Headline, then a 6x6 grid of client logos in outlined cells, then "Featured projects".
- **Phone:** Scene on top, headline overlaps and gets cut ("making cool shit" clipped by the toggle). Visibly broken.
- **Score:** eye-catching 7/10, uniqueness 7/10, clarity 4/10.
- **Steal for Sorelia:** The two-state toggle pill under the visual ("Human / Machine"): Sorelia could use a small segmented control in the hero to flip between two real categories, showing the best card swap live.
- **Avoid:** A first screen with no words at all and a 36-logo wall after it.

### poolsuite (https://poolsuite.net/)
- **First impression (one line):** A pink retro desktop with a 1997-style media player window playing grainy VHS.
- **Layout:** Single centred window (~600x640) in the middle of a flat pink screen. Top-left a black tab "Become a member / Log in", top-right a fake date "Fri 11 Dec 1997" and clock. Bottom-centre a 9-icon dock (Player, Newsroom, Mixtapes, Members, Events, Instagram, Vacation, Guestbook, Apps). Page height 900: the whole site is this one screen.
- **The one thing that grabs you:** It's an OS, not a page. The window chrome, pixel icons and fake 1997 clock make you play with it instead of read it.
- **Visual:** Product UI rendered as retro desktop software; video inside is lo-fi VHS with a dither/scanline texture.
- **Type:** Small throughout: pixel/bitmap mono ~12px for UI, a condensed serif-ish wordmark "POOLSUITE". No headline.
- **Colour:** Pink #f3d3d3 background, cream #f7efe8 window, black, pale cyan (#a8dde0) play button. 4 colours.
- **Copy:** No headline or subhead; content is "Poolsuite: ON AIR" and the track name. CTA "Become a member". No numbers.
- **Nav and CTAs:** The dock is the nav. One text CTA tab. No inputs.
- **Signs of motion:** Video playing, live clock, the player (stopped state shown).
- **Below the hero:** Nothing; the site is one screen and windows open over it.
- **Phone:** Window shrinks to fit the top, dock becomes a scrolling strip with arrows. Cramped but faithful.
- **Score:** eye-catching 8/10, uniqueness 10/10, clarity 3/10 for newcomers.
- **Steal for Sorelia:** The single "window" as hero: one Sorelia answer card centred on paper with its own small chrome (a mono status line like "on device · no bank login"), treated as an object you can operate right there.
- **Avoid:** Zero explanation; a first-timer cannot tell what it is.

### oura (https://ouraring.com/)
- **First impression (one line):** A silver gift box with a ring on a ribbon, cream background, condensed serif "Health is a gift".
- **Layout:** Dark navy promo strip ~50px, nav ~80px. Two-column hero: headline left at y ~400 to 480 (x 88), subhead and blue "Shop" pill under it; 3D gift box right of centre (x 690 to 1070), with a cream satin ribbon sweeping across the whole background. Cookie bar covers the bottom ~150px.
- **The one thing that grabs you:** The ribbon sweeping across the page and the ring hooked on the box; seasonal and soft.
- **Visual:** 3D render of the packaging, tilted, metallic silver, soft shadow; ribbon as a large abstract curve.
- **Type:** Headline ~76px condensed serif (light), sentence case, 1 line. Subhead ~17px 2 lines. Later H2 "Understand your body. Own your health." same serif.
- **Colour:** Cream #f5efe6, navy #1e2633 strip, silver, blue #2b6fe0 button. 4 colours.
- **Copy:** "Health is a gift." Subhead 2 lines. CTA "Shop" and "FSA or HSA eligible". Proof number appears below the fold: "86% of Oura Members see their health improve" with a footnote.
- **Nav and CTAs:** Standard bar, 4 links with chevrons, cart icon. One CTA.
- **Signs of motion:** Carousel arrows in the next section; ribbon likely animates.
- **Below the hero:** Centred H2 with two dark pills (Why Oura, How it works), then a carousel of photo cards (sleep, longevity, fitness) with hands wearing rings, then the 86% stat.
- **Phone:** Headline on top, box smaller, cookie sheet covers most of the screen.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 6/10 (seasonal gift message hides what the ring does).
- **Steal for Sorelia:** The footnoted proof stat right after the hero (a real number with a source mark). For Sorelia: "547 stores" set in Geist Mono with its own small source note.
- **Avoid:** Condensed serif headline (banned) and a seasonal message replacing the product story.

### whoop (https://www.whoop.com/us/en/)
- **First impression (one line):** A huge white headline over a warm macro photo of woven strap texture.
- **Layout:** Blue (#4f4ff5) promo strip ~50px, black nav bar ~70px. Full-bleed macro photo. Headline left-aligned at x 100, y ~400, 1 line spanning ~1180px; 3-line subhead under it, small "HSA/FSA eligible" chip, "Join now" white pill centred at y ~720. Cookie bar at the bottom.
- **The one thing that grabs you:** Scale contrast: a 1-line ~90px headline over an extreme close-up of fabric where each weave thread is visible. The texture says "material quality".
- **Visual:** Photo, extreme macro of the band, warm bronze lighting, shallow depth of field.
- **Type:** Headline ~90px regular/light geometric sans, sentence case, slight negative tracking, 1 line. Subhead ~17px. Uppercase tracked button labels.
- **Colour:** Bronze/black photo, white type, electric blue promo and "Gift WHOOP" button. 3 colours.
- **Copy:** "The wearable that's always on." Subhead 3 lines with an em dash. CTA "Join now". Proof below: prices ($199/yr, $239/yr, $359/yr).
- **Nav and CTAs:** Black bar with uppercase links, blue pill CTA right. One hero CTA.
- **Signs of motion:** Probably a video background (macro of a turning band); nothing certain.
- **Below the hero:** "Choose a membership": 3 tier cards (One, Peak, Life) with device + phone images, feature lists and black CTAs. Then a free trial banner.
- **Phone:** Headline wraps to 2 lines, but the cookie sheet and the "Join now" button collide with the subhead; messy.
- **Score:** eye-catching 7/10, uniqueness 4/10, clarity 6/10.
- **Steal for Sorelia:** A single-line, very large headline across nearly the full width; if Sorelia's line is short enough (3 to 5 words), it can run edge to edge in Geist at ~96px.
- **Avoid:** A texture photo that says "premium" but shows nothing about what the product does.

### things (https://culturedcode.com/things/)
- **First impression (one line):** A big glossy app icon centred on pale grey, the name in bold, a short paragraph. Classic and quiet.
- **Layout:** Centred single column ~460px wide. Thin nav with underline rule at top. App icon (~160px) at y ~160, name "Things" ~44px bold at y ~400, 4-line description, "Watch introduction video" link with a play circle, and an App Store Awards laurel at y ~780. Second screen: a huge tilted perspective close-up of the Mac sidebar (Inbox, Today, Upcoming, Anytime, Someday) and "Prepare Presentation".
- **The one thing that grabs you:** The icon. It's a beautifully rendered object (blue box, check mark, tray), and the page trusts it to carry the hero.
- **Visual:** App icon as a 3D object, then product UI in perspective on screen 2. Soft drop shadows, Apple-native look.
- **Type:** Product name ~44px bold, body ~17px regular grey, 4 lines centred. No two-tone. No mono.
- **Colour:** #f0f2f5 background, ink #2b2f36, blue #3d8ef0 link and icon. 3 colours.
- **Copy:** Headline is just "Things"; description "the award-winning personal task manager..." CTA "Watch introduction video". Proof: Apple award laurel (no numbers).
- **Nav and CTAs:** Minimal 3-link bar. One text-link CTA, no buttons, no inputs.
- **Signs of motion:** The tilted UI on screen 2 suggests a scroll-linked flatten; video link.
- **Below the hero:** Tilted UI close-up, then "Simply Powerful" with a device family (iPhone, Mac, iPad, Watch) cluster.
- **Phone:** Nearly identical stack; works perfectly.
- **Score:** eye-catching 5/10, uniqueness 4/10, clarity 8/10.
- **Steal for Sorelia:** The extreme tilted perspective crop of real UI (screen 2): a Sorelia result list shot at a steep angle so category rows and the winning card row read like big type.
- **Avoid:** The quiet icon-plus-paragraph hero is ordinary; it relies on a famous name Sorelia doesn't have yet.

### amie (https://amie.so/)
- **First impression (one line):** Clean white SaaS page: bold headline, blue button, big app screenshot.
- **Layout:** Left-aligned content column (x 230 to 1210). Badges ("#1 Product of the Day", "App Store Featured") at y ~120, headline 2 lines at y ~170 to 290, 2-line subhead, blue "Get started" and outlined "Download" buttons, small changelog line, then a large app screenshot (x 230 to 1210, from y ~520) cut by the fold (~45% of the screen).
- **The one thing that grabs you:** Not much in the hero. The best moment is lower: "Within 47 seconds:" set in a grey highlight block followed by black action phrases.
- **Visual:** Product UI screenshot, flat, light shadow, no device frame.
- **Type:** Headline ~56px semibold sans, sentence case, tight, 2 lines. Subhead ~18px grey. The later two-tone headline (grey highlighted lead-in + black) is the strongest type move.
- **Colour:** #f7f7f7 background, ink, blue #2f9bff buttons, red badge. 3 to 4 colours.
- **Copy:** "Run your workday on autopilot with AI agents." Subhead 2 lines (names Claude and ChatGPT). CTAs "Get started", "Download". Number "Within 47 seconds" is used as proof below.
- **Nav and CTAs:** Simple bar: logo, Features, Pricing, Login, blue "Get started". Hero: 2 CTAs.
- **Signs of motion:** None obvious; changelog line hints at frequent updates.
- **Below the hero:** Logo row with a hand-drawn arrow and handwritten note, then the "Within 47 seconds" statement, then "Summarize any meeting, without a bot" with a "Replaces:" competitor list and reviews.
- **Phone:** Same stack, screenshot becomes tiny and unreadable.
- **Score:** eye-catching 3/10, uniqueness 3/10, clarity 7/10.
- **Steal for Sorelia:** The grey-highlighted lead-in followed by plain statements (two-tone headline built from a highlight block). For Sorelia the highlight could be the ink band itself running behind the first words.
- **Avoid:** Naming other companies in the hero subhead and the "Replaces:" list; banned for Sorelia.

### endel (https://endel.io/)
- **First impression (one line):** Black stage with a monochrome family of devices (phones, tablet, watch, headset, TV box) under a sunburst of light rays.
- **Layout:** Centred. Nav centred ~60px. Product name "Endel" ~48px at y ~150, 2-line subhead, outlined "Try today" pill at y ~335. Device cluster spans x 60 to 1380, y ~370 to 820 (~50% of the screen). Small "Meet Candle" product card pinned bottom-right.
- **The one thing that grabs you:** The radiating line burst behind the devices and the generative line art on every screen; every device is black and white so the cluster reads as one object.
- **Visual:** 3D-rendered device family, monochrome, soft top light, rays as a background graphic.
- **Type:** Name ~48px regular sans, sentence case. Subhead ~17px grey, 2 lines. No two-tone or mono in the hero. Big bold numbers (~80px) later.
- **Colour:** #000, white, greys; only colour is the orange candle thumbnail. 1 to 2 colours.
- **Copy:** Headline is just "Endel"; subhead "Personalized soundscapes to help you focus, relax, and sleep. Backed by neuroscience." CTA "Try today". Proof numbers below the fold: "#1", "7x", "3.6x", "95%" with footnotes.
- **Nav and CTAs:** Centred text nav, outlined "Try today" and "Sign in" pills right. One hero CTA, one floating promo card.
- **Signs of motion:** Rays and wave art likely animate; play button on the phone in section 2.
- **Below the hero:** 3-row press logo wall, then a phone with a play button over a starfield, 4 mode cards (Relax, Focus, Sleep, Activity), then "Backed by neuroscience" with the 4 big stats and arrow graphics.
- **Phone:** Same centred stack, device cluster shrinks to an unreadable strip; press logos appear right away.
- **Score:** eye-catching 6/10, uniqueness 5/10, clarity 6/10.
- **Steal for Sorelia:** The radiating ray burst behind the product, translated to the brand: thin ink rays from the sun disc behind a single phone, very subtle, on paper instead of black.
- **Avoid:** A device-family flex and a press logo wall; Sorelia is one phone app and can't name others in the hero.

---

### Group synthesis

### 5 recurring patterns
1. **The single physical object as hero, lit by one source.** Daylight (tablet in sunlight), teenage (clay reliefs), igloo (ice-block igloo), oura (gift box), things (app icon), lusion (glossy jacks). The best ones commit to one material and one light.
2. **Inset rounded frame on a contrasting page.** Daylight (photo inside a pale border), lusion (dark canvas on lavender), poolsuite (window on pink), spline (editor panel). The frame turns a hero into an object and gives breathing room.
3. **The hero demonstrates instead of describing.** Rive ("now playing" live dashboard), spline (headline with selection handles), poolsuite (a working player), basement (Human/Machine toggle). These score higher on memory than any headline.
4. **Tiny mono/uppercase labels as the "engineered" layer.** Rive eyebrow and buttons, nothing eyebrow and nav, poolsuite UI, igloo corner labels, spline step labels. Small mono plus large plain sans is the shared type recipe.
5. **Proof deferred to the second screen with footnoted numbers.** Oura (86%), endel (#1, 7x, 3.6x, 95%), amie (47 seconds), whoop (prices). Nobody in this group puts a number in the hero; the number comes right after as a big standalone statement.

Honest note: nothing, whoop, amie and things are ordinary heroes. Nothing and whoop rely on texture photos plus cookie walls, amie is a standard SaaS template, things leans on brand fame.

### 3 strongest heroes
1. **daylight**: One object, real sunlight, moving shadows and drifting leaves. The motion is slow and ambient, so it feels premium without spectacle, and the device screen shows the product's main quality (paper-like display) without a word. It's also the closest in spirit to Sorelia's sunlit-paper brand.
2. **teenage**: A grid of tactile white reliefs that is unmistakably theirs. One material, one light, one grid, zero headline, and it still makes you want to interact. Proves restraint can be eye-catching.
3. **rive**: The only hero that combines a clear headline with live proof: the "01 / 09 now playing" dashboard runs inside the hero, with source and "try it live" links. Clarity and spectacle at the same time.
(Honourable mention: poolsuite for uniqueness, but it fails clarity.)

### 3 hero concepts for Sorelia
1. **Phone in sunlight**
   - Idea: Sorelia's answer screen on a phone lying on #f3f3f1 paper, with real-feeling sunlight moving across it.
   - Layout: Dark #141517 inset frame around a paper-coloured stage (Daylight structure). Headline top-left in Geist ~64px ink, 2-line subhead, one sun-yellow CTA bottom-right. Phone centre-right, rotated ~10 degrees, one long soft shadow.
   - What moves: A slow light pass and a soft band-shaped shadow (the ink band of the mark) sweep across the phone every ~8s; on each pass the screen's category and winning card row change (groceries, fuel, dining), with figures in Geist Mono.
   - Headline: "The right card, before you pay." Subhead mentions 547 stores, no bank login, cards stay on your phone.
2. **Category tile wall**
   - Idea: A teenage-style grid of embossed paper tiles, one per spending category, with the sun disc set into one tile as the lit one.
   - Layout: Headline and subhead in a left column (~35% width), 3x3 grid of square tiles (~180px) on the right, all in one paper material with one light from top-left. On phone the grid becomes 2 columns under the headline.
   - What moves: The sun disc rolls from tile to tile; the tile it lands on lifts and shows "Use: [your card nickname]" plus the reward rate in Geist Mono, pulled from the user's own wallet (or a clearly labelled sample wallet). Tap any tile to move the sun.
   - Headline: "Every store has a best card. Sorelia knows which." with a mono line "547 stores · on device".
3. **Live headline, now playing**
   - Idea: The headline is itself the demo, mixing spline's edited headline with rive's "now playing" counter.
   - Layout: Centred on paper. Headline ~72px Geist, 2 lines: "At the [grocery store], use your [card]." The bracketed words sit inside the ink band (the mark's band, extended into a highlight). Under it a mono counter "01 / 12" and a thin progress rule, then one CTA. The phone sits below the fold edge, peeking.
   - What moves: The words inside the band swap every ~3s (category, then which of the user's own cards, by nickname or generic label, never issuer names), while the sun disc to the left of the headline rotates a few degrees each swap. Counter advances.
   - Headline: "At the grocery store, use this card." (with the two swapping slots), subhead "Sorelia picks the card in your wallet that pays most, at 547 stores."

## B.8 Live motion notes


- **twelvelabs.io**: full-bleed real video in an inset rounded frame (about 30px inset, about 36px radius), fine dot/scanline overlay. A dark glass panel types a plain question about the scene, then streams the answer with a scramble-decode, plus a mono timestamp chip. Scenes cycle (robot in a kitchen, trucks at a port gate). The headline stays put; only the scene and the question change.
- **robinhood.com/creditcard**: black stage. One card is lit from above with a floor reflection. A big serif claim, "3% cash back on every purchase". Everything is still except a slow light sweep.
- **mercury.com**: opens black, then a sunrise-like arc of warm light rises behind the centred headline. The email field and button sit inline.
- **stripe.com**: a live ticking figure above the headline, a two-tone headline paragraph (first clause ink, the rest grey), and an animated colour ribbon.
- **linear.app**: the page sits in a dark rounded window on a light border. The headline fades in word by word, then the product UI rises.
- **atlascard.com**: full-bleed cinematic scenes cycle inside a rounded frame (an architectural pool interior, then a hand holding a brushed-metal card). A thin light headline, "Your key to the world.", a tiny mono caption at the bottom, and almost no nav. Progress shows as a thin line under the scene.
- **daylightcomputer.com**: the device lies on grass in warm dappled sunlight, with leaves drifting and light moving slowly across it. A small video thumbnail sits bottom-left and an orange order button bottom-right; the headline is thin, top-left.
- **apple.com/apple-card**: one huge bold two-line claim on plain light grey. On scroll, a phone holding the card on a soft gradient, then a big centred manifesto paragraph.
- **family.co**: the headline builds word by word. Each word rises in with blur and a horizontal stretch, a mix of weights and greys settling to ink. Playful illustrated objects (coins, a cat, hearts) spring in from both edges and float slightly.
- **ramp.com**: live counters everywhere. A small chip above the headline, "US corporate payments processed by Ramp: 1.0385...%", has its last digits rolling. A bottom ticker bar reads "Agents at work today: receipts processed 3,988,2xx, accounting fields coded ...", digits rolling. Under the centred headline "Time is money. Save both." and an inline email field, a stack of real-looking documents and photos rises from the bottom edge: a paper card ("Purchases come with a paper trail") with a mono dot texture, then a bill-details UI card slides over it.
- **phantom.com**: an inset dark rounded frame. Coin icons float, then big flat colour discs (brown, lavender, green, navy) with a fine halftone grain sweep through and overlap behind the centred white headline. The discs move like planets or slides.
- **revolut.com**: a huge thin grey headline ("Banking & Beyond") sits over a sky photo. A tall rounded portrait card of a person rises from the bottom with a balance overlaid ("Personal £6,012") and an "Accounts" chip. The photo card scrolls up into a stack of other cards (scroll-linked).
- **cash.app**: flat signature green. The type is split, a big claim left and a small paragraph plus a button right. A real phone screen in the centre auto-scrolls through the app: first the Savings/Borrow/Bitcoin widgets, then it swaps to the Money screen with a "$789.13" balance. The product moving inside a still device is the whole show.
- **wise.com**: returned HTTP 503 on the live visit; reviewed from the earlier headless capture only.
- **raycast.com**: diagonal red light-bars with heavy stipple/dither grain on black, slowly drifting. A bold centred headline in white sits on top. The texture (dithered grain, not a smooth gradient) is what keeps it from looking like a template glow.
- **monzo.com**: an inset rounded photo frame with a full-bleed lifestyle photo (an arcade, people hugging), a big bold rounded headline low-left, a credibility badge (a round sticker) top-right, and a secondary pill CTA under the headline. It is a photo carousel.
- **copilot.money**: textbook centred SaaS. A "New" pill, a two-line bold headline, a subhead, three proof chips (award, platforms, rating), one button, and a phone rising from the bottom edge. Clear, competent, and forgettable.

## B.9 All sites and URLs

- twelvelabs: https://www.twelvelabs.io/
- stripe: https://stripe.com/
- mercury: https://mercury.com/
- ramp: https://ramp.com/
- brex: https://www.brex.com/
- wise: https://wise.com/us/
- revolut: https://www.revolut.com/en-US/
- monzo: https://monzo.com/
- robinhood: https://robinhood.com/us/en/
- cashapp: https://cash.app/
- chime: https://www.chime.com/
- applecard: https://www.apple.com/apple-card/
- bilt: https://www.biltrewards.com/
- coinbase: https://www.coinbase.com/
- plaid: https://plaid.com/
- moderntreasury: https://www.moderntreasury.com/
- copilot: https://copilot.money/
- monarch: https://www.monarchmoney.com/
- rocketmoney: https://www.rocketmoney.com/
- wealthfront: https://www.wealthfront.com/
- public: https://public.com/
- klarna: https://www.klarna.com/us/
- affirm: https://www.affirm.com/
- nubank: https://nubank.com.br/en/
- n26: https://n26.com/en-eu
- up: https://up.com.au/
- phantom: https://phantom.com/
- family: https://family.co/
- rainbow: https://rainbow.me/
- uniswap: https://uniswap.org/
- rho: https://www.rho.co/
- pilot: https://pilot.com/
- kalshi: https://kalshi.com/
- polymarket: https://polymarket.com/
- traderepublic: https://traderepublic.com/en-de
- imprint: https://www.imprint.co/
- cardpointers: https://cardpointers.com/
- maxrewards: https://www.maxrewards.com/
- kudos: https://www.joinkudos.com/
- pointhound: https://www.pointhound.com/
- venmo: https://venmo.com/
- sofi: https://www.sofi.com/
- range: https://www.range.com/
- origin: https://www.useorigin.com/
- lunchmoney: https://lunchmoney.app/
- arc-fin: https://arc.tech/
- linear: https://linear.app/
- vercel: https://vercel.com/
- raycast: https://www.raycast.com/
- arc: https://arc.net/
- framer: https://www.framer.com/
- runway: https://runwayml.com/
- perplexity: https://www.perplexity.ai/
- elevenlabs: https://elevenlabs.io/
- granola: https://www.granola.ai/
- attio: https://attio.com/
- superhuman: https://superhuman.com/
- cursor: https://cursor.com/
- teenage: https://teenage.engineering/
- nothing: https://us.nothing.tech/
- rive: https://rive.app/
- spline: https://spline.design/
- daylight: https://daylightcomputer.com/
- resend: https://resend.com/
- posthog: https://posthog.com/
- igloo: https://www.igloo.inc/
- lusion: https://lusion.co/
- basement: https://basement.studio/
- poolsuite: https://poolsuite.net/
- warp: https://www.warp.dev/
- oura: https://ouraring.com/
- whoop: https://www.whoop.com/us/en/
- things: https://culturedcode.com/things/
- amie: https://amie.so/
- endel: https://endel.io/
- wealthsimple: https://www.wealthsimple.com/en-us
- atlascard: https://atlascard.com/
- increase: https://increase.com/
- column: https://column.com/
- mollie: https://www.mollie.com/
- sardine: https://www.sardine.ai/
- evervault: https://evervault.com/
- qonto: https://qonto.com/en
- slash: https://www.slash.com/
- fold: https://foldapp.com/
- amex-platinum: https://www.americanexpress.com/us/credit-cards/card/platinum/
- venture-x: https://www.capitalone.com/credit-cards/venture-x/
- sapphire-reserve: https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve
- applepay: https://www.apple.com/apple-pay/
- curve: https://www.curve.com/
- midday: https://midday.ai/
- mainstreet-x1: https://www.x1.co/
- robinhood-card: https://robinhood.com/creditcard
- albert: https://albert.com/
- fey: https://fey.com/
- cleo: https://web.meetcleo.com/
- composer: https://www.composer.trade/
- dave: https://dave.com/
- lemonade: https://www.lemonade.com/
- gemini: https://www.gemini.com/
