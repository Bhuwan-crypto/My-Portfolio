const sky = $("#stars"),
  ctx = sky.getContext("2d"),
  recruit = $("#recruit");
const clamp = (x) => Math.min(1, Math.max(0, x));
const mix = (a, b, k) => a + (b - a) * k;

// Shade the sphere once in local coordinates. Its bands never drift with time.
function makeSphere() {
  const surface = document.createElement("canvas"),
    size = 512;
  surface.width = surface.height = size;
  const brush = surface.getContext("2d"),
    image = brush.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const x = (((i % size) + 0.5) * 2) / size - 1,
      y = ((Math.floor(i / size) + 0.5) * 2) / size - 1,
      z = Math.sqrt(1 - x * x - y * y);
    if (!z) continue;
    const v = y * 0.996 + z * 0.085;
    const bands =
      0.027 * Math.cos(39 * v) +
      0.025 * Math.sin(67 * v) +
      0.012 * Math.sin(145 * v) +
      0.034 * Math.cos(12 * v);
    const light = Math.pow(clamp(0.79 * x - 0.35 * y + 0.52 * z), 1.85);
    const l = light + bands * (0.36 + light);
    const rim = 1 - 0.09 * z;
    const color = [85 + 275 * l, 77 + 229 * l, 66 + 265 * l];
    for (let j = 0; j < 3; j++) image.data[4 * i + j] = color[j] * rim;
    image.data[4 * i + 3] = 255;
  }
  brush.putImageData(image, 0, 0);
  return surface;
}
const sphere = makeSphere();

