# Tasks

## 1. Foundation

- [x] 1.1 Add the two font packages using versions at least 7 days old, and define colors, fonts and base styles in `global.css`; verify the fonts load from the site itself and the lockfile age check passes
- [x] 1.2 Create `Photo.astro` and allow the Tina asset folder in `astro.config.mjs`; verify dev shows original files and a production build outputs resized addresses for both local and Tina photos

## 2. Content and CMS

- [x] 2.1 Add the `hero` block and photo `beforeAfter` checkbox, the services description and the process heading, and clarify the before-and-after labels; verify the fields appear in the local editor and a saved headline shows on the page
- [x] 2.2 Add opening content, order the gallery, add the Facebook address, rewrite photo descriptions and edit the recent project text; verify no client surname or "test" text appears in the rendered pages

## 3. Header, footer and not-found page

- [x] 3.1 Rebuild the header with an always-visible estimate link and a `<dialog>` menu; verify opening, link selection, Escape and focus return on a phone-sized screen
- [x] 3.2 Rebuild the footer and hide social links without a profile; verify "instagram.com" shows no link and a full profile address does
- [x] 3.3 Rewrite the 404 page; verify the status is 404 and the home link works

## 4. Home page

- [x] 4.1 Build the opening section; verify the headline and button are visible at 390 by 844
- [x] 4.2 Rebuild services, before-and-after, process, testimonials and about, in the specified order; verify the order, and that removing a section's content hides it without errors
- [x] 4.3 Rebuild the estimate form and move the email script into it; verify with a simulated email service that missing fields, phone formats, success, failure, an unavailable service and repeated clicks behave as specified, without sending real email
- [x] 4.4 Add an optional star rating to reviews; verify stars match a saved rating and stay hidden without one

## 5. Gallery

- [x] 5.1 Build the mosaic with captions and motion; verify that 1 to 20 photos each appear once with no gaps, and that reduced motion turns movement off
- [x] 5.2 Build the before-and-after slider; verify mouse, touch and keyboard control
- [x] 5.3 Add the full-screen viewer; verify next and previous by button, swipe and arrow key, plus Escape and focus return

## 6. Integration checks

- [x] 6.1 Review screenshots of every page at phone, tablet and desktop widths and fix visual problems; verify there is no sideways scrolling and no script errors
- [x] 6.2 Run an automated accessibility check on every page, with the menu and photo viewer open and closed; verify no serious issues
- [x] 6.3 Run `astro check` and a production build; verify both pass and the packaged site serves every page
- [ ] 6.4 With the owner's approval, push the branch; verify on the Netlify preview that photos are resized and gallery thumbnails stay within the specified widths on a phone

## Workflow follow-up

- Owner reviews the preview and supplies the Instagram address and original kitchen photos, if available.
- Merge to `master` only after the owner approves.
- Archive `upgrade-dependencies`, then this change.
- Enter the star ratings James and Andrea actually gave. Stars stay hidden until then.
