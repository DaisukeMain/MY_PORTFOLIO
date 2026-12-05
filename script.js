
const CONFIG = {

  /* ---------- HOME / HERO ---------- */
  name: "Princess G Deres",                       // pangalan mo
  roles: ["Computer Engineering Student"],  // gumagalaw na text
  intro: "I enjoy learning how computers and networks work, and I keep building my skills through projects and online courses.",

  photo: "profile.jpg",                   // >>> IMAGE <<< ang picture mo sa HOME (bilog na may glow)

  /* ---------- ABOUT ME ---------- */
  aboutPhoto: "profile.jpg",           // >>> IMAGE <<< ang picture mo sa ABOUT ME (burahin ang linyang ito kung pareho sa taas)
  about: "Computer Engineering student at NCST with hands-on experience in PC assembly, cabling, and basic network setup. Capable of building Arduino and RPI Pico-based projects and developing websites. Passionate about hardware and networking, and continuously building my technical skills through free online courses and certifications. Eager to apply my knowledge in a real-world engineering environment.",

  /* ---------- SERVICES (walang image, emoji lang) ---------- */
  servicesIntro: "Here is what I can help you with.",
  services: [
    { icon: "🌐", title: "Web Development", text: "Simple, responsive websites for schools and personal use." },
    { icon: "🔌", title: "Electronics & Arduino", text: "Circuits and microcontroller projects, from the idea to a working prototype." },
    { icon: "🛡️", title: "Networking & Security", text: "Basic network setup and security awareness." }
    // Magdagdag ng isa pa: kopyahin ang isang linya sa itaas at ilagay sa ilalim (may kuwit sa dulo)
  ],

  /* ---------- PROJECTS ---------- */
  projectsIntro: "A few things I have built. Click a picture to enlarge it.",
  projects: [
    {
      title: "Skee-Ball Arcade Game",
      text: "Skee-Ball arcade game using Arduino, sensors, and a scoring system to detect balls and calculate player scores.",
      image: "skeeball.jpg",   // >>> IMAGE <<< screenshot/picture ng project 1
      tags: ["IR Sensors", "Arduino nano","Vb6"],
      link: ""                                  // optional: link ng project (e.g. "https://github.com/...")
    },
    {
      title: "Sumo Bot",
      text: "Sumo Bot arecapable of detecting and pushing opponents out of a designated arena using sensors and a microcontroller.",
      image: "sumobot.jpg",   // >>> IMAGE <<< picture ng project 2
      tags: ["Arduino", "IR sensor"],
      link: ""
    },
    {
      title: "Power Supply",
      text: "power supply circuit capable of converting AC voltage into regulated DC output.",
      image: "powersupply.jpg",   // >>> IMAGE <<< picture ng project 3
    },
    {
      title: "Student Assistant Scheduler website",
      text: "The Student Assistant Scheduling System is a web-based application that manages the duty schedules of student assistants.",
      image: "SA.jpg",   // >>> IMAGE <<< picture ng project 3
      tags: ["HTML", "CSS", "JS","SQL"],
      link: ""
    },
    // Magdagdag ng project: kopyahin ang { ... } at ilagay sa ilalim, lagyan ng kuwit sa pagitan
  ],

  /* ---------- CERTIFICATES ---------- */
  certificatesIntro: "Certificates I earned from my courses. Click to view full size.",
  certificates: [
    {
      title: "Ethical Hacker",
      issuer: "Cisco Networking Academy",                    // e.g. Cisco Networking Academy
      date: "2026",
      image: "cert1.jpg"           // >>> IMAGE <<< picture ng certificate 1
    },
    {
      title: "Sandbox Game Design Workshop",
      issuer: "The Sandbox Game Design & NCST",
      date: "2024",
      image: "cert2.jpg"           // >>> IMAGE <<< picture ng certificate 2
    },
    {
      title: "Basic Occupational Safety and Health (BOSH), Safety Officer 1",
      issuer: "Serendipity Multi-Purpose Cooperative, DOLE-accredited",
      date: "2025",
      image: "cert3.jpg"           // >>> IMAGE <<< picture ng certificate 3
    },
    {
      title: "TECHNO QUEST 2025: NAVIGATING CAREERS THROUGH CODE",
      issuer: "National College of Science and Technology",
      date: "2025",
      image: "cert4.jpg"           // >>> IMAGE <<< picture ng certificate 3
    }
    // Magdagdag ng certificate: kopyahin ang { ... } at ilagay sa ilalim, lagyan ng kuwit sa pagitan
  ],

  /* ---------- CONTACT (walang image) ---------- */
  contactText: "Open for internships and projects. Send me a message anytime.",
  contacts: [
    { label: "Email", value: "deres.princess095@gmail.com", href: "mailto:deres.princess095@gmail.com" },
    { label: "Phone", value: "0953 154 4480" , href: "tel:+639531544480" },
    { label: "Facebook", value: "https://www.facebook.com/share/1E1SXnmRZN/", href: "https://facebook.com/" },
    { label: "GitHub", value: "github.com/DaisukeMain", href: "https://github.com/" }
  ]
};
/* ============== end of editable part ============== */