// Image-plane projection of two concentric annuli. The near half crosses
// the lit face while the far half passes behind the globe.
function planet(x, y, r, angle, opening, light) {
  const phase = reduced.matches ? 0 : (performance.now() * Math.PI) / 18000;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  function rings(front) {
    ctx.save();
    ctx.rotate(0.12 * Math.sin(phase));
    ctx.translate(-angle * r * 0.43, 0);
    ctx.scale(
      r * 4.18,
      r * 4.18 * Math.max(0.0018, opening * (1 + 0.29 * Math.sin(phase))),
    );
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    const tint = light ? "91,64,110" : "205,164,201";
    for (const [pos, alpha] of [
      [0, 0],
      [0.398, 0],
      [0.404, 0.56],
      [0.47, 0.49],
      [0.58, 0.43],
      [0.662, 0.1],
      [0.663, 0],
      [0.672, 0],
      [0.674, 0.65],
      [0.746, 0.51],
      [0.84, 0.28],
      [0.94, 0.08],
      [1, 0],
    ]) {
      gradient.addColorStop(pos, "rgba(" + tint + "," + alpha + ")");
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(-1, front ? 0 : -1, 2, 1);
    ctx.restore();
  }
  rings(false);
  ctx.drawImage(sphere, -r, -r, 2 * r, 2 * r);
  rings(true);
  ctx.restore();
}

// Scroll keyframes: page fraction, center, globe radius, roll and ring inclination.
const path = [
  [0, 0.569, 0.5, 1, -0.477, 0.085],
  [0.125, 0.525, 0.5, 1, -0.3, 0.088],
  [0.25, 0.473, 0.5, 1, -0.134, 0.066],
  [0.375, 0.44, 0.5, 0.99, 0, 0.002],
  [0.5, 0.486, 0.514, 0.87, 0, 0.022],
  [0.625, 0.534, 0.524, 0.757, 0, 0.045],
  [0.75, 0.542, 0.556, 0.67, 0, 0.078],
  [0.875, 0.522, 0.606, 0.61, 0, 0.144],
  [1, 0.5, 0.66, 0.565, 0, 0.221],
];
// Continuous, monotone slopes keep the rings from snapping at keyframes.
function slope(a, b) {
  return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
}
function interpolate(i, k, j) {
  const a = path[i][j],
    b = path[i + 1][j],
    delta = b - a;
  const u = i === 0 ? delta : slope(a - path[i - 1][j], delta);
  const v = i + 2 === path.length ? delta : slope(delta, path[i + 2][j] - b);
  return mix(a, b, k * k * (3 - 2 * k)) + k * (1 - k) * ((1 - k) * u - k * v);
}
let frame = 0,
  progress,
  previousTime;
const stars = [];
let seed = 7331;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
for (let i = 0; i < 2600; i++) {
  stars.push([random() - 0.5, random() - 0.5, random(), random(), random()]);
}
function draw(time) {
  frame = 0;
  if (root.classList.contains("recruit")) return;
  const w = sky.clientWidth,
    h = sky.clientHeight,
    dpr = Math.min(3, window.devicePixelRatio || 1);
  const width = Math.round(w * dpr),
    height = Math.round(h * dpr);
  if (sky.width !== width || sky.height !== height) {
    sky.width = width;
    sky.height = height;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const light = root.classList.contains("light");
  const target = clamp(scrollY / Math.max(1, root.scrollHeight - h));
  const dt = time - previousTime;
  previousTime = time;
  progress =
    reduced.matches || progress === undefined || dt > 250
      ? target
      : mix(progress, target, 1 - Math.exp(-dt / 65));
  const p = progress;
  const i = Math.min(path.length - 2, Math.floor(p * 8)),
    k = p * 8 - i;
  const [, cx, cy, scale, angle, opening] = path[i].map((v, j) =>
    interpolate(i, k, j),
  );
  const mobile = w <= 740;
  const depth = !reduced.matches ? p : 0;
  const drift = reduced.matches ? 0 : performance.now() / 85000;
  ctx.fillStyle = light ? "#43376a" : "#ffffff";
  const count = Math.min(
    stars.length,
    Math.max(850, Math.round((w * h) / 560)),
  );
  for (let j = 0; j < count; j++) {
    const [sx, sy, d, a, b] = stars[j];
    const distance = (d - (drift % 1) + 1) % 1;
    const z = 0.14 + distance * (1 - depth * 0.17);
    const x = w * 0.5 + (sx * w * 0.66) / z,
      y = h * 0.5 + (sy * h * 0.88) / z;
    if (x < 0 || x > w || y < 0 || y > h) continue;
    const size = Math.min(2.25, (0.19 + 0.38 * a) / z);
    ctx.globalAlpha =
      Math.min(1, distance * 20, (1 - distance) * 18) *
      (0.21 + 0.49 * b) *
      (light ? 0.66 : 1);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const base = mobile
    ? Math.min(62, w * 0.119)
    : Math.min(h * 0.083, w * 0.059, 124);
  const startY = mobile ? Math.min(300, 100 + w * 0.35) : h * 0.5;
  const lastGap =
    $("#contact .channels").getBoundingClientRect().top -
    (root.scrollHeight - h - scrollY);
  const endY = Math.min(0.66 * h, lastGap - base * 0.565 - 38);
  const y =
    cy * h +
    (startY - 0.5 * h) * clamp(1 - p * 6) +
    (endY - 0.66 * h) * clamp((p - 0.79) / 0.21);
  planet(w * cx, y, base * scale, angle, opening, light);
  if (!reduced.matches && !document.hidden) updateSky();
}
document.addEventListener("visibilitychange", updateSky);
function updateSky() {
  if (!frame) frame = requestAnimationFrame(draw);
}
window.addEventListener("resize", updateSky);
window.addEventListener("scroll", updateSky, { passive: true });
new ResizeObserver(updateSky).observe(document.body);
system.addEventListener("change", updateSky);
reduced.addEventListener("change", updateSky);
theme.addEventListener("change", updateSky);
updateSky();
recruit.onclick = () => {
  const on = root.classList.toggle("recruit");
  recruit.setAttribute("aria-pressed", on);
  recruit.textContent = "Recruiter Mode: " + (on ? "On" : "Off");
  if (on && playing) pause();
  updateSky();
};
const tabs = all("#build-timeline button");
function historyView(index) {
  tabs.forEach((button, i) => button.setAttribute("aria-pressed", index === i));
  all(".history").forEach((panel, i) => (panel.hidden = index !== i));
}
tabs.forEach((b, i) => (b.onclick = () => historyView(i)));
const headline = $("#typed"),
  roles = headline.dataset.roles.split(" · ");
let headlineTimer;
function titleCycle() {
  clearTimeout(headlineTimer);
  let i = 0;
  headline.textContent = roles[i];
  if (reduced.matches || root.classList.contains("recruit")) return;
  function step(removing) {
    let n = headline.textContent.length;
    if (removing && n === 0) {
      i = (i + 1) % roles.length;
      removing = false;
    }
    headline.textContent = roles[i].slice(0, n + (removing ? -1 : 1));
    const done = headline.textContent === roles[i];
    headlineTimer = setTimeout(
      () => step(removing || done),
      done ? 3250 : removing ? 42 : 80,
    );
  }
  headlineTimer = setTimeout(() => step(true), 3600);
}
titleCycle();
reduced.addEventListener("change", titleCycle);
recruit.addEventListener("click", titleCycle);
function deck(id) {
  const fan = $(id + " .fan"),
    cards = [...fan.children],
    projects = id === "#projects";
  function select(index) {
    fan.dataset.active = index;
    cards.forEach((card, i) => card.classList.toggle("chosen", i === index));
    if (projects) historyView(index);
  }
  function close() {
    delete fan.dataset.active;
  }
  fan.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse" && !fan.matches(":focus-within")) close();
  });
  fan.addEventListener("focusout", (e) => {
    if (!fan.contains(e.relatedTarget)) close();
  });
  document.addEventListener("pointerdown", (e) => {
    if (!fan.contains(e.target)) close();
  });
  cards.forEach((card, i) => {
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") select(i);
    });
    card.addEventListener("focusin", () => select(i));
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      select(i);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        card.blur();
        close();
      }
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        cards[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3].focus();
      }
      if (projects && e.key === "Enter" && e.target === card) {
        select(i);
        $("#build-timeline").scrollIntoView();
        tabs[i].focus({ preventScroll: true });
      }
    });
  });
  let start;
  fan.addEventListener("touchstart", (e) => (start = e.touches[0].clientX), {
    passive: true,
  });
  fan.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - start;
      if (Math.abs(dx) > 42)
        select((Number(fan.dataset.active || 0) + (dx < 0 ? 1 : 2)) % 3);
    },
    { passive: true },
  );
  if (projects)
    tabs.forEach((b, i) =>
      b.addEventListener("click", () => {
        select(i);
        close();
      }),
    );
  cards[0].classList.add("chosen");
}
deck("#projects");
deck("#hobbies");
// Generate the arpeggio only once the browser allows audio.
const seek = $("#seek"),
  play = $("#play");
