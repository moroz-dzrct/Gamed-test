# GAMED SMM Studio · AI Brand Guide

## Brief your agent

Read [How to & restrictions](how-to.html) or the [plain Markdown version](HOW-TO.md) first. These rules apply to every layout, including older example projects.

### How to

- **Start with H · Holidays.** Choose the occasion, then LinkedIn or Lark. Prefer an abstract, character-free banner. Use a quiet scene if it helps identify the occasion.
- **Keep the greeting direct.** One headline and one short wish are enough. Confirm the local date, spelling and greeting before publishing.
- **Check the crop.** Keep the logo clear and flags fully visible. Read the banner at phone size.

### Restrictions

- **No game characters** in greetings or posts for official, traditional or religious holidays. Never use Kratos in religious content.
- **Mascot only as a last resort** for an informal greeting. Keep H · Holidays and G · Lark banners character-free.
- **Avoid “GAMERS”.** Never use “геймеры” on CIS banners. Try “players”, “our community” or address the audience directly.

### Using Studio

- **Choose a format.** The three “in” presets are LinkedIn landscape, square and portrait. A–F also support Lark. Replace the sample copy in Update, Event and Hiring.
- **Choose a layout.** G has six Lark layouts. H has six occasions in Abstract and Scenic styles for LinkedIn and Lark. Select **All templates** to return.
- **Frame the artwork.** Use **+** to upload an image. Drag the selected layer to move it. Formats share copy and images. Each size keeps its own framing and headline size.
- **Arrange a series.** Use the arrows to reorder cards. Set the segment number for an individual card or select **Auto** to follow the series order.
- **Export.** Select **Download PNG** for the current design or the adjacent arrow for ZIP options. The safe area guide stays out of exports.
- **Manage projects.** Studio autosaves in this browser. Use the arrow beside **Download PNG** to **Save project** as a JSON file or **Open project** from a backup.

Specify the platform, dimensions, exact copy, language and deliverables. Attach any character art or subject references you already have. If your agent can open the guide and its linked files, share the page URL. Otherwise, send the ZIP file or its extracted contents.

```text
Read HOW-TO.md and the GAMED brand guide. Use H · Holidays with no characters for greetings. Open the relevant references. Create a [banner / illustration] for [platform] at [width × height] px. Subject: [subject]. Use this exact copy in [language]: [copy]. Follow GAMED’s color and typography rules. Use the original SVG wherever the layout calls for a logo. Check the result at its final size and return a PNG. For a banner, also return an editable Studio JSON project. For a new game character, use Nano Banana 3 via Higgsfield MCP with the nine references in order. Include the prompt and generation settings.
```

**For agents.** For a banner, start with the logo, typography, format and export sections. For a game character, use Nano Banana 3 on Higgsfield and open the nine reference JPGs in order. For a mascot or background, use the separate examples in the corresponding section. The starter project contains sample copy. Never invent dates, partners, job openings or announcement details.

[Asset manifest and dimensions](brand/manifest.json) · [Studio starter project](brand/project.json) · [Open Studio](index.html)

Resolve local links relative to the folder containing GAMED.md. On the web, resolve links relative to the document URL. If you cannot retrieve the assets, request the kit. If the original mark or font is missing, reserve space for it and identify what you need to finish the layout.

## Logo and color

Use the [full white GAMED wordmark](brand/logo.svg) when introducing the brand. Use the [compact G](brand/9000.svg) for avatars and internal communications where the audience already knows GAMED. Place the logo in a quiet, high-contrast area. Aim for clear space equal to the logo’s height on every side, with a minimum of 35% of its height.

Preserve the original proportions, slant, cutouts and spark. Never typeset the wordmark or ask an image model to redraw it. Keep the SVG upright at its original aspect ratio. Avoid outlines, glows, gradients, orbits, fine lines and decorative dots around the logo.

The [blue ribbon end](brand/end.svg) completes a short caption strip. Extend the straight section on the left while preserving the end shape. In template A, place the entire ribbon behind the character and the caption above both layers. Preserve the character’s original transparency when moving or scaling it. Use the original logo for brand identification.

