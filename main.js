// Kittens for sale: cards, a detail dialog, and the questionnaire, all fed by KITTENS (kittens.js).

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const usd = (n) => "$" + n.toLocaleString("en-US");
const isSilver = (k) => /silver/i.test(k.color);
const dir = (k) => `img/kittens/${k.slug}/`;
// A video's poster is the photo with the same number: 02.mp4 -> 02.jpg
const still = (src) => src.replace(/\.mp4$/, ".jpg");

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function age(k) {
  const days = (Date.now() - new Date(k.born + "T12:00")) / 864e5;
  const years = Math.floor(days / 365.25);
  if (years >= 1) return `Adult cat, ${plural(years, "year")} old`;
  return `${plural(Math.max(1, Math.floor(days / 7)), "week")} old`;
}

function mediaCount(k) {
  const videos = k.media.filter((m) => m.src.endsWith(".mp4")).length;
  const photos = k.media.length - videos;
  return [photos && plural(photos, "photo"), videos && plural(videos, "video")].filter(Boolean).join(" and ");
}

function longDate(iso) {
  return new Date(iso + "T12:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

// Cards. Past the first row, the rest wait behind "Show all".
const FIRST_ROW = 4;
const litter = document.getElementById("litter");
litter.innerHTML = KITTENS.map((k, i) => `
  <li${i >= FIRST_ROW ? " hidden" : ""}>
    <button class="kit" type="button" data-slug="${k.slug}" aria-haspopup="dialog">
      <span class="kit-photo">
        <img src="${dir(k)}${still(k.media[0].src)}" alt="${esc(k.media[0].alt)}" loading="lazy">
        <span class="tag" style="--ribbon:${isSilver(k) ? "var(--mint)" : "#e9c36f"}">${k.status === "reserved" ? "Reserved" : usd(k.price)}</span>
      </span>
      <span class="kit-name">${esc(k.name)}</span>
      <span class="kit-line">${k.sex === "boy" ? "Boy" : "Girl"}, ${esc(k.color.toLowerCase())}</span>
      <span class="kit-line">${age(k)}</span>
      <span class="kit-line">Ready ${esc(k.ready.replace(/^Around/, "around"))}</span>
      <span class="kit-more">See ${mediaCount(k)}</span>
    </button>
  </li>`).join("");

// Detail dialog
const view = document.getElementById("kitten-view");
const body = view.querySelector(".kv-body");

function mediaEl(k, m) {
  return m.src.endsWith(".mp4")
    ? `<video src="${dir(k)}${m.src}" poster="${dir(k)}${still(m.src)}" controls playsinline preload="none" aria-label="${esc(m.alt)}"></video>`
    : `<img src="${dir(k)}${m.src}" alt="${esc(m.alt)}">`;
}

function openKitten(slug) {
  const k = KITTENS.find((x) => x.slug === slug);
  if (!k) return;
  const he = k.sex === "boy" ? "him" : "her";
  const facts = [
    ["Price", k.status === "reserved" ? "Reserved" : usd(k.price)],
    ["Sex", k.sex === "boy" ? "Boy" : "Girl"],
    ["Color", k.color],
    ["Eyes", k.eyes],
    ["Born", `${longDate(k.born)} (${age(k).toLowerCase()})`],
    ["Parents", k.mom && k.dad ? `<a href="#parents">${esc(k.mom)} and ${esc(k.dad)}</a>` : null],
    ["Ready", k.ready],
  ].filter(([, v]) => v);

  body.innerHTML = `
    <div class="kv-gallery">
      <div class="kv-stage">${mediaEl(k, k.media[0])}</div>
      <div class="kv-thumbs">${k.media.map((m, i) => `
        <button type="button" data-i="${i}" aria-label="Show ${esc(m.alt)}"${i === 0 ? ' aria-current="true"' : ""}>
          <img src="${dir(k)}${still(m.src)}" alt="" loading="lazy">${m.src.endsWith(".mp4") ? '<span class="play" aria-hidden="true">▶</span>' : ""}
        </button>`).join("")}
      </div>
    </div>
    <div class="kv-info">
      <h2 id="kv-name">${esc(k.name)}</h2>
      ${k.about ? `<p class="kv-about">${esc(k.about)}</p>` : ""}
      <dl class="kv-facts">${facts.map(([t, v]) => `<div><dt>${t}</dt><dd>${t === "Parents" ? v : esc(v)}</dd></div>`).join("")}</dl>
      <h3>Comes with</h3>
      <ul class="kv-with">${k.comesWith.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      ${k.status === "reserved" ? `<p>${esc(k.name)} is reserved. <a href="#waitlist">Join the waitlist</a> to choose first next time.</p>` : `
      <a class="ribbon-btn" href="#waitlist" data-ask="${k.slug}">Ask about ${esc(k.name)}</a>
      <p class="small">Fill out the questionnaire with ${he} selected, or call or text <a href="tel:+12063347455">206-334-7455</a>.</p>`}
    </div>`;

  body.querySelector(".kv-thumbs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    body.querySelector(".kv-stage").innerHTML = mediaEl(k, k.media[b.dataset.i]);
    body.querySelectorAll(".kv-thumbs button").forEach((t) => t.removeAttribute("aria-current"));
    b.setAttribute("aria-current", "true");
  });
  history.replaceState(null, "", `#kitten-${k.slug}`);
  view.showModal();
}

const showAll = document.getElementById("show-all");
if (KITTENS.length > FIRST_ROW) {
  showAll.hidden = false;
  showAll.textContent = `Show all ${KITTENS.length} kittens`;
  showAll.addEventListener("click", () => {
    const hidden = [...litter.children].filter((li) => li.hidden);
    hidden.forEach((li) => (li.hidden = false));
    showAll.remove();
    hidden[0].querySelector(".kit").focus({ preventScroll: true });
  });
}

litter.addEventListener("click", (e) => {
  const b = e.target.closest(".kit");
  if (b) openKitten(b.dataset.slug);
});

// Links inside the dialog (parents, ask) close it first so the page can scroll to them.
view.addEventListener("click", (e) => {
  // Backdrop clicks land on the dialog itself but outside its box (not on its scrollbar).
  const r = view.getBoundingClientRect();
  const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (e.target === view && outside) return view.close();
  const a = e.target.closest("a[href^='#']");
  if (!a) return;
  if (a.dataset.ask) document.getElementById("kitten-pick").value = a.dataset.ask;
  view.close();
});
view.addEventListener("close", () => {
  view.querySelectorAll("video").forEach((v) => v.pause());
  if (location.hash.startsWith("#kitten-")) history.replaceState(null, "", "#kittens");
});

// A shared link like oscarbritt.net/#kitten-dominic opens that kitten.
if (location.hash.startsWith("#kitten-")) openKitten(location.hash.slice(8));

// Learn-more topics are closed <details>; a link to one (menu, kitten parents) opens it before the page scrolls there.
function openTopic(hash) {
  const target = hash.length > 1 && document.getElementById(hash.slice(1));
  const topic = target && target.closest("details.topic");
  if (topic) topic.open = true;
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^='#']");
  if (a) openTopic(a.getAttribute("href"));
});
openTopic(location.hash);

