# Proposal

## Why

The site shows visitors a large logo and a form before any finished work, and its photos load at full size, up to 8 MB each. The redesign leads with the work itself and guides homeowners to request an estimate.

## What Changes

- New look for the existing pages: navy and copper taken from the logo, larger photos, new typefaces, consistent spacing.
- Home page reordered: opening section with a project photo and a "Request an estimate" button, then services, before-and-after projects, process, testimonials, about, and the estimate form.
- Gallery rebuilt as a mosaic with captions, gentle motion, before-and-after sliders and a full-screen viewer.
- Estimate form accepts phone numbers written in common formats, and keeps error messages on screen until the visitor tries again.
- "Request an estimate" is always reachable from the header, on phones as well.
- Photos are resized for the visitor's screen.
- Placeholder content removed from public view: clients' surnames and "test" labels in photo descriptions, and the Instagram link, which leads to Instagram's home page. The Facebook link now goes to the company's profile.
- The 404 page says the page was not found, instead of "under construction".
- Customer reviews can show a star rating, once the customer's actual rating is entered.
- New editable CMS fields for the opening section, the services text, the process heading, and marking a photo as before-and-after. Existing fields keep their names.

Out of scope: new pages, a phone number, a new logo, blog posts, analytics.

## Capabilities

### New Capabilities

- `home-page`: what the home page presents and in what order.
- `project-gallery`: how finished work is arranged, described and viewed.
- `estimate-request`: how visitors ask for an estimate and what feedback they get.
- `site-navigation`: header, mobile menu, footer and not-found page.
- `photo-delivery`: how photos are sized and loaded.

### Modified Capabilities

None. No specs exist yet.

## Impact

- **Code:** all files in `src/components`, `src/layouts` and `src/pages`; `src/styles/global.css`; `public/scripts/email.js`, which moves into the form component.
- **CMS:** additions to `src/schemas` and `tina/tina-lock.json`; edits to `content/pages` and `content/global/footer.json`.
- **Dependencies:** two self-hosted font packages.
- **Hosting:** uses Netlify's image service for resizing.
- **Order:** builds on `upgrade-dependencies`, on the same branch.
