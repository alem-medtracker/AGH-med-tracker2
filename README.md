# Glory Group Home Inc. — Website

Website for **Glory Group Home Inc.**, an Adult 24-Hour Residential Services home in Northeast Portland, Oregon.

The site is plain HTML, CSS and a little JavaScript. There is no build step and nothing to install, so it can be hosted on any static host, such as GitHub Pages, Netlify, Cloudflare Pages or a standard web host.

| Page | File |
| --- | --- |
| Website (all sections) | `index.html` |
| Printable Case Manager Information Sheet | `case-manager-sheet.html` |
| Ready-to-attach PDF of the sheet | `downloads/glory-group-home-case-manager-sheet.pdf` |

---

## 1. Updating openings and contact details (one file)

Open **`assets/js/site-config.js`** and change the values at the top:

```js
vacancies: 3,
acceptingReferrals: true,
```

| Setting | The website shows |
| --- | --- |
| `vacancies: 3` | **3 Openings** |
| `vacancies: 2` | **2 Openings** |
| `vacancies: 1` | **1 Opening** |
| `vacancies: 0` | **No Current Openings** |
| `acceptingReferrals: false` | **Not Currently Accepting Referrals** |

This value updates every vacancy mention on the website and on the Case Manager Information Sheet. That includes the top banner, the hero badge, Quick Facts, Current Openings, the case manager section, Contact and the mobile bar.

The business name, phone, email and address live in the same file.

> After changing openings, also refresh the **PDF** copy of the sheet. The PDF is a saved snapshot, so it doesn't update by itself. To refresh it, open `case-manager-sheet.html` in a browser, choose **Print / Save as PDF**, and save it over `downloads/glory-group-home-case-manager-sheet.pdf`. You can also run `node scripts/build-assets.mjs`, as described in section 6.

## 2. Adding the real photo of the home

The site is built to use the **actual photograph of the house** in the hero, Our Home, the gallery and the information sheet. Until the photo is added, those spots show a neutral branded background, never a substitute house.

1. Save the original photo anywhere, for example `~/Desktop/glory-home.jpg`.
2. Run:

   ```bash
   ./scripts/optimize-home-photo.sh ~/Desktop/glory-home.jpg
   ```

   This uses ImageMagick to create compressed, responsive versions (`assets/img/home/exterior-640/1024/1600.jpg` and `.webp`). It also removes location metadata from the files.
3. Commit and publish. No other edits are needed.

**Section pictures:** the Support, Transportation, Neighborhood and Activities sections show illustrations (cooking together, heading out, a neighborhood walk, art and games). To swap in a real photo, put it in `assets/img/gallery/`, then under `sectionPhotos` in `site-config.js` change `src` to its file name, update `alt`, and set `caption` to `""`.

**More room photos:** put them in `assets/img/gallery/`, for example `living-room.jpg`. Then set the matching `src` in the `gallery` list in `site-config.js`. Rooms without a photo show a tidy "Photo coming soon" tile. To hide those tiles, set `showEmptyGallerySlots: false`.

## 3. Referral inquiry form

- **Out of the box:** submitting the form opens the visitor's email app with a pre-filled message to the business email. This works on any host with no setup.
- **To receive submissions directly:** create a form with a form service such as Formspree. Paste its endpoint URL into `formEndpoint` in `site-config.js`.

The form asks only for general, non-confidential information. It carries the required privacy notice and acknowledgement checkbox, and it never asks for SSN, Medicaid numbers, diagnoses, medications, ISPs or records. It is **not** described as HIPAA compliant.

## 4. Publishing and the website address

The site address appears in a few files that search engines and social sites read without running JavaScript:

- `index.html`: the canonical link, the `og:url` / `og:image` / `twitter:image` tags and the JSON-LD block
- `robots.txt` and `sitemap.xml`
- `websiteUrl` in `site-config.js`, which sets where the QR code on the information sheet points

They are currently set to `https://alem-medtracker.github.io/AGH-med-tracker2/`, the GitHub Pages address for this repository. If you publish on your own domain, find and replace that address in those files, then regenerate the PDF.

**GitHub Pages:** go to repository **Settings → Pages**, choose **Deploy from a branch**, and select the branch and `/ (root)`.

## 5. Content guidelines this site follows

- Leadership is described only as "an owner with more than 10 years of experience supporting individuals with disabilities and a strong educational background." The site names no degrees, schools, certifications or licenses beyond "Licensed Adult 24-Hour Residential Provider."
- It has no testimonials, resident names or stories, staffing ratios, awards, partnerships, government logos or endorsements, crime or safety statistics, or travel times.
- It claims no nursing, medical or clinical services.
- Supporting visuals are original illustrations of Oregon community life (including adults with and without disabilities enjoying the outdoors together) and are labeled as illustrations, not photos of residents or staff.
- Every inquiry is described as considered individually. Placement is never implied to be automatic.

## 6. Regenerating the social image and the sheet PDF (optional)

```bash
npx http-server -p 8765 -s .     # in one terminal
node scripts/build-assets.mjs    # in another (needs: npm i -D playwright)
```

This rebuilds `assets/img/og-image.png` from `scripts/og-card.html`, plus `assets/img/apple-touch-icon.png` and the sheet PDF.

## Project structure

```
index.html                    Website
case-manager-sheet.html       Printable one-page sheet
assets/js/site-config.js      ← openings, contact info, gallery photos, form endpoint
assets/js/main.js             Applies config, navigation, gallery, form
assets/css/styles.css         Website styles
assets/css/sheet.css          Information sheet styles (US Letter)
assets/img/home/              Real photos of the house (see section 2)
assets/img/gallery/           Additional room photos
assets/img/illustrations/     Original Portland-area illustrations
assets/fonts/                 Self-hosted DM Serif Display + Inter (SIL Open Font License)
assets/js/vendor/qrcode.js    QR code generator (MIT, Kazuhiko Arase)
assets/img/icons.svg          Icons from Lucide (ISC License)
downloads/                    PDF of the information sheet
scripts/                      Photo optimizer and asset builder
```
