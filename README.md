# TROUT Outreach

A custom, responsive website for **The Redeeming Opportunities Under The Trinity (TROUT)**, a Christian outreach ministry hosted by Restoration City Church in Springfield, Massachusetts. TROUT's flyer describes providing meals and serving 70+ people in need weekly, with outreach on Tuesdays at 6 PM at Veterans Park in Holyoke.

The design is original and uses TROUT's supplied fish logo with a red, black and white color palette, responsive content, and a clear pathway to volunteering and support. The logo is displayed in the header and footer with responsive sizing. This project does not use a third-party website template, CSS framework or site builder.

**Proposed deployment:** https://blmass240.github.io/trout-outreach/ (not active until published)

## Features

- Responsive, single-page navigation with sections for mission, outreach, ways to help, scripture, and contact information.
- Mobile navigation with keyboard support and semantic HTML.
- Weekly outreach countdown that calculates Tuesday at 6 PM in America/New_York, including daylight saving time. The displayed time is a recurring schedule, not a live event confirmation.
- Direct phone, text and email links and a Google Maps search for Veterans Park.
- Food donation notice, ministry support inquiries and original flyer PDF download.
- No online donation processing, signup database, analytics or server-side data collection.

## Project structure

```text
trout-outreach/
├── index.html                         # Accessible site structure and ministry content
├── css/
│   └── styles.css                     # Original visual design and mobile layouts
├── js/
│   └── script.js                      # Navigation + Eastern-time countdown
├── assets/
│   ├── images/
│   │   ├── hero.png                   # Illustrative scene, not event photography
│   │   ├── logo.JPG                   # Original supplied TROUT logo
│   │   ├── logo-brand.png             # Cropped logo for responsive header/footer display
│   │   └── flyer.jpg                  # Preview of the supplied flyer
│   └── documents/
│       └── trout-outreach-flyer.pdf     # Original supplied flyer
├── tests/
│   └── smoke_test.py                  # Optional browser smoke test
├── .gitignore
├── .nojekyll                         # Serve static files through GitHub Pages
├── README.md
└── PUBLISHING.md
```

## Technical breakdown

| Technology | Role |
| --- | --- |
| HTML5 | Semantic landmarks, headings, descriptive links, accessible content, metadata |
| CSS3 | TROUT red/black/white brand colors, responsive logo sizing, breakpoints, Grid and Flexbox, focus indicators, reduced-motion support |
| JavaScript | Mobile menu state, Escape-key support, next scheduled outreach calculation |
| Intl.DateTimeFormat | Eastern-time conversion, including seasonal clock changes |
| Git / GitHub Pages | Version control and static hosting |

The website uses relative file paths so images, styles, scripts and the PDF work from a GitHub project subdirectory. The base HTML remains usable if JavaScript is disabled; the menu is visible and the repeating schedule remains readable. The site does not depend on a CDN or a package manager.

## Run locally

Extract the ZIP to a directory called `trout-outreach`. In VS Code open the project folder itself (the folder containing `index.html`), then open the integrated PowerShell terminal. With Python installed:

```powershell
py -m http.server 8000
```

Open http://localhost:8000/ in your browser. Press Ctrl+C to stop the server. You can also use the VS Code Live Server extension or open `index.html` directly.

## Testing

The optional smoke test uses Python Playwright and Chromium. Install Python dependencies and a browser if necessary:

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/smoke_test.py
```

The script starts its own temporary local HTTP server, checks desktop and mobile layouts, navigation, local link targets, the flyer and countdown. It does not publish or send messages.

## Content source and publication review

Ministry facts and scripture were drawn from the user-supplied TROUT Outreach PDF flyer. The header mark is an original interpretation of Christian fish imagery, not an official logo file. The hero image is AI-generated and labeled illustrative; it does not depict actual TROUT members or events. Prefer approved ministry photographs and an official logo when available. The original flyer is also included.

Before public release, obtain approval from TROUT / Restoration City Church to publish the name, flyer, mark, contact details and imagery. Confirm the weekly schedule, numbers served and approved food requirements. No exact Facebook page URL or approved giving URL was provided, so the site names the Facebook page and directs giving inquiries to the flyer email. It makes no claim of tax-exempt status or donation deductibility.

## Updating the site

- Update information, links, and labels in `index.html`.
- Edit brand colors in CSS custom properties near the top of `css/styles.css`.
- If the outreach day/time changes, update the visible schedule in HTML and the Tuesday/18:00 values in `js/script.js`, then re-test.
- Replace the illustrative image with an approved photograph and update its alt text, caption, width and height.
- Replace the PDF and its preview together when the ministry supplies an updated flyer.

See [PUBLISHING.md](PUBLISHING.md) for Windows PowerShell / VS Code and GitHub Pages instructions.

## Portfolio note

This project demonstrates a static website architecture that prioritizes accessibility, maintainability and community-centered design. Review the source, understand the implementation, and document your own edits and testing honestly when presenting it to employers. No open-source license is asserted for the ministry brand, supplied flyer or image assets; obtain permission before redistribution.
