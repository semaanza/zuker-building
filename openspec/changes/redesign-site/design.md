# Design

## Context

- The logo's copper and navy are the only established brand colors.
- Most photos are portrait. The kitchen photos are small (480 to 567 pixels wide). `IMG_2206.jpg`, a finished bathroom, is one of the largest at 2142 by 2856.
- The two photos used for "Most Recent Project" are each a combined before-and-after of a different bathroom, but the page labels one "before" and the other "after".
- In production, Tina returns photo addresses on `assets.tina.io`. In dev they are local paths.
- The email template depends on the form's current field names.

## Goals / Non-Goals

**Goals:**

- A site that looks specific to this company and is easy for its owner to edit.
- Text contrast of at least 4.5:1.

**Non-Goals:**

- A general-purpose component library or page builder.
- Changing the email service or its template.

## Decisions

### Visual direction

- **Color:** deep navy `#0f1f33` and white as the main surfaces, warm off-white `#f7f5f0` between them. Copper `#a34f00` for buttons and links on light backgrounds (5.7:1 with white) and `#e08a45` for accents on navy (6.2:1).
- **Type:** a slab serif for headings (Roboto Slab), echoing the logo's lettering, with Source Sans 3 for text. Both are self-hosted, which avoids calls to a font service.
- **Shape:** square-cornered photos and thin copper rules. No cards inside cards, and no logo used as filler artwork.

Colors and fonts are defined once in the `@theme` block of `global.css`.

### Split opening section

On wide screens, text sits on navy beside a tall photo. On phones, the text and button come first with the photo below. A full-width photo would suit landscape pictures, but the best photos are portrait. The headline draft is "Kitchens, bathrooms and basements, built to last." with "Proudly serving Oakland County", which the site already states. The owner can edit both.

### CMS fields

Add a `hero` block (heading, text, photo), a `beforeAfter` checkbox on gallery photos, a description for services and a heading for the process. Keep all existing names so saved content stays valid. Render sections in a fixed order in code, instead of following the CMS block order, so an accidental reorder cannot break the page. The process steps stop showing their image, but the field remains.

### Before-and-after photos

Each existing photo combines both states in one image. A `BeforeAfter.astro` component shows the left half over the right half and moves the dividing line with a native range input, which gives keyboard and touch support. The two halves were taken from slightly different angles, so they will not align exactly. The home page and gallery share the component. Update the CMS labels to say that these photos are combined images.

### Gallery mosaic

Split the photos into bands with fixed templates (five tiles with one large, three tiles with one wide), and give the leftover photos a template that fills the row. This keeps the editor's order and never leaves gaps, unlike CSS masonry or dense grid placement. Large tiles go to positions 1 and 9, where the content places the two sliders.

### Image component

One `Photo.astro` component builds `srcset` addresses for Netlify's image service (`/.netlify/images`) in production and uses the original file in dev, where that service is not available. Allow only this project's folder on `assets.tina.io` as a remote source. Astro's own image component was considered, but it needs the Netlify adapter, which is left out in dev. Cropped thumbnails use a fixed aspect ratio, which reserves space.

### Photo viewer and menu

Use the browser's `<dialog>` element for both. It provides Escape, focus trapping and focus return without a library.

### Form script

Move the EmailJS code into the form component so it loads only where the form exists. That also removes the current script error on other pages. Keep the service, template and field names. If the EmailJS library fails to load, show the normal failure message.

### Content edits

Rewrite photo descriptions to describe the work. Lightly edit the recent project text, which currently addresses the client ("your bathroom renovation"). Leave testimonials exactly as they are. Add no claims about years in business, licensing or awards.

## Risks / Trade-offs

- [Image resizing cannot be fully tested locally] → Test the generated addresses locally and the real images on the Netlify preview.
- [Kitchen photos are low resolution] → Use them only at small sizes; ask the owner for the originals.
- [Tina Cloud must index the new fields before a production build passes] → Push, wait for indexing, then build, as in the upgrade.
- [The form's real delivery is still untested] → Test with a simulated email service; the real test remains a deferred task in `upgrade-dependencies`.
- [Client surnames remain in git history and in old photo descriptions] → The published pages are fixed; rewriting history is not part of this change.

## Migration Plan

Work continues on `site-upgrade`. The live site changes only when the branch is merged. To roll back, republish the previous Netlify deploy and revert the merge.

## Open Questions

- The Instagram address. That link stays hidden until it is entered.
