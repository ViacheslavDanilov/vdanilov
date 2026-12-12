---
name: Viacheslav Danilov Portfolio
description: A dark-first, glass-and-glow professional record for a researcher and engineering lead, with a light theme.
colors:
  ink: "#0a0e14"
  card-slate: "#151a1f"
  paper-light: "#f1f4f8"
  signal-cyan: "#03b1fb"
  text-soft: "#c4ccd8"
  text-muted: "#9aa5b4"
  badge-blue: "#51a2ff"
  badge-violet: "#a684ff"
  badge-teal: "#00d5be"
  badge-cyan: "#00d3f2"
  badge-sky: "#00bcff"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.05em"
rounded:
  lg: "8px"
  xl: "12px"
  "2xl": "16px"
  "3xl": "24px"
  glow: "14px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  section: "96px"
components:
  nav-pill:
    backgroundColor: "rgba(255,255,255,0.10)"
    textColor: "{colors.text-soft}"
    rounded: "{rounded.full}"
    height: "56px"
  nav-link-active:
    backgroundColor: "rgba(3,177,251,0.15)"
    textColor: "{colors.signal-cyan}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  button-glass:
    backgroundColor: "transparent"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 32px"
  glow-card:
    backgroundColor: "rgba(153,153,153,0.06)"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  badge:
    backgroundColor: "rgba(21,93,252,0.20)"
    textColor: "{colors.badge-blue}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  keyword-highlight:
    textColor: "{colors.signal-cyan}"
  tab-selected:
    backgroundColor: "rgba(3,177,251,0.20)"
    rounded: "{rounded.full}"
    padding: "8px 16px"
---

# Design System: Viacheslav Danilov Portfolio

## Overview

**Creative North Star: "The Night Ledger"**

A near-black page with one cool cyan signal. Content sits on faint glass panels that light up under the pointer, the way a ledger page answers a finger running down it. Dark is the default theme and a light one sits behind a switch in the navbar. Colour roles below are named by role, not by "dark", and the values are the dark ones unless the Light theme section says otherwise.

The tone is calm and exact. Text is dense and factual, because readers come to check a record: publications, roles, references. Decoration is limited to glass, a soft glow, and one accent. Nothing competes with the facts.

**Key Characteristics:**

- One accent (signal cyan) on a near-black ground, with soft grey text tiers.
- Glass surfaces: translucent fills, hairline borders, backdrop blur.
- Pill shapes for controls, 16px rounding for cards.
- Pointer-following glow on cards, desktop only.
- Poppins throughout, one family.

## Colors

A restrained dark palette: ink ground, slate cards, one cyan accent, and a cool badge set for category tags. A light palette of the same roles follows the dark one.

### Primary

