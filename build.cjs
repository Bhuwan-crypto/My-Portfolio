const fs = require("fs"),
  c = require("./content.cjs"),
  f = c.featured;
const domain = "https://" + fs.readFileSync("CNAME", "utf8").trim() + "/",
  gh = "https://github.com/" + c.github;
const links = [
    ["GitHub", gh],
    ["LinkedIn", c.linkedin],
  ],
  contact = [[c.email, "mailto:" + c.email]];
const file = "Bhuwan_Bhatt_Portfolio";
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const each = (a, fn) => a.map(fn).join("");
const nav = [
  "Home",
  "Projects",
  "Build Timeline",
  "About",
  "Hobbies",
  ...(c.certificates.length ? ["Certificates"] : []),
  "Contact",
];
const resume = () =>
  `<a class="resume" download="Bhuwan_Bhatt_Resume.pdf" href="${file}.pdf"><span aria-hidden="true">$</span> Download my resume ${icon("down")}</a>`;
const featured = [
  [
    f.name,
    f.name,
    "Personal",
    f.language,
    "Track anime, manga, movies and games in one library.",
  ],
  ...c.projects.slice(0, 2),
];
const paths = {
  GitHub:
    "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 015 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0012 2Z",
  LinkedIn:
    "M3 3h18v18H3Z M6 10v8h2.5v-8Z M6 7a1.25 1.25 0 1 0 2.5 0A1.25 1.25 0 1 0 6 7M10.5 10v8H13v-4.5C13 11 16 11 16 13.5V18h2.5v-5c0-3.7-3.8-4.1-5.5-2V10Z",
  pin: "M19 10Q19 15 12 22Q5 15 5 10a7 7 0 1114 0M14.5 10a2.5 2.5 0 11-5 0 2.5 2.5 0 115 0",
  right: "M3 12h18m-7-7 7 7-7 7",
  mail: "M2 5h20v14H2zM2 6l10 7 10-7",
  gear: "M10 2h4l.7 2.6 2 .9 2.5-1 2 3.5-2 2v4l2 2-2 3.5-2.5-1-2 .9L14 22h-4l-.7-2.6-2-.9-2.5 1-2-3.5 2-2v-4l-2-2 2-3.5 2.5 1 2-.9ZM15.5 12a3.5 3.5 0 11-7 0 3.5 3.5 0 117 0",
  menu: "M3 7h18M3 16h18",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  down: "M12 2v20m-6-6 6 6 6-6",
  out: "M5 19 19 5M6 5h13v13",
};
const icon = (n) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" ${["GitHub", "LinkedIn"].includes(n) ? 'fill="currentColor" fill-rule="evenodd"' : 'fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"'}><path d="${paths[n]}"/></svg>`;
const filters = (a) =>
  `<div class="filters">${each(["All", ...new Set(a)], (x, i) => `<button aria-pressed="${!i}">${esc(x)}</button>`)}</div>`;
const title = c.name + " | " + c.role,
  desc = c.intro[0];