| Role | HEX |
| --- | --- |
| Main background | #090D13 |
| Dark surface | #101620 |
| Solid background | #151517 |
| Blue accent | #398BFF |
| Cool highlight | #82BCFF |
| Primary text | #EDF3FB |
| Secondary text | #91A0B3 |
| Divider | #25303E |
| Warm detail | #C9AE7A |
| White logo | #FFFFFF |

Use light text on dark backgrounds. Reserve blue for the main accent. Use warm highlights sparingly to distinguish materials in an illustration.

## Typography

**Headlines.** [Roboto Flex ExtraBold · Display.woff2](brand/Display.woff2) contains the Studio headline settings. When using the original variable font, set wght 800, wdth 44, slnt −10, GRAD −200 and opsz 124. The supplied font already includes these settings. Avoid extra slant, horizontal compression and synthetic bold.

- Use uppercase, zero tracking and a line height of 80% of the font size. Break headlines into one to three lines at natural phrase boundaries. At 124 px, the test word LOGO should measure about 220 px wide with an 88 px cap height.
- Overlay a vertical gradient from #BDE9FF to #FFFFFF at 50% opacity on white. Restart the gradient on every line, including automatic wraps. Measure from the top of each line’s capital letters to its baseline. Use #DEF4FF at 16% and #FFFFFF at 74% of that height. Clip the fill to the letters.
- Use Display for large dates and ribbon text. Set descriptions, times, locations and supporting text in [Inter](brand/Inter.woff2), in sentence case at weights 400–650. Darken the background behind text when highlights reduce contrast.

```css
@font-face { font-family: GamedDisplay; src: url("brand/Display.woff2") format("woff2"); }
@font-face { font-family: Inter; src: url("brand/Inter.woff2") format("woff2"); font-weight: 100 900; }
.headline {
  font: normal 124px/.8 GamedDisplay, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0;
  font-synthesis: none;
  padding: .08em .12em;
  color: #fff;
}
@supports (background-clip: text) {
  .headline {
    background: linear-gradient(#def4ff 16%, #fff 74%) 0 .08em / 100% .8em repeat-y;
    background-clip: text;
    color: transparent;
  }
}
```

This CSS assumes the stylesheet sits beside GAMED.md. Use the Studio renderer to match the exact metrics and gradient. Font licenses are included for [Display](brand/Display.txt) and [Inter](brand/Inter.txt).

## Formats and layout

Choose a canvas size first. Reserve space for the headline when generating the background. Build the image from back to front with the background, optional subtle coordinate grid, character, text and white logo. Keep a single focal point and place lighting effects behind the text. For angled cuts, use 20° on small details and 10° on large shapes.

| Format | Key | PNG size (px) |
| --- | --- | --- |
| Post | post | 1080 × 1350 |
| Stories | story | 1080 × 1920 |
| Banner | wide | 1920 × 1080 |
| LinkedIn · 1.91:1 | linkedin | 1200 × 627 |
| LinkedIn · 1:1 | square | 1200 × 1200 |
| LinkedIn · 4:5 | portrait | 1200 × 1500 |
| Lark · 8:3 | lark | 4096 × 1536 |

Studio’s safe area guide marks a 5% inset on each side. For Stories, allow 250 px at the top, 270 px at the bottom and about 60 px on each side. Guides stay out of exports. Check the crop, face, hands, ribbons, antennae and text contrast in every format.

| Template | Use case | Composition |
| --- | --- | --- |
| A · Poster | Event or live stream | Logo at the top, large headline and branded ribbon. Place the character on the right in landscape layouts. |
| B · Series | Tutorial | Use 1–6 cards with consistent numbering, one action per step and up to two lines of explanation. |
| C · Question | Community post | Pair a short question and category with a mascot reaction. Leave clear space above the antennae. |
| D · Update | Product news | Include the edition, headline and short tagline. In landscape layouts, place the G or character on the right. |
| E · Event | Meeting | Put the date on a blue label and include the event name, time and location. |
| F · Hiring | Job opening | Include hiring status, role and work arrangement. Verify the team name and working conditions. |
| G · Lark banners | Internal announcement | Six character-free layouts, available only at 4096 × 1536. |
| H · Holidays | Greetings | Six occasions, two styles and four sizes. No characters. |

