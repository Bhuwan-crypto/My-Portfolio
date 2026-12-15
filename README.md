# Bhuwan Prashad Bhatt

Static portfolio for https://bhuwanprashadbhatt.com.np/ with a small Node.js generator. The checked-in HTML, styles, JavaScript, assets and downloads run on GitHub Pages without a server-side runtime.

## Update the portfolio

1. Install Node.js 22 or newer. From the repository root run `npm ci` once.
2. Edit **content.cjs**. Change semester at the top, edit the introduction, contact details, skills or experience. Use plain text and trusted local paths. The content file is executable JavaScript and the HTML template trusts the author.
3. Run `npm run build`. This regenerates index.html, the sitemap, robots.txt and both Bhuwan_Bhatt_Portfolio documents. Keep the generated files in the same commit. Review page breaks if adding substantial text.
4. Run `python -m http.server 8000 --bind 127.0.0.1` in this folder and open http://127.0.0.1:8000/ to check the result. Downloads and clipboard behavior are best tested over localhost or HTTPS.
5. Review changes on a branch. Keep the original CNAME, .nojekyll and root publishing directory. No new Pages workflow is required. Leave the domain and DNS settings unchanged.

## Change your profile picture

Replace **assets/profile.jpg** with a JPEG of the same name. A square photo at least 512 pixels wide with your face centered works best. The site crops the picture to a circle. No rebuild is needed. Commit the file to the publishing branch for the change to appear online. Edit displayName and headline in content.cjs to change the greeting and title.

## Content examples

- Each project row has repository slug, display name, category, language and description. Categories are Personal, Academic and Experiments. Use an empty string for unknown categories. The featured object also appears under Personal. Only add verified project details. The project stack is separate from personal skills.
- The site shows YumeHub and the first two project rows. The two-page CV uses only the three entries in cv.projects. Edit cv in content.cjs to update the profile, skills, activities and project highlights. Keep the three entries concise to fit the second page. Map the repository slug to artwork in projectImages and add dated milestones in timeline with the matching Git commit IDs. Edit hobbies to update the three illustrated cards. The third value is the image filename without .webp. The hobby illustrations were generated for this portfolio. The résumé link downloads the PDF. The editable document remains available in the repository.
- An experience entry can include an optional third field such as `'assets/events/photo.webp'`. Use descriptive titles.
- Put PDF, JPG, JPEG, PNG or WebP files under assets/certificates or assets/events. Add an entry to the certificates array using the shape below. Replace the placeholders with the actual title, category and relative path. Categories are generated automatically, including Participation, Appreciation, Volunteer, Hackathon, Academic, Conference and Event photographs. Only publish files intended for public viewing. Mobile PDF support varies, so a separate open link is included.

```js
{ title: 'Document title', category: 'Participation', file: 'assets/certificates/filename.pdf' }
```

## Design and sources

- build.cjs contains the HTML and metadata template. documents.cjs uses PDFKit and docx. style.css, orbit.css, script.js and orbit.js control the themes, navigation, previews and interaction. The dark theme is the initial design. The two-line menu sets the theme. Background motion follows the device’s reduced-motion preference.
- orbit.js draws the planet and starfield on a high-resolution canvas using scroll progress. Stars drift and the rings tilt gently while the page is idle. The three animated titles come from headline, separated by middle dots. The Linux icon is a resized version of the full-color Tux artwork from https://github.com/devicons/devicon/tree/master/icons/linux. The original avatar artwork is in assets/pilot.svg. The player synthesizes an original track on demand. Recruiter Mode hides the player, card stack and background animation. assets/social.jpg is a static sharing preview. Replace that preview if rebranding. The project icons are from https://simpleicons.org/. Inconsolata is locally hosted with its license in assets/font-license.txt.
- YumeHub artwork and release details come from https://github.com/Bhuwan-crypto/YumeHub and its README and pubspec.yaml. The current banner is promotional artwork. Add screenshots when available. Check the README before changing web availability or cloud sync status.
- Project summaries are based on the public README files and source at https://github.com/Bhuwan-crypto. Education and volunteering are owner supplied.
