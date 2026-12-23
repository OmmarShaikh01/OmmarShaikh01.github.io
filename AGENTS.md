# Notes for agents

This file holds facts that the code and the git history do not show.

## Goal
A visitor gives the first screen a few seconds. In that time it must say who Ommar Shaikh is and what
they build: name, role, company, product. Keep these lines still and easy to read in every frame. The
glitch goes into the picture, the light and the menu, never into this text.

## Design rules
- The glitch is the design. It is the main thing on the screen, not a short effect on a still picture.
  A first version with drawn tiles, columns of letters and a flat silhouette was rejected.
- Black and white only. The picture can use gray levels, as a photo does.
- System Helvetica or Arial. No web fonts, no icons, no new dependencies.
- On desktop, the hero is one black screen and does not scroll. Each section has its own URL.
- On phones (`src/components/phone.ts`), the hero is the first screen of one long page with all sections
  below it, and the menu jumps to them. The section URLs still work. The owner asked for this.
- The figure and the name are the focus. The figure stands on the name. The tear is one line behind the
  head that crosses the full screen and gets thin at the right. The area below it stays almost empty.
- The menu is small on purpose: the same text size as the lines below the name, in the bottom right
  corner, without rules. A version with large ruled rows was rejected.

## Sources of the glitch
The owner gave four pictures as style references. They are not in this repository. Two of them show
real people: do not put them, or edits of them, in the site.

| Part of `src/components/glitch.glsl` | Source |
|---|---|
| Dark figure against light, squares of all sizes at the top right | Picture of a silhouette that breaks into squares |
| Rows of dashes, slices, smears to the right | Picture of a face that becomes thin scan lines |
| Dots where the light is weak | Picture of a face made of a dot grid |
| Light on the edge of the shoulders | Picture of a body made of columns of code |
| One bright line behind the head, large black areas | The Blackwall in Cyberpunk 2077: [GDC 2024 talk](https://gdcvault.com/play/1034523/Visual-Effects-Summit-Creating-the) |
| One cut in an empty field | [Fontana, Spatial Concept: Expectation](https://www.moma.org/collection/works/79874) |
| Figure against hard type, no color | [Hofmann, Giselle](https://www.sfmoma.org/artwork/2014.669/) |
| Most of the area stays empty | [Muller-Brockmann, Der Film](https://www.moma.org/collection/works/4882) |

## Silhouette
`src/assets/silhouette.png` is a placeholder of a person who does not exist. The owner replaces it with
their own. Rules for the new file:
- Keep the file name. Use a PNG with a transparent background. An opaque photo becomes a black box.
- Only the shape counts. The colors and the size of the picture do not.
- Head and shoulders from the front, with the head in the middle and its top at the top edge. The neck
  is at about 30% of the height, the shoulders at 45%.
- Fill the gaps between the arms and the body. Light comes through each gap.

The placeholder comes from ElevenLabs: flow `tdxj6XBPYXLTlu4yqYW4`, generation `HRHqAqhIFaRHzjQjhrMq`,
model `gpt-image-2.5-sunburst`. Prompt in short: head and shoulders of a generic person from the front,
solid black, no face, no detail, transparent background.

## Motion limits
- Motion that starts by itself and lasts more than 5 seconds needs a control
  ([WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)). The hero has the
  "Pause" button. The header of a section page stops after 4 seconds.
- No area larger than 25% of 341x256 px can flash more than three times in one second
  ([WCAG 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)).
  Measured on the pixels of the canvas, from 1024x768 to 2560x1440: at most 3.1% without a pointer and
  18.6% with one (it jumps between the figure and the menu at 2560x1440). Bursts and touches must not
  overlap: when they did, the value was 25%. Measure again after a change to `CUT`, `BURST`, `CALM`,
  `GAP`, `TOUCH` or to a factor of `time` in the shader.
- With reduced motion, the picture is still, and "Play" starts it.
- Without WebGL2 there is no picture. All text and links stay.

## Content decisions
- The text comes from the live site before this design. Its em dashes stay.
- The phone number stays off the site.
- `/resume.html`, the social preview tags and the structured data were removed on purpose.

## Operation
- A push to `gh-pages` or `main` deploys the site.
- GitHub Pages serves `about.html` at `/about`, so the site has no router. A new section needs three
  things: an entry in `src/sections/index.ts`, an HTML file in the root and a line in `vite.config.ts`.
- Not tested: Safari and Firefox.