let sound,
  source,
  volume,
  buffer,
  started,
  playing = false;
function initAudio() {
  sound = new AudioContext();
  volume = sound.createGain();
  volume.connect(sound.destination);
}
function compose() {
  const rate = 22050;
  buffer = sound.createBuffer(1, 96 * rate, rate);
  const data = buffer.getChannelData(0);
  const chords = [
    [50, 57, 62, 65, 69],
    [46, 53, 58, 62, 65],
    [41, 48, 57, 60, 65],
    [48, 55, 60, 64, 67],
  ];
  for (let beat = 0; beat < 192; beat++) {
    let note =
      chords[Math.floor(beat / 8) % 4][[0, 2, 3, 1, 4, 2, 3, 2][beat % 8]] +
      (beat % 16 === 14 ? 12 : 0);
    const f = 440 * 2 ** ((note - 69) / 12) * 2 * Math.PI;
    for (let i = 0; i < rate * 3; i++) {
      const t = i / rate;
      data[((beat * rate) / 2 + i) % data.length] +=
        0.13 *
        Math.min(1, t * 12) *
        Math.exp(-2 * t) *
        (Math.sin(f * t) + 0.28 * Math.sin(f * 2.003 * t));
    }
  }
}
function pause() {
  if (playing) {
    source.onended = null;
    source.stop();
    playing = false;
  }
  play.textContent = "▶";
  play.setAttribute("aria-label", "Play");
}
function start() {
  if (!sound) initAudio();
  if (sound.state !== "running") {
    sound.resume().catch(() => {});
    return;
  }
  if (!buffer) compose();
  pause();
  if (+seek.value >= 96) seek.value = 0;
  source = sound.createBufferSource();
  source.buffer = buffer;
  source.connect(volume);
  started = sound.currentTime - Number(seek.value);
  source.start(0, +seek.value);
  playing = true;
  play.textContent = "Ⅱ";
  play.setAttribute("aria-label", "Pause");
  source.onended = () => {
    pause();
    seek.value = 0;
    if ($("#loop").ariaPressed === "true") start();
  };
}
play.onclick = () => (playing ? pause() : start());
seek.oninput = () => {
  if (playing) start();
};
$("#restart").onclick = () => {
  seek.value = 0;
  if (playing) start();
};
$("#forward").onclick = () => {
  seek.value = (+seek.value + 10) % 96;
  if (playing) start();
};
$("#mute").onclick = (e) => {
  if (!sound) initAudio();
  volume.gain.value = 1 - volume.gain.value;
  e.currentTarget.textContent = volume.gain.value ? "◖))" : "×";
  e.currentTarget.setAttribute(
    "aria-label",
    volume.gain.value ? "Mute" : "Unmute",
  );
};
$("#loop").onclick = (e) =>
  (e.currentTarget.ariaPressed =
    e.currentTarget.ariaPressed === "true" ? "false" : "true");
setInterval(() => {
  if (playing) seek.value = Math.floor(sound.currentTime - started);
  $(".times span").textContent =
    Math.floor(seek.value / 60) +
    ":" +
    String(seek.value % 60).padStart(2, "0");
}, 250);

// A blocked resume can stay pending until a click, tap or key press.
if (window.AudioContext) {
  initAudio();
  const firstGesture = (event) => {
    if (event.target === play || event.repeat || playing) return;
    start();
  };
  const ready = () => {
    if (sound.state !== "running") return;
    sound.removeEventListener("statechange", ready);
    document.removeEventListener("click", firstGesture);
    document.removeEventListener("keydown", firstGesture);
    if (!playing) start();
  };
  sound.addEventListener("statechange", ready);
  document.addEventListener("click", firstGesture);
  document.addEventListener("keydown", firstGesture);
  if (sound.state === "running") ready();
  else sound.resume().catch(() => {});
}