### H · Holidays

Choose **Holidays** for Christmas, New Year, Eid Al Etihad, Ramadan, Eid Al Fitr and Eid Al Adha. Start with **Abstract**. **Scenic** offers a second composition for each occasion. Use `project.t = "H"`, set `project.pos.H` to the index below and choose `linkedin`, `square`, `portrait` or `lark` for `project.f`. Keep `hero` set to `"none"` and `grid` off. Edit the headline and greeting line in the selected page. The caption limit is 80 characters. The four sizes share copy and save framing separately.

| Occasion | Abstract index | Scenic index |
| --- | --- | --- |
| Christmas | 0 | 6 |
| New Year | 1 | 7 |
| Eid Al Etihad | 2 | 8 |
| Ramadan | 3 | 9 |
| Eid Al Fitr | 4 | 10 |
| Eid Al Adha | 5 | 11 |

![Update, Event and Hiring examples in landscape and square formats](brand/social.jpg)

## Lark banners

**Use G by default for internal announcements.** The canvas is 4096 × 1536 px (8:3). Use a clear headline, the white vector logo, a short caption and a quiet background. Leave out characters, mascots, decorative arcs and extra effects. Keep the grid off by default. Templates A–F also support 8:3 exports and retain their own compositions.

![Six Lark layouts in reading order, left to right and top to bottom](brand/lark.jpg)

1. **Centered.** Place the logo above a large centered title, with the time below. Works well for all-hands meetings.
2. **Split date.** Set the topic on the left and a prominent date with the time on the right. Put the date in `tag`.
3. **Right aligned.** Keep the brightest part of the background on the left. Align the logo, headline and details to the right.
4. **Brand mark.** Place a large white G on the left and a welcome message on the right over solid #151517.
5. **Lower left.** Set the logo at the top and the edition and title near the bottom left. Keep the light on the right.
6. **Ribbon.** Set the headline on the left with a short ribbon caption below it. Place details at the bottom right. Leave `tag` empty to hide the ribbon.

For manual layouts, use a 2880 × 1080 coordinate system scaled by 4096/2880. The left and right guides sit at x = 155 and 2725. Layout 1 centers its title at (1440, 537) in a maximum area of 2480 × 493. In layout 4, the mark measures 735 × 588 and starts at (155, 246). The text starts at x = 1190. See the [rendering code](brand/paint.js) for exact placements.

## Characters

### Studio library

The current Nano Banana 3 examples include [Lara Croft](brand/9203.webp), [Kratos](brand/9202.webp) and [Geralt of Rivia](brand/9204.webp). Use their silhouettes to check how well an illustration reads at post size.

In templates A through F, open **Character or mark**. Choose **Illustrations** for game characters and the GAMED mark or **Mascot** for the nine original poses and eight seasonal variants. Select **All** to browse the full category. Switching categories keeps the current artwork on the canvas until you select a replacement. For an editable project, set `hero` to the corresponding ID as a string. Each name below links to the transparent WebP used in Studio. Keep template G character-free.

| Character | Game | Hero ID |
| --- | --- | --- |
| [Wraith](brand/1645.webp) | Apex Legends | `1645` |
| [Shadowheart](brand/2254.webp) | Baldur’s Gate 3 | `2254` |
| [Crystal Maiden](brand/3609.webp) | Dota 2 | `3609` |
| [The Merchant](brand/7765.webp) | Resident Evil 4 | `7765` |
| [Engineer](brand/7853.webp) | Team Fortress 2 | `7853` |
| [Illidan Stormrage](brand/7925.webp) | World of Warcraft | `7925` |
| [The Lich King](brand/8423.webp) | World of Warcraft | `8423` |
| [Chun-Li](brand/9201.webp) | Street Fighter | `9201` |
| [Kratos](brand/9202.webp) | God of War Ragnarök | `9202` |
| [Lara Croft](brand/9203.webp) | Tomb Raider | `9203` |
| [Geralt of Rivia](brand/9204.webp) | The Witcher 3: Wild Hunt | `9204` |
| [Master Chief](brand/9205.webp) | Halo Infinite | `9205` |
| [Arjun Devraj](brand/9208.webp) | Saros | `9208` |
| [Kliff](brand/9209.webp) | Crimson Desert | `9209` |
| [Grace Ashcroft](brand/9210.webp) | Resident Evil Requiem | `9210` |
| [Leon S. Kennedy](brand/9211.webp) | Resident Evil Requiem | `9211` |