- **Signal Cyan** (#03b1fb): active nav item, bullets, keyword highlights, link hover, the accent bar before section headings, tab selection. It is the only action colour.

### Secondary

- **Badge hues** (blue, violet, teal, cyan, sky at the 400 step): category badges only, each on a 20% tint of its 600 step (500 for sky) with a 40% border. They sort content and never signal action. The hex values here are approximations of the Tailwind v4 OKLCH palette. A sixth variant, `teal-blur`, sits on portfolio card images: Ink at 30% with backdrop blur, teal 400 text and a teal 500 30% border.

### Neutral

- **Ink** (#0a0e14): page background.
- **Card Slate** (#151a1f): card and logo-tile fill, often at 30% or 50% opacity.
- **Paper Light** (#f1f4f8): primary text, headings, button text.
- **Text Soft** (#c4ccd8): inactive nav, the hero roles and paragraph. Body copy uses the same body token (`text-body`).
- **Text Muted** (#9aa5b4): dates, locations, secondary lines.
- **Glass lines**: the glow card border is 1.5px in the same 6% grey as its fill. Logo tiles use Paper Light at 10%, the mobile menu white at 10%, and the nav pill white at 20%.

### Light theme

Chosen with the switch in the navbar, never by the system setting: a page without a stored choice is dark. The choice sits in `localStorage` under `theme`, and an inline script in `<head>` sets `data-theme` before first paint. Components use role tokens (`page`, `surface`, `line`, `ink`, `strong`, body, muted, accent text) whose values live in `app/globals.css`, so a new colour is a token, not a palette class.

| Role            | Dark    | Light   |
| --------------- | ------- | ------- |
| Page            | #0a0e14 | #f4f6f9 |
| Surface (cards) | #151a1f | #ffffff |
| Line            | #232a33 | #dfe4ea |
| Strong text     | #f1f4f8 | #0b121b |
| Body text       | #c4ccd8 | #2c3645 |
| Muted text      | #9aa5b4 | #556072 |
| Accent text     | #03b1fb | #0067c0 |

- The solid button fill stays Signal Cyan with dark text in both themes. In light the accent text is #0067c0, which holds at least 4.6:1 on every surface it sits on (5.2:1 on the page, where cyan gives 2.2:1).
- Light cards are white with a hairline border and no shadow. The glow spotlight is softer.
- Pictures made for a dark ground (hero video and poster, Expertise pictures, project previews, some figures) stay dark in a framed block. The `teal-blur` badge on portfolio card images, the gradients over images, the video caption chips and the lightbox stay dark in both themes, as islands marked `data-theme="dark"`. The other category badges switch to a 14% tint of their 500 step with darker text.
- Logos have one file where it works on both grounds. Logos with white lettering or white parts (BIDMC, Huawei, IHU, VHIR, Quantori, Trento) have an `-on-light` file for light, and the site logo is an inline SVG (`components/ui/logo.jsx`) whose ribbon, fold colour and fold strength come from `--logo-fill`, `--logo-fold` and `--logo-fold-strength`, so each theme sets its own. It draws three marks (`vd`, `d`, `v`) in three styles: `fold` (the default, a soft black shade at the two crossings, about 270 units wide, as dark as the earlier raster logo), `flat` (one colour) and `cut` (thin slits, `vd` only). A blur of 0.3px (0.15px on 2x screens) softens the vector edge to match that raster. The link brightens on hover and does not scale. The navbar and the footer use `vd` in `fold`. In light the fold strength is 0, so the logo is flat there: a light shade on the near-black ribbon reads as a glow, not a shadow. The Politecnico di Milano logo is a single file, #12305b, on both.
- The theme changes with a 300ms cross-fade, and instantly with reduced motion.

### Named Rules

**The One Signal Rule.** Cyan is the only accent for state and emphasis. A new surface does not introduce a second action colour.
**The Role Tint Rule.** Accent fills behind text are tints (10% highlight, 15 to 20% active, 30% border, 60% on the selected tab). Solid cyan is for small marks (list bullets, the section accent bar), the glass button focus ring and the single 404 home button, which carries dark text.

## Typography

**Display Font:** Poppins (system-ui fallback)
**Body Font:** Poppins
**Label/Mono Font:** none; labels are Poppins in uppercase.

**Character:** Geometric and friendly, kept firm by heavy weights on titles and tight tracking on the page title.

### Hierarchy

- **Display** (600, 1.875rem to 3rem, tight tracking, balanced wrapping): the page name in the home hero.
- **Headline** (700, 1.875rem to 2.25rem): home section headings.
- **Title** (600, 1.25rem): project page section headings, with the accent bar.
- **Body** (400, 0.875rem to 1rem, line height 1.625): card and prose text in the body token. Most body copy uses `leading-relaxed`, so 1.625 is the recorded value. Prose blocks cap at max-w-5xl or narrower.
- **Label** (600, 0.75rem, 0.05em, uppercase): footer column heads. Experience and education card titles are bold uppercase with 0.05em tracking. Company names are 0.875rem, 500, uppercase. Glass button text is 0.875rem, 500, in normal case.

### Named Rules

**The Weight Carries Rank Rule.** Hierarchy comes from weight and colour (light vs grey), with few size steps.

## Layout

Centred containers: max-w-7xl for the home sections (max-w-5xl for the client logos) and the list pages (experience, education, publications, references, portfolio), max-w-5xl for project pages, 24px side padding. Home sections have 48px of padding above and below (below lg the hero has none above it) and no gap between them, so below lg the content of neighbours sits 96px apart. From lg each home screen, except the expertise list, is at least one screen tall (`svh`, capped at 72rem so a very tall screen is not left empty) with its content centred. The hero is shorter by the page's 96px top padding, so it fills the first screen under the navbar. The client logos sit in a bordered grid with plus marks at the inner corners: four columns from md, two on phones, in cells 112px tall (96px on phones) with logos at most 52px tall. They are white monochrome files (`public/clients/*-mono.svg`) at `brightness-[.96]`, close to the section heading (`#f1f4f8`). On hover (on devices that can hover) and on keyboard focus, the colour file (`public/clients/*.svg`) fades in over the white one in 300ms, on top of the cell tint. Some colour logos carry a per-logo brightness and saturation filter so they hold up on the dark tile. Touch devices keep the white logos. Card grids are one column on phones. Experience, education, publications and the home project row go to two columns from lg. References and portfolio go to two from md and three from lg. Education certificates go to two from lg and three from xl. Gaps are 32px on experience, education and publications, and 24px on references, portfolio, certificates and the home grids. The hero is stacked below lg and a video and text row from lg (see Hero). Experience and education cards centre their text on phones and left-align it from md. Certificate cards keep the logo beside left-aligned text at every width, with the organisation and the date on one line when they fit. Reference and team cards stay centred at every width, and home project cards switch at sm. Breakpoints are Tailwind defaults (sm 640px, md 768px, lg 1024px, xl 1280px). Body text is justified by owner decision.

## Elevation & Depth

Depth is mostly tonal and translucent: glass fills, blur, and hairline borders. Real shadows are few.

### Shadow Vocabulary

- **Card lift** (`box-shadow: 0 0.5rem 1rem -0.5rem rgba(0,0,0,0.3)`): glow cards.
- **Nav and menu** (`shadow-lg`): floating pill and mobile menu.
- **Portrait** (`shadow-2xl`): the round hero video.
- **Glass button inset stack**: layered inset white highlights (see sidecar).

### Named Rules

**The Glass Rule.** Floating chrome (nav, mobile menu, glow cards) uses blur, a translucent fill and a hairline border, not an opaque fill. The portfolio card is the one exception, because it carries a full-width image.

## Shapes

Pills for anything clickable and small (nav, buttons, badges, tabs, accent bar). Cards use 16px (14px for the glow border). Logo tiles 16px, menu items 12px. Borders are 1px hairlines at 10 to 20% white or Paper Light, except the 1.5px glow card border and the 5% rail of the Experience and Education card toggles; the portrait has a 4px cyan 20% ring. The people portraits on team and reference cards (2px ring) are transparent and sit on a cool slate radial gradient (`#e2e8f0` centre to `#94a3b8` edge, the `bg-photo` utility), clipped inside the ring so the ring stays dark.

## Components

### Buttons

- **Shape:** full pill, 48px tall at the main size.
- **Primary (glass):** transparent fill, white 10% border, blur 12px, inset highlight shadows, light text at 14px, weight 500.
- **Primary tint:** the one main action on a screen (Download CV in the hero) adds a cyan 15% fill (about 25% on hover, from the hover layer) and a cyan 40% border to the glass button. The second action stays plain glass.
- **Hover / Focus:** a light layer fades in over 300ms (white 10% on the glass button, cyan 10% on the tinted Download CV), the button does not scale, and a 3px solid cyan focus ring shows on keyboard focus. Pressing scales it to 0.975. The fade is an opacity change on its own layer, which Chrome and Safari both paint at once; changing the background of the button itself lit slowly in Safari. Scaling on hover is left out because Chrome re-rasterises the label at the start and end of the scale, which shows as a blink of the text. The button has no `will-change`.

### Chips

- **Badge:** 12px text, weight 500, pill, tinted fill plus border in one of five hues, optional 12px icon.
- **Keyword highlight:** cyan text, weight 600, with no fill. `highlightKeywords` renders it in the Experience responsibility lines and the Education course and thesis lists. The home hero paragraph does not use it: its two roles are semibold white. Experience summaries are plain body-colour text with a 2px cyan 40% left border and 12px of left padding.

### Cards / Containers

- **Expertise list:** below lg, six rows in one column, each with a 16:10 picture above its label, title, justified text and an optional cyan link. From lg, two equal columns: a picture pinned in the left one (sticky, near the middle of the screen, 16px radius, 10% white border) and the rows in the right one, 64px apart, each with a 2px rule on its left. The row on the middle line of the screen, or under the pointer or keyboard focus, is active: its rule turns cyan, it is fully opaque (the others sit at 75%, which keeps their cyan link and label at 4.5:1) and its picture fades in over 500ms. Without motion the picture changes at once. A row links only where there is a page for it: a small "View projects" link to the portfolio filter, or "View experience" on the research row. The link is never the whole row. Rows without a page have no link and no tab stop.
- **Glow card:** 16px radius, 6% grey fill, 1.5px border in the same grey, 2px blur. Padding is 20px on list and project cards (16px on certificate cards) and 24px on home cards. Experience cards differ: the core roles have 20px on phones and 24px from md, and the visiting roles 16px on phones and 20px from md, with no category badge. On desktop a radial spotlight follows the pointer across fill and border. Off below 768px.
- **Portfolio card:** an opaque card fill with a 1px white 10% border and no pointer glow or blur, because it carries a full-width image. On hover the border turns cyan 30% and a faint cyan shadow appears. It is the one card that is not glass. Pressing it scales it to 0.99.
- **Logo tile:** 64px square, 16px radius, slate 50% fill, Paper Light 10% border. From md, hover scales it to 1.03 and turns the border cyan 30%.

### Hero

- The home hero is two columns from lg, a video column and a text column of at most 36rem, centred together on the page so the margins either side match. The left column is the round video with the six profile icons centred under it (20px glyphs in 44px targets 32px apart, each with a tooltip and a cyan focus ring). The right column is the page name (Display), one of the three roles in grey, flipped to the next one on a 3D hinge about every 3.5 seconds (Depth Flip Text, built on GSAP and loaded after the page), the paragraph about the owner and two glass buttons (Download CV, Contact me). The name, roles and buttons are centred on the column, and the paragraph is justified and hyphenated. The video is 16rem across on phones and 24rem from 768px. At 1440x900 the two columns differ in height by about 20px.
- Below lg everything is one centred column in this order: name, roles, video, icons, buttons, paragraph, so that both buttons show on the first screen of a 360px phone, with at least 8px to spare. The page wrapper adds only 16px above the hero on phones, and the icons sit 24px under the video. The next role sits over the current one on one line, so the slot never wraps and never moves the layout. Each cycle holds 2 seconds and flips for about 1.5. Hovering pauses the flip. Screen readers get the three roles as one list and the changing slot is hidden from them. With reduced motion all three show, stacked, and never change.
- The blocks of the hero (name, roles, video, icons, buttons, paragraph) are 24px apart edge to edge on phones and tablets and 32px apart from lg, within about 3px, because the name, roles and paragraph have tight line heights that keep the box gaps equal to the visible ones.
- The paragraph is in the body colour and names the two roles in semibold white, with no chip and no colour, so the tone and weight set them apart and the first line starts flush with the text below it.
- The one h1 on the page is the name. Download CV is a split button, one tinted pill with two parts. The left part opens the Industry CV (3 pages) in the Drive viewer in a new tab, where it can be downloaded. The right part, a chevron 44px wide, opens a small menu with Industry CV and Academic CV (4 pages). A short soft line, 22px tall in ink at 20%, divides the two parts. The menu is a glass panel 16rem wide (or the screen width less 3rem), centred under the pill from 640px and under the button row below it, and opens above the pill when there is room above and none below. It sits over the navbar where the two meet. It closes on Escape, on a click outside, when focus leaves and when a version is chosen; Escape and a choice return focus to the chevron. Both buttons follow one rule: 48px tall at every width, and the icon (file, envelope) shows from 640px and is dropped below it, so both stay on one row on a 360px phone. The master CV is not linked from the site. Contact me opens an email. The profile icons are 44px targets. Side padding is 12px below 640px and 32px from it. The left part of the pill has 12px before the label and 10px after it below 640px, and 32px and 24px from it. The row takes 282 of 312px on a 360px phone in Chromium on macOS.

### Navigation

- Floating glass pill, 56px tall, max 896px wide, 16px from top. Hides when scrolling down, returns on scroll up or focus. A skip link sits top left, visible only while focused. Links are pills; active is cyan text on cyan 15% (20% in the mobile menu). Under lg, a menu toggle opens a panel of Ink at 60% with a blur, a white 10% border and 12px-radius items. In light the pill and the panel are near opaque and the active item is a blue tint, so its label holds 4.5:1 over any picture. The theme switch sits left of the menu button: a 52 by 28px track in a sky blue (light) or navy (dark) tint, a round glass thumb with an amber sun or a blue moon, a 44px tap area, and a focus ring around the track. Hover and press add a layer in the track hue (about the same colour change in both themes).

### Tabs

- Pill buttons; the selected one gets a cyan 20% pill with a 60% border that slides between tabs (spring, 0.4s). Pressing a tab scales it to 0.95.
- **Filter chips** (Portfolio, Publications, References) are the same pill with a 1px white 20% border and a white 5% fill at rest, brighter on hover. The border is about 1.5:1 on the page, so the label carries the contrast. Each chip is 44px tall with the 36px pill inset 4px, and has 14px of side padding.
- Below md the chips sit in one row that scrolls sideways, with a 2rem fade at each edge that still has chips beyond it, and the selected chip is scrolled to the middle. From md they wrap centred and the rows are balanced, so no chip is left alone on a row. Below 50rem the row keeps the 1.5rem page gutter; from 50rem it is a 52rem measure, and the six-chip rows keep at least 24px to spare.
- The toggles on Experience and Education cards are one compact segmented pill (`CardToggles`), centred and 34px tall, with a Paper Light 5% border and a white 5% fill at rest, and the open one takes a cyan 15% pill with a 40% border. In light the rest state is only a 1px Line hairline with no fill, and the open one takes Accent text (#0067c0) at 10% with a 40% border and the same colour for the label, so no grey sits on the white card. Each segment keeps a 44px target, which reaches 5px above and below the pill. The pill sits 12px under the summary (under the header on Education) and 16px above the card edge.
- A filter name is about 16 characters and never more than 20, so a chip stays under about 220px (Image-Guided Surgery, the longest, is 218px with its count) and the phone row shows more than two chips. The same name labels the badge on a portfolio card, so change both together.

### Footer

- The three parts sit on a grid from lg, but the link columns are placed by eye, not by geometry. Quick Links and Connect hold labels of very different length (Home against ResearchGate), so they sit where the visual weight looks centred. Do not move them to the page grid.

## Do's and Don'ts

### Do:

- **Do** use Signal Cyan (#03b1fb) as the only accent, as a tint for fills behind text.
- **Do** build floating surfaces from a translucent fill, blur and a hairline border: white at 10 to 20%, or the fill's own grey on glow cards.
- **Do** make small controls full pills and cards 16px.
- **Do** keep grey tiers: Paper Light for headings, Text Soft for body, Text Muted for metadata.
- **Do** disable pointer glow below 768px and keep touch panning and pinch zoom intact.
- **Do** wrap every hover, focus or press effect that moves, scales or turns in `motion-safe:`, so a visitor who asks for less motion keeps the colour change and loses the movement. `npm run check` fails on one that is not wrapped.
- **Do** give every link and button a 44px tap target at 360px, except links inside running text, the link lists in an Experience card's Links tab, the company or institution name in an Experience or Education card header (its area reaches 4px above and below the text, so it stays off the title and the dates), and the skip link. Where neighbours sit closer than 44px (icon rows, footer lists) the areas share the space. The visible size stays small: the extra area is padding offset by a negative margin, or a pseudo-element where a parent's spacing would clash.
- **Do** size the home sections from the screen, not from fixed pixels: from lg, `lg:min-h-[min(100svh,72rem)]` with content centred (`lg:min-h-[min(calc(100svh-6rem),66rem)]` on the hero, to allow for the page's top padding), and 48px of padding on every section. The expertise list is the exception: it is taller than a screen and has no minimum height.
- **Do** reference colour roles, not literal values, in new components.

### Don't:

- **Don't** add a second accent hue outside the badge set.
- **Don't** fill areas behind text with solid cyan, beyond the 404 home button, or use opaque light panels on the dark ground.
- **Don't** introduce a new typeface; Poppins only.
- **Don't** rely on hover alone for meaning; phones are a main reader.
