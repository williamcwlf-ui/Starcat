// ===== EDIT THIS PART =====
const CONFIG = {
  company: "Staraxy",
  strapText: "Staraxy", // text printed on the lanyard strap
  logo: "images/logo.png",
  tagline: "A UK Company.",
  about: "We do it cause we can.",
  email: "hello@yourcompany.com",
  services: [
    { title: "What we make", text: "Describe your first product or service." },
    { title: "Who we help", text: "Describe the customers you work with." },
    { title: "How we work", text: "Describe what makes your approach different." }
  ],
  groups: [
    { title: "Starcat", subtitle: "Starcat is The Holders of Clor", link: "https://example.com", logo: "images/logo.png", banner: "images/bannerlogo.png" },
    { title: "Galaxydog", subtitle: "We do what ever", link: "https://onestud.cc.cd/", logo: "images/logoaxy.png", banner: "images/logoabanner.png" },
    { title: "Group Three", subtitle: "A short description of what this group does and who it is for.", link: "https://example.com", logo: "", banner: "" }
  ],
  owners: [
    { name: "William Lumen", role: "CEO", photo: "images/owner1.jpg", bio: "William is the heart of this Company" },
    { name: "Noah (quit)", role: "Was CMO", photo: "https://cdn.discordapp.com/avatars/1451553711515111526/564448e76e332f0a6bfb5e94bbbabc0d.webp?size=1024", bio: "Noah has quit as a company called nexus told him to." },
    { name: "Owner Three", role: "Co-owner", photo: "images/owner3.jpg", bio: "A short line about this owner." },
    { name: "Owner Four", role: "Co-owner", photo: "images/owner4.jpg", bio: "A short line about this owner." }
  ],
  trust: {
    name: "The Trust",
    about: "Write a short introduction to your school trust here: who you are, what you believe in, and what you do for the schools in it.",
    values: [
      { title: "Value one", text: "Describe the first thing the trust stands for." },
      { title: "Value two", text: "Describe the second thing the trust stands for." },
      { title: "Value three", text: "Describe the third thing the trust stands for." }
    ],
    team: [
      { name: "Trust Member One", role: "Chair of Trustees", photo: "", bio: "A short line about this person." },
      { name: "Trust Member Two", role: "Chief Executive", photo: "", bio: "A short line about this person." },
      { name: "Trust Member Three", role: "Director of Education", photo: "", bio: "A short line about this person." },
      { name: "Trust Member Four", role: "Finance Director", photo: "", bio: "A short line about this person." }
    ],
    schools: [
      { name: "School One", phase: "Primary", location: "Town", text: "A short description of this school.", link: "", logo: "", banner: "" },
      { name: "School Two", phase: "Secondary", location: "Town", text: "A short description of this school.", link: "", logo: "", banner: "" },
      { name: "School Three", phase: "Primary", location: "Town", text: "A short description of this school.", link: "", logo: "", banner: "" }
    ]
  }
};

// Find the current page and the site root (including GitHub Pages project sites).
const pathname = location.pathname.replace(/\/+$/, "");
const page = /(?:^|\/)groups(?:\.html)?$/.test(pathname) ? "groups"
  : /(?:^|\/)trust(?:\.html)?$/.test(pathname) ? "trust"
  : /(?:^|\/)ownership(?:\.html)?$/.test(pathname) ? "ownership" : "home";
const siteRoot = new URL("./", location.href);
const route = name => new URL(name, siteRoot).pathname;
const homeHref = siteRoot.pathname;

document.title = page === "trust" ? `Trust | ${CONFIG.company}` : page === "ownership" ? `Ownership | ${CONFIG.company}` : page === "groups" ? `Groups | ${CONFIG.company}` : CONFIG.company;
const nav = document.querySelector("header nav") || document.querySelector("nav");
if (nav) {
  const logo = CONFIG.logo
    ? `<img src="${CONFIG.logo}" alt="" style="height:22px;vertical-align:-4px;margin-right:8px">`
    : "★ ";
  nav.innerHTML = `<a class="logo" href="${homeHref}">${logo}${CONFIG.company}</a><ul>
    <li><a href="${homeHref}"${page === "home" ? ' class="on" aria-current="page"' : ""}>Home</a></li>
    <li><a href="${route("ownership")}"${page === "ownership" ? ' class="on" aria-current="page"' : ""}>Ownership</a></li>
    <li><a href="${route("groups")}"${page === "groups" ? ' class="on" aria-current="page"' : ""}>Groups</a></li>
    <li><a href="${route("trust")}"${page === "trust" ? ' class="on" aria-current="page"' : ""}>Trust</a></li>
  </ul>`;
}
const footer = document.querySelector("footer");
if (footer) footer.innerHTML = `© ${new Date().getFullYear()} ${CONFIG.company} · <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`;

// Flying stars
(function () {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width, height, stars = [], shootingStars = [], last = performance.now();
  function resize() {
    const scale = devicePixelRatio || 1;
    width = innerWidth; height = innerHeight;
    canvas.width = width * scale; canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    stars = Array.from({ length: Math.min(170, Math.round(width * height / 9000)) }, () => ({
      x: Math.random() * width, y: Math.random() * height, r: Math.random() * 2 + .6,
      angle: Math.random() * 6.283, speed: Math.random() * 30 + 8, phase: Math.random() * 6.283, gold: Math.random() < .35
    }));
  }
  function drawSpark(x, y, radius, rotation) {
    context.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = rotation + i * Math.PI / 5 - Math.PI / 2;
      const r = i % 2 ? radius * .45 : radius;
      context.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
    }
    context.closePath(); context.fill();
  }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      star.x += Math.cos(star.angle) * star.speed * dt;
      star.y += Math.sin(star.angle) * star.speed * dt;
      star.angle += Math.sin(now / 3000 + star.phase) * .2 * dt;
      star.phase += dt * 2;
      star.x = (star.x + width + 20) % (width + 20);
      star.y = (star.y + height + 20) % (height + 20);
      context.globalAlpha = .45 + .55 * Math.abs(Math.sin(star.phase));
      context.fillStyle = star.gold ? "#68a9ed" : "#fff";
      if (star.gold) drawSpark(star.x, star.y, star.r * 2.5, star.phase * .3);
      else { context.beginPath(); context.arc(star.x, star.y, star.r, 0, 6.283); context.fill(); }
    }
    if (Math.random() < dt * .5) shootingStars.push({ x: width * (.3 + Math.random() * .8), y: -10, vx: -(300 + Math.random() * 250), vy: 300 + Math.random() * 200, life: 1 });
    context.strokeStyle = "#fff"; context.lineWidth = 2;
    shootingStars = shootingStars.filter(star => star.life > 0 && star.y < height + 20);
    for (const star of shootingStars) {
      star.x += star.vx * dt; star.y += star.vy * dt; star.life -= dt * .8;
      context.globalAlpha = star.life;
      context.beginPath(); context.moveTo(star.x, star.y);
      context.lineTo(star.x - star.vx * .09, star.y - star.vy * .09); context.stroke();
    }
    context.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(frame);
  }
  addEventListener("resize", () => { resize(); if (reducedMotion) frame(last); });
  resize(); frame(last);
})();

// Psstly embed
(function () {
  if (document.querySelector('script[src="https://psstly.app/embed.js"]')) return;
  const script = document.createElement("script");
  script.src = "https://psstly.app/embed.js";
  script.dataset.site = "SUj63d7RHk0q9pFxzGVM";
  script.async = true;
  document.head.appendChild(script);
})();