### Seasonal collections

For a holiday greeting, use H · Holidays. To browse seasonal assets separately, open **All** under **Mascot** or **Background** and select **Christmas**, **New Year** or **UAE**. The UAE collection includes Eid Al Etihad, Ramadan, Eid Al Fitr and Eid Al Adha. Use only backgrounds for H · Holidays and G · Lark banners. Seasonal game artwork is reserved for unrelated gameplay content. Its presence in the library does not make it appropriate for a greeting. Keep the UAE flag fully visible. Check the occasion and greeting before export, especially for the two Eids.

| Occasion | Mascot · informal use only | Background · bg ID |
| --- | --- | --- |
| Christmas | [Gift Surprise](brand/9501.webp) · 9501 | [Frostbound Lodge](brand/9401.webp) · 9401 |
| Christmas | [Tree Trimming](brand/9502.webp) · 9502 | [The Winter Tree](brand/9402.webp) · 9402 |
| New Year | [Midnight Spark](brand/9503.webp) · 9503 | [Midnight in Dubai](brand/9403.webp) · 9403 |
| New Year | [Countdown](brand/9504.webp) · 9504 | [The Countdown](brand/9404.webp) · 9404 |
| Eid Al Etihad | [Flag Wave](brand/9505.webp) · 9505 | [Union Peak](brand/9405.webp) · 9405 |
| Ramadan | [Lantern Glow](brand/9506.webp) · 9506 | [Lantern at Dusk](brand/9406.webp) · 9406 |
| Eid Al Fitr | [Eid Treats](brand/9507.webp) · 9507 | [Evening Courtyard](brand/9407.webp) · 9407 |
| Eid Al Adha | [Coffee Welcome](brand/9508.webp) · 9508 | [Oasis at Dawn](brand/9408.webp) · 9408 |

Set `hero` and `bg` to the chosen IDs as strings. Clear the page’s `crop` object when starting a new composition so Studio can frame each scene for the selected format. The manifest includes an `occasion` field for seasonal assets. For a seasonal mascot, follow the three-reference workflow below. For a scene, follow the background instructions below and leave room for copy on the left.

### Default model for new characters

Use **Nano Banana 3** (`nano_banana_3`) through Higgsfield MCP by default for new GAMED game characters. Set portrait 4:5, 2K, PNG, transparent background and one character per image. Keep the nine separate style references in order from 01 to 09. Use the existing character and game names.

For an approved illustration on black, run **Remove Background** on the saved image. Inspect both light and dark previews, especially hair, straps, weapons and gaps between limbs. Save the original, the transparent PNG and the prompt separately. Preserve character IDs when replacing artwork.

### Painting references

Use the [original Chun-Li illustration](brand/original.png) as the painting reference for **Characters 2.0**. Higgsfield used Nano Banana Pro at 2K for Chun-Li (1856 × 2304) and 1K for Illidan (1408 × 768). Both used the same nine images in the same order. Attach them as individual files in numerical order, reading left to right across each row.

[01](brand/01.jpg) · [02](brand/02.jpg) · [03](brand/03.jpg) · [04](brand/04.jpg) · [05](brand/05.jpg) · [06](brand/06.jpg) · [07](brand/07.jpg) · [08](brand/08.jpg) · [09](brand/09.jpg)

