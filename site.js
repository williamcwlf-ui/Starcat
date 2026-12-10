const CONFIG = {
  company: "Staraxy",
  strapText: "Staraxy",
  logo: "images/logo.png",
  tagline: "A UK Company.",
  about: "We do it because we can.",
  email: "hello@staraxy.cc.cd",
  services: [
    { title: "What we make", text: "Creative projects and digital experiences built under Staraxy." },
    { title: "Who we help", text: "Communities, creators, and people looking for something different." },
    { title: "How we work", text: "Simple, independent, and collaborative." }
  ],
  groups: [
    { title: "Starcat", subtitle: "The holders of Clor.", link: "https://onestud.cc.cd/", logo: "images/logo.png", banner: "images/bannerlogo.png" },
    { title: "Galaxydog", subtitle: "Part of the Staraxy community.", link: "https://onestud.cc.cd/", logo: "images/logoaxy.png", banner: "images/logoabanner.png" }
  ],
  owners: [
    { name: "William Lumen", role: "CEO", photo: "images/owner1.jpg", bio: "William is the heart of Staraxy." }
  ],
  trust: {
    name: "The Trust",
    about: "A shared foundation for the Staraxy community and its projects.",
    values: [
      { title: "Community", text: "Build together and support every member." },
      { title: "Creativity", text: "Explore new ideas and make ambitious projects real." },
      { title: "Independence", text: "Stay curious, practical, and in control." }
    ],
    team: [],
    schools: []
  }
};

const pathname = location.pathname.replace(/\/+$/, "");
const page = /(?:^|\/)groups(?:\.html)?$/.test(pathname) ? "groups"
  : /(?:^|\/)trust(?:\.html)?$/.test(pathname) ? "trust"
  : /(?:^|\/)ownership(?:\.html)?$/.test(pathname) ? "ownership" : "home";

const siteRoot = new URL("./", location.href);
const route = name => new URL(name + ".html", siteRoot).pathname;
const homeHref = siteRoot.pathname;

document.title = page === "trust" ? `Trust | ${CONFIG.company}`
  : page === "ownership" ? `Ownership | ${CONFIG.company}`
  : page === "groups" ? `Groups | ${CONFIG.company}` : CONFIG.company;

const nav = document.querySelector("header nav") || document.querySelector("nav");
if (nav) {
  const logo = CONFIG.logo
    ? `<img src="${new URL(CONFIG.logo, siteRoot).pathname}" alt="" style="height:22px;vertical-align:-4px;margin-right:8px">`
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

(function () {
  const canvas = document.getElementById("stars");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let stars = [];
  let shootingStars = [];
  let last = performance.now();

  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    stars = Array.from({ length: Math.min(170, Math.round(width * height / 9000)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.5,
      angle: Math.random() * 6.283,
      speed: Math.random() * 24 + 6,
      phase: Math.random() * 6.283,
      gold: Math.random() < 0.35
    }));
  }

  function drawSpark(x, y, radius, rotation) {
    context.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = rotation + i * Math.PI / 5 - Math.PI / 2;
      const r = i % 2 ? radius * 0.45 : radius;
      context.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
    }
    context.closePath();
    context.fill();
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    context.clearRect(0, 0, width, height);

    for (const star of stars) {
      star.x += Math.cos(star.angle) * star.speed * dt;
      star.y += Math.sin(star.angle) * star.speed * dt;
      star.angle += Math.sin(now / 3000 + star.phase) * 0.2 * dt;
      star.phase += dt * 2;
      star.x = (star.x + width + 20) % (width + 20);
      star.y = (star.y + height + 20) % (height + 20);
      context.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(star.phase));
      context.fillStyle = star.gold ? "#68a9ed" : "#fff";
      if (star.gold) drawSpark(star.x, star.y, star.r * 2.5, star.phase * 0.3);
      else {
        context.beginPath();
        context.arc(star.x, star.y, star.r, 0, 6.283);
        context.fill();
      }
    }

    if (!reducedMotion && Math.random() < dt * 0.5) {
      shootingStars.push({
        x: width * (0.3 + Math.random() * 0.8),
        y: -10,
        vx: -(300 + Math.random() * 250),
        vy: 300 + Math.random() * 200,
        life: 1
      });
    }

    context.strokeStyle = "#fff";
    context.lineWidth = 2;
    shootingStars = shootingStars.filter(star => star.life > 0 && star.y < height + 20);
    for (const star of shootingStars) {
      star.x += star.vx * dt;
      star.y += star.vy * dt;
      star.life -= dt * 0.8;
      context.globalAlpha = star.life;
      context.beginPath();
      context.moveTo(star.x, star.y);
      context.lineTo(star.x - star.vx * 0.09, star.y - star.vy * 0.09);
      context.stroke();
    }

    context.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(frame);
  }

  addEventListener("resize", () => {
    resize();
    if (reducedMotion) frame(last);
  });
  resize();
  frame(last);
})();
