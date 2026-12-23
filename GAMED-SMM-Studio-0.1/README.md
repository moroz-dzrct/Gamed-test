# GAMED SMM Studio

[Open Studio](index.html) in Chrome. The editor includes its own fonts, graphics and rendering code. It works offline. Keep the companion files alongside it to use the AI Guide.

Select **How to & restrictions** in the header and expand **Using Studio** for a quick introduction.

## Holidays

Read [How to & restrictions](how-to.html) or [HOW-TO.md](HOW-TO.md). Choose **H · Holidays**, select **Abstract** or **Scenic**, then choose the occasion. The four formats share your copy. Select a LinkedIn size or Lark and adjust framing. The ZIP menu can export all four sizes of one layout or all six occasions in the current style and size. H is character-free. Do not reuse game characters from older seasonal examples in greetings.

## AI Guide

Select **AI Guide** in the header, or **AI** on a phone. You can also open the [AI Brand Guide](agents.html), read [GAMED.md](GAMED.md) or download the [complete agent kit](GAMED-Agent-Kit.zip).

- **Offline** — Select **Copy brief**, replace the bracketed fields and attach the ZIP. To use the kit locally, extract the entire archive and open agents.html. It includes the editor, guide, original SVGs, fonts and licenses, visual references and a starter project. Keep GAMED.md beside the brand folder so its relative links work.
- **On a website** — Select **Copy guide link**. The link opens agents.html without session parameters. The agent needs access to the page and its linked assets. If access is restricted, send the kit.
- **Editable banners** — Ask the agent to edit a copy of the [starter project](brand/project.json). Back up your draft with **Save project** in the menu beside **Download PNG**, then import the returned JSON with **Open project** in the same menu. Confirming the import replaces the current layout. Check the result before exporting.

## Create and export a post

1. Choose a template, variant and format. For a series, use the arrows to reorder cards. Add or remove cards to create a sequence of one to six steps.
2. Enter a headline of up to three lines. A series description can span two lines. Studio reduces the font size when needed. Shorten the copy or add a line break if it becomes hard to read.
3. Choose **Illustrations** or **Mascot**, then select **All** to browse that category. Switching categories keeps the current artwork until you select a replacement. Use **+** to upload one or more files. Choose **No character** for a background-only design.
4. Drag the selected character or background on the canvas. Position, scale and headline size are saved separately for each format. Copy, selected images, brightness and the brand grid are shared across formats for the current variant.
5. Turn on **Safe area** below the canvas to check the margins. Stories reserve 250 px at the top and 270 px at the bottom. The guide stays out of exports.
6. Select **Download PNG** to save the current layout. The adjacent arrow opens ZIP options for multiple formats or cards.
7. Save a JSON backup from **Save project** in the menu beside **Download PNG** before switching computers, browsers or file locations. Autosave depends on the browser and the editor URL. To move your work, take the editor and project JSON. The JSON includes your uploaded media library. Check its contents before sharing.

## LinkedIn and Lark

Templates A–F support seven formats. The three **in** buttons select LinkedIn landscape (1200 × 627), square (1200 × 1200) and portrait (1200 × 1500). Select **LinkedIn · 3 sizes · ZIP** to export the current card in all three sizes. The **Lark** format uses an 8:3 canvas at 4096 × 1536.

Choose **G · Lark banners** for six internal layouts without characters. Select a thumbnail on the left. Each layout stores its own headline, details and background. The second layout has a date field. The sixth hides its ribbon when the caption is empty. Choose **All 6 Lark banners · ZIP** to export the set. **All templates** returns to the previous layout.

Use **D · Update** for an edition and tagline, **E · Event** for a date, time and location, or **F · Hiring** for a role and work arrangement. Dates and vacancies are examples. Find the G mark under **Illustrations → All**.

## Artwork

In **Background → All**, Canyon, Cloudbank and Summit are ImageGen panoramas created for Studio. Shale comes from the brand guide. Templates A–F also include 17 poses under **Mascot → All** and five optional **Lighting** effects from the guide. Lighting effects are off by default.

Use dark backgrounds with soft light and room to crop. Leave text, logos, grids and characters on separate layers. A square of at least 2160 × 2160 px works across formats. For Stories, use at least 1080 × 1920. Upload characters as transparent PNGs or WebPs.

Use **Nano Banana 3** (`nano_banana_3`) through Higgsfield MCP by default for new GAMED game characters. Set portrait 4:5, 2K, PNG, transparent background and one character per image. Keep the nine separate style references in order from 01 to 09. Use the existing character and game names.

The [Chun-Li comparison](agents.html#comparison) uses the Higgsfield original as the reference for brushwork and the ImageGen test for full-body framing. The original used Nano Banana Pro with nine separate images. ImageGen used four pairs and one JPG. The entire figure fits in the test, but its top and bottom margins fall short of the requested 10%. Check brushwork, reflections, hand anatomy and clear space. Several conditions changed at once.

## Deployment

Extract the archive into the local repository root, including `.gitignore` and `.nojekyll`. Commit the extracted files and push with Git or GitHub Desktop. The prebuilt site runs without a server-side Node.js installation or database.

For static hosting, keep `index.html`, `agents.html`, `how-to.html`, `GAMED.md`, `HOW-TO.md`, `GAMED-Agent-Kit.zip` and the complete `brand/` folder together. Serve HTML as UTF-8. Check both header links after deployment.

The editor does not include sign-in. Anyone with access to the site can access its assets. Configure access controls on the host if the material is private. After deployment, open the guide, download the kit, edit a headline and export a PNG.

## Development

Use Node.js 22.23.3 and npm in the repository root.

```sh
npm install
npm run build
```

The build regenerates the editor, both guide pages, Markdown files, brand folder and agent ZIP. Edit the usage instructions in `src/guide/rules.md` and their layout in `src/guide/how-to.html`. Edit the guide in `src/guide/content.md` and its presentation in `src/guide/page.html`. The build reads canvas sizes, asset IDs and starter layouts from `src/paint.js`. Keep source changes separate from generated files.
