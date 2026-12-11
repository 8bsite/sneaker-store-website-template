# AGENTS.md: sneaker store website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for an independent streetwear and sneaker shop with a product drop, repairs and stores. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/TopNav.tsx`: the `#top-nav` header (it sets `data-hidden`, which `styles/sections/top-nav.css` reads)
  - `components/ui/ContactForm.tsx`: `.contact__form` `.contact__status`
  - scene `drop`: `.drop__photo`
  - scene `lookbook`: `.look__pin` `.look__track`
  - scene `repair`: `.rep__cards`
  - scene `club`: `.club__lane`
  - scene `contact`: `.contact__mark` `.cm__word`
- `style={{ '--len': '9' }}` on the "Say hello" wordmark = characters in that display line, spaces included. The scene splits the two words into letters, so keep two words in their own spans.
- The lookbook rail is CSS under `[data-8b-live]`: the scene script wraps the stage in a taller room and measures how much wider the row is than the screen, so you can add or remove looks and the hold follows. The static layout is a CSS grid of cards.
- The repair cards are a three-column CSS grid; a fourth card would need a new grid rule, and the repair scene spreads them from the middle card on desktop.
- Headings are split into lines by the `.ln` spans inside them; keep one span per visual line so the slab effect can slide each line.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f4f7ec (page background and the top bar), `--color-2` #121411 (text, button hover fill, the run club panel and the footer background), `--color-3` #c6ef4e (the accent: button fill, badges, run club paces, open FAQ plus), `--color-4` #e5eadb (icon circles, image frame backing, the closed FAQ plus), `--color-5` #cfd6c3 (dashed rules and form field borders), `--color-6` #ffffff (repair cards, form fields, text on the dark panels), `--color-8` #a9ae9f (run club paragraph and group labels, footer address and small print), `--color-9` #1f231d (dashed rules inside the run club panel and the footer), `--color-10` #5d6254 (spec labels, wear-test column heads, hours labels, contact labels). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- "Get a reminder" button in the drop section (`components/sections/Drop.tsx`): now `#contact`; owner's target: the release reminder or newsletter sign-up, or the shop page for the product.
- The bag icon in the top bar (`components/sections/Nav.tsx`): now `#drop`; owner's target: the cart or checkout page (or remove the icon if nothing is sold online).
- The saved-looks and members icons in the top bar: now `#lookbook` and `#club`; owner's target: a wishlist page and a members or login page, or remove them.
- "Book a repair" button in `Repair.tsx`: now `#contact`; owner's target: the repair booking page.
- "Join a run" button in `Club.tsx`: now `#contact`; owner's target: the run club sign-up or group chat link.
- "Directions" links in the two store cards (`Stores.tsx`): now a Google Maps search for the city only (Rotterdam); owner's target: a map link to each store.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `message`) sends nothing: on a valid submit it only clears the fields and shows the thank-you line. Read `submit()` before you connect a service: post `new FormData(form)` to the owner's endpoint (Formspree or similar) there first, or delete the form.
- The name STRADE (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (13, Unsplash: drop 1, lookbook 5, wear-test 1, repair 3, stores 2, club 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- The drop: name "Concrete Low", 300 pairs, no restock, €145, EU sizes 38 to 47, recycled suede with ripstop panels, a stitched gum sole resoled free, a workshop in Porto, release Saturday 18 October at 10:00 in both stores and online (drop, FAQ, lookbook, wear-test).
- Look prices: Twill zip jacket €149, Wide black chinos €95, Wool car coat €239, Red heavy tee €39, Pleated trousers €110, Boxy blazer €169, Straight jeans €99, Leather loafers €135, Cropped heavy tee €35, Baggy light jeans €105, Round sunglasses €65, Ribbed knit set €129, Wide white trousers €115, Chunky boots €189 (lookbook).
- Wear-test log: label names (Grauwerk, Odd Mile, Kanto, Halde, Sola Lab), days worn (28 to 40), the notes and the verdicts, including "212 km on foot, one resole" (wear-test).
- Wear-test process: samples worn by staff for a month, in the rain and on the bike; what fails goes back to the maker with notes (wear-test).
- Repair promise: free mending for as long as you wear anything bought there, most repairs ready within a week, cuts and burns quoted first, trade-in for store credit (repair, FAQ).
- Stores: two shops in Rotterdam named Kade and Binnenweg, their addresses (placeholders in this package), the weekly opening hours of each, the Thursday late opening, Binnenweg closed on Sunday (stores).
- Run club: every Saturday at 07:30 from the Kade store, three pace groups with paces and routes, a bag drop and coffee, free, no sign-up, any shoes (club).
- Shipping and returns: orders before 15:00 leave the same day, one to two working days in the Netherlands and three to five in the EU, 30-day returns unworn with tags, free in store, a prepaid label by post (FAQ).
- Release stock split: half the pairs held for the stores, half online at 10:00, a reminder email ten minutes before (FAQ).
- Sizing: the maker's measurements listed next to the shop's, measuring a piece you own in store (FAQ).
- Contact: reply within a day, the email and phone, which are placeholders (contact, footer).
- Legal line: "© 2026 STRADE, Rotterdam. Prices include VAT." (footer).

## Known limits
- Without JavaScript the lookbook is a plain grid and the drop photo stays whole, which is fine; the contact form posts to `#contact` and sends nothing. Connect a form service before publishing.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout: the drop photo whole, the looks as a grid, the repair cards in their row, the run club lines and the wordmark in place, with the browser's own scrolling. The top bar still hides on scroll down.
- The top bar has no phone menu: below 640 px it keeps the three links and only the members icon (saved looks and bag are hidden), and at 375 px the links are 13 px.
- The bag, saved looks and members icons only scroll to a section; there is no cart, wishlist or login.
- The lookbook rail holds the section while it runs; on very short landscape screens the cards get small because their width follows the screen height.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and STRADE left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #f4f7ec, `primary` or `on-surface` #121411, `tertiary` #c6ef4e, `icon-ground` #e5eadb, `rule` #cfd6c3, `surface` #ffffff, `caption-dark` #a9ae9f, `rule-dark` #1f231d, `secondary` #5d6254. Fonts: `font-schibsted-grotesk`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Club.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`);
  - text links: `.m-link`, `.m-link-2`, `.m-link-3` (inside: `.m-link__label`, `.m-link__arrow`);
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
