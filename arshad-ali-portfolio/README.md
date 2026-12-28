# Md. Arshad Ali: academic portfolio
Static site: HTML, CSS and vanilla JavaScript. No build step. The biography, mission, vision, philosophy, interests and the short "Professional values" descriptions are **drafts for the teacher to approve**.

## Open locally
Unzip and double-click `index.html`. Web fonts need an internet connection (system fonts are used otherwise). Icons are built into the pages.

## Edit details
Change values in `assets/js/config.js`; visible text and contact links update on every page.
Page titles, meta descriptions, the JSON-LD block, image alt text, longer descriptions and no-JavaScript fallback text are written in the HTML. For a permanent change (such as a new name, post or phone number) also use "find and replace in all files".

- **Photo:** save as `assets/images/Arshad.jpg` (portrait, about 800×1000).
- **Email / YouTube:** fill `email` and `youtube`. Until then they show as unavailable.
- **CV:** add `assets/documents/cv.pdf`, then set `cv` to that path. The button appears on the About page.
- **Certificates:** add images to `assets/images/certificates/`, then set `image` and/or `link` under `certificates`.

## Colours and fonts
Edit the variables at the top of `assets/css/style.css` (`[data-theme=dark]` holds dark colours). For another font, also change the Google Fonts link in each HTML file.

## New achievement
In `achievements.html`, copy one `<article class="card">…</article>` block and edit it. For its certificate, give it a new `data-cert="key"` and add `key: { image: "", link: "" }` in config.js.

## New page (Gallery, Research)
Copy an inner page, rename it, change its title, description, heading and content, then add its link to both menus in every HTML file.

## Contact form
Without setup it prepares a WhatsApp draft (or an email draft once `email` is set) that the visitor must send.
- **Formspree:** create a form and paste its address into `formspree`.
- **Netlify Forms:** enable form detection in Netlify, set `netlifyForms: true`, leave `formspree` empty, redeploy and send a test.

## GitHub Pages
Create a repository, upload the folder's contents (with `index.html` at the root), then Settings → Pages → Deploy from a branch → `main` / root.

## Netlify
In the Netlify dashboard add a new site by manual deploy and drag in the folder, or connect the repository (no build command; publish directory is the root).

## After deployment
Change `og:image` and `twitter:image` in each page to the full address, e.g. `https://your-site.example/assets/images/social-preview.png`.

## Print
Use the browser's Print command on any page for a clean copy or PDF.