fs.writeFileSync(
  "index.html",
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Portfolio</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${domain}"><link rel="icon" href="assets/bb.svg">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="profile"><meta property="og:url" content="${domain}"><meta property="og:image" content="${domain}assets/social.jpg"><meta property="og:description" content="${esc(desc)}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: c.name, url: domain, email: c.email, sameAs: [gh, c.linkedin] })}</script>
<link rel="preload" href="assets/font.woff2" as="font" crossorigin><link rel="stylesheet" href="style.css"><script defer src="script.js"></script><link rel="stylesheet" href="orbit.css"><script defer src="orbit.js?v=autoplay1"></script></head>
<body><a href="#projects" class="skip">Skip introduction</a>
<canvas id="stars" aria-hidden="true"></canvas>
<header><button id="recruit" aria-pressed="false">Recruiter Mode: Off</button><button aria-label="Menu" aria-controls="links" aria-expanded="false">${icon("menu")}</button>
<nav id="links">${each(nav, (x) => `<a href="#${x.toLowerCase().replaceAll(" ", "-")}">${x}</a>`)}
<div id="settings"><label>Theme <select id="theme"><option>Dark</option><option>Light</option><option>System</option></select></label>
</div></nav></header>
<main><section id="home"><div class="intro">
<h1>Hi, I'm <span>${esc(c.displayName)}</span><br><b id="typed" data-roles="${esc(c.headline)}">${esc(c.headline.split(" · ")[0])}</b><i aria-hidden="true">_</i></h1>
<div class="profile"><div class="portrait"><img src="assets/profile.jpg" alt="${esc(c.displayName)}"><strong>${c.semester} sem</strong></div>
<h2>${c.name}</h2><p>${esc(c.subtitle)}</p>
<div class="tools" aria-label="Technology interests">${each(c.technologies, (n) => `<span title="${n}"><img src="assets/${n === "Linux" ? "linux-color.png" : (n === "GitHub" ? "Github" : n) + ".svg"}" alt="${n}"></span>`)}</div>
<div class="music"><small>♫ Listening to</small><div class="player"><div class="track"><span>♬</span><div>Orbital Drift<small>Ambient · Instrumental</small></div></div>
<div class="transport"><button aria-label="Mute" id="mute">◖))</button><button aria-label="Restart" id="restart">↺</button><button aria-label="Play" id="play">▶</button><button aria-label="Skip forward 10 seconds" id="forward">+10</button><button aria-label="Loop" id="loop" aria-pressed="false">∞</button></div>
<input id="seek" type="range" min="0" max="96" value="0" aria-label="Playback position"><div class="times"><span>0:00</span>1:36</div></div></div>
</div></div></section>
<section id="projects"><h2>Projects</h2><div class="fan" aria-label="Project cards">
${each(
  featured,
  (
    [n, t, k, l, d],
    i,
  ) => `<article class="leaf" data-project="${n}" data-index="${i}" tabindex="0">
<img class="artwork" src="${i === 0 ? f.image : c.projectImages[n]}" alt="">
<div class="copy"><h3>${t}</h3><p>${d}</p><div class="destinations"><a href="${gh}/${n}" aria-label="Visit ${t}">Visit</a><a href="${gh}/${n}" aria-label="${t} on GitHub">${icon("GitHub")}</a></div></div></article>`,
)}
</div></section>
<section id="build-timeline"><h2>Build Timeline</h2>
<div class="filters" aria-label="Choose project" role="group">${each(featured, ([n, t], i) => `<button aria-pressed="${i === 0}">${t}</button>`)}</div>
${each(
  featured,
  ([n, t, k, l, d], i) => `<article class="history" ${i ? "hidden" : ""}>
<div class="summary"><h3>${t}</h3><p>${i ? d : f.features}</p><div class="meta">${i ? l : f.stack} <a href="${gh}/${n}">Source code ↗</a></div></div>
${each(c.timeline[n] || [], ([date, title, desc, sha]) => `<a class="milestone" href="${gh}/${n}/commit/${sha}"><time>${date}</time><strong>${title} ↗</strong><p>${desc}</p></a>`)}
</article>`,
)}</section>
<section id="about" aria-label="Background">
<details name="bio"><summary><span>01</span>About me</summary>
<div class="bio"><h3>Exploring AI through personal projects</h3><p>${c.intro[0]}</p><p>${c.intro[1]}</p><a href="#build-timeline">See how YumeHub developed ↗</a></div></details>
<details name="bio"><summary><span>02</span>Education & skills</summary>
<div class="bio"><h3>${c.degree}</h3><p>BSc CSIT · ${c.semester} semester · ${c.country}</p>
<p>My main interest is artificial intelligence. I use Python for small programs and experiment with prompts and AI agents to build and refine projects.</p>
<div class="pills">${each(["Python", "Git & GitHub", "Prompt engineering", "AI agents", "OpenAI Codex", "Fable"], (item) => `<span>${item}</span>`)}</div></div></details>
<details name="bio"><summary><span>03</span>Experience</summary><div class="bio">
${each(c.experience.slice(0, 3), ([t, d]) => `<div class="event"><h3>${t}</h3><p>${d}</p></div>`)}</div></details></section>
<section id="hobbies"><h2>Hobbies</h2><div class="fan" aria-label="Hobby cards">
${each(c.hobbies, ([title, description, image], i) => `<button class="leaf" data-index="${i}"><img class="artwork" src="assets/${image}.webp" alt=""><span class="copy"><strong>${title}</strong><span>${description}</span></span></button>`)}
</div></section>
<section id="certificates" ${c.certificates.length ? "" : "hidden"}><h2>Certificates</h2>${c.certificates.length ? filters(c.certificates.map((x) => x.category)) + `<div class="grid">${each(c.certificates, (x) => `<button class="card" data-category="${esc(x.category)}" data-src="${esc(x.file)}">${/\.pdf$/i.test(x.file) ? "PDF" : `<img loading="lazy" alt="" src="${esc(x.file)}">`}<h3>${esc(x.title)}</h3></button>`)}</div>` : '<p class="empty">No certificates published yet.</p>'}
<dialog aria-labelledby="caption"><button aria-label="Close preview">×</button><h3 id="caption"></h3><div></div><a download>Download</a> · <a target="_blank" rel="noopener">Open full size ↗</a></dialog></section>
<section id="contact"><h2>Get in touch</h2>
<div class="channels">${each(links, ([n, u]) => `<a href="${u}">${icon(n)} ${n}</a>`)}<a href="mailto:${c.email}">${icon("mail")} Email</a></div>
${resume()}
</section></main></body></html>`,
);
fs.writeFileSync(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + domain + "sitemap.xml\n",
);
fs.writeFileSync(
  "sitemap.xml",
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${domain}</loc></url></urlset>`,
);
require("./documents.cjs")(c, gh, contact.concat(links), file, domain);
