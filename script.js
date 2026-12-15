const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const theme = $("#theme"),
  root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: light)"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)");
function preferences(save = false) {
  if (save)
    try {
      localStorage.setItem("preferences", JSON.stringify([theme.value]));
    } catch {}
  root.classList.toggle(
    "light",
    theme.value === "Light" || (theme.value === "System" && system.matches),
  );
  root.classList.toggle("still", reduced.matches);
  root.classList.toggle("animate", !reduced.matches);
}
try {
  const saved = JSON.parse(localStorage.getItem("preferences"));
  if (saved) theme.value = saved[0];
} catch {}
preferences();
theme.onchange = () => preferences(true);
system.onchange = reduced.onchange = () => preferences();
const toggles = all("[aria-controls]");
function panels(active) {
  for (const b of toggles) {
    const open = b === active;
    b.setAttribute("aria-expanded", open);
    const panel = document.getElementById(b.getAttribute("aria-controls"));
    if (panel.tagName === "NAV") panel.classList.toggle("open", open);
    else panel.hidden = !open;
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[aria-controls]");
  if (b) {
    panels(b.getAttribute("aria-expanded") === "false" ? b : null);
    if ($("#links").classList.contains("open")) $("nav a").focus();
  } else if (!e.target.closest("#settings") || e.target.closest("a")) panels();
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) panels();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggles.find((b) => b.getAttribute("aria-expanded") === "true")?.focus();
    panels();
  }
});
const sections = all("section:not([hidden])"),
  anchors = all("nav a");
function current() {
  const index =
    scrollY + innerHeight >= root.scrollHeight - 2
      ? sections.length - 1
      : sections.findLastIndex(
          (s) => s.getBoundingClientRect().top < innerHeight * 0.32,
        );
  anchors.forEach((a, i) =>
    a.hash === "#" + sections[index]?.id
      ? a.setAttribute("aria-current", "location")
      : a.removeAttribute("aria-current"),
  );
}
addEventListener("scroll", current, { passive: true });
current();
for (const bar of all("#certificates .filters"))
  bar.onclick = (e) => {
    if (!e.target.matches("button")) return;
    const k = e.target.textContent;
    for (const b of bar.children)
      b.setAttribute("aria-pressed", b === e.target);
    for (const el of bar.nextElementSibling.children)
      el.hidden = k !== "All" && el.dataset.category !== k;
  };
const modal = $("dialog");
for (const b of all("[data-src]"))
  b.onclick = () => {
    const src = b.dataset.src,
      title = b.querySelector("h3").textContent;
    $("#caption").textContent = title;
    const preview = document.createElement(
      /\.pdf$/i.test(src) ? "iframe" : "img",
    );
    preview.src = src;
    preview.alt = preview.title = title;
    $("dialog div").replaceChildren(preview);
    all("dialog a").forEach((a) => (a.href = src));
    modal.showModal();
  };
$("dialog button").onclick = () => modal.close();
modal.onclose = () => $("dialog div").replaceChildren();
function tilt(el) {
  el.onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - r.top) / r.height) * 6 + "deg",
    );
    el.style.setProperty(
      "--ry",
      ((e.clientX - r.left) / r.width - 0.5) * 6 + "deg",
    );
  };
  el.onpointerleave = () => el.removeAttribute("style");
}
all(".card").forEach(tilt);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        if (!reduced.matches) entry.target.classList.add("enter");
        observer.unobserve(entry.target);
      }
  });
  all("section:not(#home) h2").forEach((el) => observer.observe(el));
}
