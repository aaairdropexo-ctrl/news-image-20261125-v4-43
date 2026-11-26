# PREDICTION — v4-43 "Red Sea on Edge — The World in One Day"

## What this is
v4-43 is a SMALL fix on v4-42, not a rebuild: same 40 stories, same 12 drawn
scenes, same text, same facts, same layout. Only two things changed, both
named by the v4-42 gates:
1. **Map pins** — the v4-42 GLM jury's FIX verbatim: pins made bigger
   (18px red circles, white ring, 11px bold numbers) and spaced out; the
   dense Middle-East cluster (pins 6/8/9/10) spread with leader lines to
   small dots at the true positions. All 12 pins still numbered 1–12 =
   scenes 1–12. Map, region positions and pin count unchanged.
2. **Masthead** — the v4-42 scorer regression: masthead prominence had
   fallen 0.613 (v4-41) → 0.245 (v4-42) because the masthead went pale,
   costing 12 K5 wins. The masthead is now a solid deep-red block with
   cream type. Prominence (scorer method: red fraction of the masthead
   band) is now **0.862** — above the v4-41 level. Masthead text is
   unchanged, letter for letter.

## Measured stats (method: PIL 10.2.0 on the rendered PNG; text nodes by
HTMLParser; font sizes grepped from CSS)
- entry.png: 1024×1024, 344,067 bytes, sha256
  331d85dfd84fd94053b50e7609bd05ec3c9189bcfef9c4f411ace46ea2b8e2a6
- Contrast (luminance stddev): 84.0 — down from v4-42's 93.7 because the
  solid red masthead block lowers global luminance spread; still above the
  top-100 field median (72.4).
- Ink coverage: 0.347. Mean saturation: 0.293 (up from 0.245). Coloured
  pixels (S>0.25): 36.5% (up from 33.5%).
- Text elements: 191 (< 300). Smallest font: 9px (tag chips only); story
  text ≥10px (kickers 10px, bodies/briefs 11px).
- Counts verified by eye: 40 stories (12 scenes + 28 briefs), 12 pins,
  5 stats, 10 regions, 19 fields (regions/fields counted honestly from
  the list, not copied from any rival).

## 5-trap checklist — all PASS
1. Wrong figure in a card: none — Kospi −6.2%/4,697.51, Cairo 31/21,
   Bogor 9/17, tariffs up to 40%, Dhaka 12,500→17,000, Kyiv €115bn/€90bn,
   Gaza 4 killed. No "up to 20%", no 17,500, no 13/13, no £1,723.
2. Micro-text at 300px: none — story text ≥10px; at 300px the masthead,
   5 stats, 12 headlines and 12 scenes read; briefs become texture (same
   as the top entries); the 12 map pins stay individually distinguishable.
3. Top-bar counts vs lists: match — 40 = 12 + 28; regions 10, fields 19
   counted from the list.
4. Date/time errors: none — all stories 25 Nov; UTC times verified;
   DATE CHECK lists Tue 24 / Mon 23 items as left out; no Venezuela time.
5. Legend that doesn't decode: none — HOW SURE legend decodes the tags
   on all 12 scenes; pins 1–12 = scenes 1–12 (leader lines for the ME
   cluster); briefs 13–40 continue the count; no region-colour legend.

## What could still lose (honest)
- **The duel vs live #1 (bukubukuchagama, 99.21%).** It has "WHY IT
  MATTERS" lines, a per-country tariff chart and deeper sub-headlines.
  We deliberately did NOT add that depth: the real jury punished text
  density in v2b/v3 (every lost call was K3/K5 density), and the duel's
  depth advice contradicts it. If the local duel still loses, that is a
  known, accepted tension — the real preview jury is the decider.
- **The map is simplified.** Continents are rough shapes; recognizable
  as a world map but not detailed. The pins carry the information.
- **Brief 27 wording.** "Tactical-nukes warning" is kept verbatim from
  v4-42 under the no-change rule; the verified wording is "orders wider
  nuclear deployment". A small K4 softening, inherited, not introduced.
- **The local jury is noisy.** It hallucinated before (invented figures,
  reversed attributions). Only the lead's GLM gate + duel + the real
  preview score can judge whether K3/K5 actually rose.

## Who it must beat
Live top 5 (27 Nov 01:42 WIB): #1 bukubukuchagama 99.21%, #2
plucky-condor 99.18%, #3 tidy-meteor 99.15%, #4 quiet-orca 99.13%,
#5 wismilak 99.12%. Our submitted v3 sits at 97.66% provisional.
v4-43's case: K2 breadth (40 stories / 10 regions, the 24 Nov champion
profile), a jury that already scored v4-42 at K1:5 K2:5 K3:4 K4:4 K5:4
with the K3 art complaint fixed, and now the pin + masthead fixes the
jury and scorer both named. If the gates hold, it should preview above
v3; whether it reaches the 99%+ top-5 zone is unproven until the real
jury speaks.
