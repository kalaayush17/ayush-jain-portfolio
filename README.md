# Ayush Jain — Portfolio

A responsive React + Vite + TypeScript portfolio. The visual direction takes inspiration from the reference site's editorial spacing, developer-focused details, and expressive typography while using an original charcoal-and-purple visual system and Ayush's own content.

## Requirements

- Node.js 20.19+ or 22.12+
- npm (included with Node.js)

## Run locally

```sh
npm.cmd install
npm.cmd run dev
```

On Windows PowerShell, use `npm.cmd run build` for a production build and `npm.cmd run preview` to preview it. The `.cmd` form works even when PowerShell script execution is restricted.

## Navigate the portfolio

The homepage is a fixed desktop-style view centered on the AJ monogram, with icon-only stickers that reveal their names on hover or keyboard focus. They open Home, About, Get to know me, Experience, Toolkit, Certificates, Projects, or Contact in separate in-site windows. The About window links to a separate Currently into window; it is not a homepage sticker. The Home window contains the profile intro and icon-only shortcuts to the other sections; there is no global bottom taskbar. On mobile, the stickers orbit the monogram instead of stacking in a bottom bar. Clicking AJ reveals a short note. Drag a window by its title bar, resize it on desktop, or minimize and close it with the title-bar controls. Longer sections scroll inside their own window rather than the page.

The background has a slow purple aurora, a dim mouse-following spotlight on desktop, and a ripple from the opening sticker when launching a window. These effects are disabled or reduced when the system requests reduced motion.

## Update portfolio content

- Edit `src/data/profile.ts` to update the bio, personal interests, current interests, skills, email, GitHub, LinkedIn, Instagram, or résumé URL.
- Add or remove project objects in `src/data/projects.ts`. Each project supports a title, description, category, technology list, optional screenshot (`imageUrl`), build story (`whatIBuilt`), live/source URLs, and one of the purple/blue/pink preview accents.
- Add or remove certificate objects in `src/data/certificates.ts`. Include the credential title, issuer, and issue date; optional credential ID, verification URL, and certificate image URL are supported. Put certificate images in `public/certificates/` and use a path such as `/certificates/react-certificate.png`.
- The projects section renders its designed empty state until at least one project has been added.
- The certificates section renders a matching empty state until certificate details are added.

The contact form opens a prefilled email in the visitor's mail app after `profile.email` is set; no form backend is configured. The dark/light toggle preference is saved in the browser.