const $ = id => document.getElementById(id);
const esc = s => { const d = document.createElement("div"); d.textContent = s ?? ""; return d.innerHTML; };
const C = CONFIG, parts = C.name.split(" ");

$("logo").innerHTML = esc(parts[0]) + (parts.length > 1 ? ' <span class="grad">' + esc(parts.slice(1).join(" ")) + "</span>" : "");
$("hName").textContent = C.name; $("fName").textContent = C.name; $("yr").textContent = new Date().getFullYear();
$("hIntro").textContent = C.intro; $("aboutText").textContent = C.about;
$("svcSub").textContent = C.servicesIntro; $("prjSub").textContent = C.projectsIntro;
$("certSub").textContent = C.certificatesIntro; $("cText").textContent = C.contactText;

/* photos: show a hint if the image file is missing */
[["heroPhoto", C.photo], ["aboutPhoto", C.aboutPhoto || C.photo]].forEach(([id, src]) => {
  const box = $(id), img = box.querySelector("img");
  img.onerror = () => { img.style.display = "none"; box.classList.add("miss"); };
  img.src = src;
  box.querySelector(".ph").innerHTML = "Put your photo in<br>" + esc(src);
});

$("svcGrid").innerHTML = C.services.map(s =>
  `<div class="card svc rv"><div class="ic">${esc(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");

const thumb = (src, alt) => `<button class="thumb" data-src="${esc(src)}" data-alt="${esc(alt)}" aria-label="View ${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"><span class="ph">Add image:<br>${esc(src)}</span></button>`;

$("prjGrid").innerHTML = C.projects.map(p =>
  `<article class="card rv">${thumb(p.image, p.title)}<div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
  <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
  ${p.link ? `<a class="btn small" href="${esc(p.link)}" target="_blank" rel="noopener">View Project</a>` : ""}</div></article>`).join("");

$("certGrid").innerHTML = C.certificates.map(c =>
  `<article class="card rv">${thumb(c.image, c.title + " certificate")}<div class="body"><h3>${esc(c.title)}</h3><p>${esc(c.issuer)}${c.date ? " · " + esc(c.date) : ""}</p></div></article>`).join("");

$("cGrid").innerHTML = C.contacts.map(c =>
  `<a class="card cc rv" href="${esc(c.href)}" target="_blank" rel="noopener"><b>${esc(c.label)}</b><span>${esc(c.value)}</span></a>`).join("");

/* missing-image handling for thumbnails */
document.querySelectorAll(".thumb img").forEach(img => { img.onerror = () => img.parentElement.classList.add("miss"); });

/* image viewer */
document.addEventListener("click", e => {
  const t = e.target.closest(".thumb");
  if (t && !t.classList.contains("miss")) { $("vImg").src = t.dataset.src; $("vImg").alt = t.dataset.alt; $("viewer").showModal(); }
});
$("viewer").addEventListener("click", () => $("viewer").close());

/* mobile menu */
$("menu").onclick = () => { const o = $("links").classList.toggle("open"); $("menu").setAttribute("aria-expanded", o); };
$("links").addEventListener("click", () => $("links").classList.remove("open"));

/* typing effect */
(function () {
  const el = $("typed"), words = C.roles; let w = 0, i = 0, del = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = words[0]; return; }
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && i === 0) { del = false; w = (w + 1) % words.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();

/* scroll reveal + active nav link */
const io = new IntersectionObserver(es => es.forEach((e, k) => {
  if (e.isIntersecting) { e.target.style.transitionDelay = (k % 4) * 90 + "ms"; e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

const navLinks = [...document.querySelectorAll(".links a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => spy.observe(s));