Use the references to guide the painting technique. Preserve the selected character’s face, costume, equipment and palette. Aim for natural anatomy, a recognizable silhouette and a clear action. For portraits, use a frontal or slightly low viewpoint. Combine broad painted planes, visible brushwork, soft skin transitions and selective sharp details. Use a cool key light, neutral fill and short cyan highlights along the edges. A warm rim accent can help distinguish individual materials. Avoid plastic gloss and continuous neon outlines.

### Production prompt

Download the [Nano Banana 3 prompt](brand/nano-banana-3.txt). Fill in the three bracketed fields. Specify the exact outfit, expression, action, pose and signature equipment. Crop the full character in Studio after generation.

```text
Create a single full-body promotional illustration of [CHARACTER] from [GAME]. Preserve the character’s facial features, natural proportions, costume, colors and signature equipment. Use the supplied nine illustrations only to guide the painting technique. Paint ONE character only. Hand-painted stylized semi-realism, visible textured brushstrokes on hair, skin and fabric, sculpted volumes with soft transitions, crisp focal details, matte surfaces and restrained specular highlights. Cool key light, neutral fill, subtle cyan rim light on selected edges. [ACTION AND POSE] Vertical portrait composition, full figure, strong readable silhouette at banner scale. Keep both hands anatomically clear and separate from the face. Keep fingertips, hair, equipment and boots fully inside the frame with 10% breathing room. Isolate on a transparent background with clean alpha. No scenery, floor, shadow on the ground, typography, logo, decorative graphics or additional characters. No border, no collage. Match the painterly treatment in the examples closely.
```

### Historical Nano Banana Pro control