// Questionnaire
const form = document.getElementById("inquire-form");
document.getElementById("kitten-pick").insertAdjacentHTML("beforeend",
  KITTENS.filter((k) => k.status !== "reserved").map((k) => `<option value="${k.slug}">${esc(k.name)}, ${usd(k.price)}</option>`).join(""));

// No backend on a static site: the questionnaire composes an email to the cattery.
// Swap for their JotForm or a form service at launch.
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const kitten = KITTENS.find((k) => k.slug === d.get("kitten"));
  const text = [
    ["Full name", "name"], ["Email", "email"], ["Phone", "phone"], ["City and state", "location"],
    ["How they found us", "found"], ["Home and lifestyle, allergies", "home"], ["Other animals", "animals"],
    ["Kitten lives indoors", "indoors"], ["Why a British cat", "why"], ["Color", "color"],
    ["Coat length", "length"], ["Boy or girl", "sex"], ["Price range", "budget"],
    ["How close to deciding", "timing"], ["Priority waitlist", "waitlist"],
  ].map(([label, key]) => `${label}: ${d.get(key)}`);
  text.unshift(`Kitten: ${kitten ? kitten.name : "Not a specific one"}`);
  const subject = kitten ? `Questionnaire: ${d.get("name")} about ${kitten.name}` : `Kitten questionnaire from ${d.get("name")}`;
  location.href = `mailto:oscarbrittcattery@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.join("\r\n"))}`;
  form.querySelector(".form-status").innerHTML = 'Your email app should open with your answers ready to send. If it doesn\'t, email <a href="mailto:oscarbrittcattery@gmail.com">oscarbrittcattery@gmail.com</a> or call 206-334-7455.';
});