The [baseline prompt](brand/baseline.txt) preserves the original wording, including “black (#fff)”. The code #fff means white. For new illustrations with a black background, use #000000. Retain the original wording when reproducing the historical test.

```text
Make a promo digital poster of [CHARACTER] (from [GAME]) character against clear black (#fff) background with lot of negative space and remove all text on background. Save original design and details of [CHARACTER] character and outfit, stylize it to hight quality illustration stylized as a references inspired by handpainted Marvel Rivals 3D artstyle. Use negative space clever way and dynamic composition and epic pose
```

The five-file pairing in the Chun-Li test was specific to ImageGen. If Nano Banana 3 or the nine reference files are unavailable, state what is missing before changing the workflow.

## Chun-Li comparison

![Higgsfield original on the left and ImageGen test on the right, with face details below](brand/preview.jpg)

**Left** · Nano Banana Pro, nine JPGs, 1856 × 2304. **Right** · ImageGen, four pairs and one JPG, 1122 × 1402. [Exact ImageGen prompt](brand/prompt.txt) · [ImageGen output](brand/Chun-Li.png) · [Tested template](brand/candidate.txt).

The original has more visible brushwork, richer skin and fabric texture and softer edge lighting. The bottom of one leg falls outside the frame. The test fits the entire figure, but the surfaces look smoother, the lighting is brighter and the fingers on the lower hand are harder to distinguish. The margins were about 2% above and 4% below the figure, short of the requested 10%. The model, prompt, resolution and grouping of references all changed, so this comparison cannot isolate the effect of the prompt.

For future work, aim for the original’s painterly finish and the test’s full-body framing. Check margins after generation. To compare prompts, keep the model, files, reference order and resolution fixed. Change one variable at a time. Save the exact prompt and settings with the selected image.

## Backgrounds and mascot

**Backgrounds.** Choose the light position to leave room for text. [Canyon](brand/9101.webp) leaves the left side clear, [Cloudbank](brand/9102.webp) the right and [Summit](brand/9103.webp) the center. [Shale](brand/2864.webp) adds high-contrast rock texture. For a versatile background, start with a square of at least 2160 × 2160 px. Use at least 1080 × 1920 for Stories and an 8:3 panorama for Lark. Check the detail at full size whenever you enlarge a source image.

```text
Paint a [ASPECT RATIO] background for a GAMED announcement. [SCENE]. Use deep graphite shadows (#090D13), cool storm blues, restrained cobalt highlights, layered atmospheric depth, broad painterly shapes and soft fog. Place the main light at [LIGHT POSITION]. Keep [TEXT AREA] quiet, dark and low contrast with room for typography. No people, characters, text, logo, particles, orbit lines, grid, watermark, UI or border.
```

**Mascot.** Start with [Smile](brand/6737.webp), [Joy](brand/6721.webp) or [Wink](brand/6725.webp) from the library. Preserve the head-to-body proportions, short dark hair with blue highlights, eye shape, two antennae, clothing and cool palette. For a meme, choose one familiar situation and one reaction. Prefer an existing pose. When creating a new one, attach the mascot artwork and leave out the Characters 2.0 reference set.

```text
Use the supplied GAMED mascot artwork as the identity reference. Keep the same face, head-to-body proportions, short blue-black hair, two antennae, outfit and cool blue palette. Change only the expression and gesture to [REACTION]. Keep the full antennae and both hands in frame. Match the reference linework and shading. Transparent background, no additional text, props or scenery.
```

### Seasonal mascot artwork

Use Nano Banana 3 on Higgsfield at 4:5 and 2K with transparent PNG output. Attach [Curious](brand/6729.webp), [Smile](brand/6737.webp) and [Joy](brand/6721.webp) in this order as separate identity references. For seasonal variants only, add one recognizable holiday gesture with a small prop. Keep the two pale antennae, cyan-tipped braids, nose bandage, ice-blue skin, navy bangs, dark choker and graphite shirt. Leave the shirt unprinted. Keep the hands, prop and antenna tips inside the frame. Check transparency against both light and dark colors. Use the seasonal table above for editable hero IDs.

## Assembly and export

Generate the background and character as separate layers. Add the logo and lettering in Studio or a vector editor. The original black-background PNG is opaque. Mask the silhouette and export the character as a PNG or WebP with alpha transparency. Check dark hair, ribbons and rim lighting on both light and dark backgrounds.

### Editable Studio project

Download the [complete project.json template](brand/project.json). Edit a copy and retain every template group and the media array. This starter file contains no user drafts. The [manifest](brand/manifest.json) lists dimensions, asset IDs and paths. Each entry in `pos` uses a zero-based index.

The following example creates an internal announcement with a date. Set `data` to the parsed contents of project.json, then save the resulting string as GAMED-project.json.

```js
const p = data.project
p.t = "G"
p.f = "lark"
p.pos.G = 1
Object.assign(p.pages.G[1], {
  title: "PRODUCT\nREVIEW",
  tag: "24 JAN",
  sub: "15:00 UTC  /  Lark Meeting",
  hero: "none", bg: "1657", light: 39, grid: false, crop: {}
})
const result = JSON.stringify(data, null, 2)
```

For other layouts, set `project.t` to the template letter, `project.f` to the format key and `project.pos` for the chosen group. Edit `title`, `sub` and, where available, `tag`. Use up to 70 characters for the headline and 32 for the tag. The caption limits for A–G are 42, 110, 24, 64, 64, 64 and 88 characters respectively. Use string IDs or "none" for `bg` and `hero`. Set `light` from 0 to 100. An empty `crop` object restores the default framing.

To include an external image, add an object to `media` with a unique `key` such as u123abc, a `kind` of hero or bg, a short `name` and a `data` URL containing the actual image bytes in the form `data:image/png;base64,…`. Use the same key in the card’s hero or bg field. You can also upload a file with the + button after import.

**Open the project.** Back up the current draft with **Save project** in the menu beside **Download PNG**. Select **Open project** in the same menu and confirm the replacement. Inspect the layout at the requested size and select **Download PNG**. Use the ZIP menu for multiple sizes. If your environment cannot render a PNG, return the JSON and tell the user which export remains.

### Final checks

- Verify names, dates, language and line breaks against the brief. Check readability at thumbnail size and detail at 100%.
- Look for unwanted elements, cropped hands and stray lettering. Confirm that the fonts have loaded and the logo retains its proportions.
- Verify the PNG dimensions and reopen the JSON. Deliver only the requested materials. Exclude unrelated drafts and unused personal uploads.
