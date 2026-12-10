$(document).ready(function () {

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function () {
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling (in-page hash links only)
    $('a[href*="#"]').on('click', function (e) {
        var href = $(this).attr('href');
        if (!href || href === '#') return;
        if (href.charAt(0) !== '#' && href.indexOf(window.location.pathname + '#') === -1) return;
        var target = $(href.startsWith('#') ? href : '#' + href.split('#')[1]);
        if (!target.length) return;
        e.preventDefault();
        $('html, body').animate({
            scrollTop: target.offset().top,
        }, 500, 'linear')
    });

    // contact form -> mailto
    $("#contact-form").submit(function (event) {
        event.preventDefault();

        const name = this.querySelector('[name="name"]').value.trim();
        const email = this.querySelector('[name="email"]').value.trim();
        const phone = this.querySelector('[name="phone"]').value.trim();
        const message = this.querySelector('[name="message"]').value.trim();

        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`
        );

        window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=abhishekcoe2611@gmail.com&su=${subject}&body=${body}`,
            '_blank',
            'noopener'
        );

        this.reset();
    });

});

document.addEventListener('visibilitychange',
    function () {
        if (document.visibilityState === "visible") {
            document.title = "Portfolio | Abhishek Yadav";
            $("#favicon").attr("href", "./assets/favicon.svg");
        }
        else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "./assets/favicon.svg");
        }
    });


// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
    strings: ["Full Stack Development", "MERN Stack", "Web Development", "Cybersecurity", "Artificial Intelligence", "Problem Solving"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});
// <!-- typed js effect ends -->
// ================= FETCH DATA =================

async function fetchData(type = "skills") {
    try {
        let response;

        if (type === "skills") {
            response = await fetch("skills.json");
        } else {
            response = await fetch("./projects/projects.json");
        }

        if (!response.ok) throw new Error("Failed to fetch data");

        return await response.json();

    } catch (error) {
        console.error("Error fetching data:", error);
        return [];
    }
}


// ================= PROJECTS =================

function showProjects(projects) {

    const container = document.querySelector("#work .box-container");
    if (!container || !projects) return;

    const isProjectsPage = window.location.pathname.includes("/projects");
    const isHomePage = !isProjectsPage;

    const isMobileProject = window.innerWidth <= 768;

    // 🔥 PROJECT LIMIT
    const PROJECT_LIMIT = isMobileProject ? 4 : 7;

    let html = "";

    projects
        .filter(project => project.category !== "android")
        .forEach((project, index) => {

            if (isHomePage && index >= PROJECT_LIMIT) return;

            html += `
            <div class="box tilt">
                <img draggable="false"
                     src="./assets/images/projects/${project.image}.svg"
                     alt="${project.name}" />
                <div class="content">
                    <div class="tag">
                        <h3>${project.name}</h3>
                    </div>
                    <div class="desc">
                        <p>${project.desc}</p>
                        <div class="btns">
                            <a href="${project.links.view}" class="btn" target="_blank">
                                <i class="fas fa-eye"></i> View
                            </a>
                            <a href="${project.links.code}" class="btn" target="_blank">
                                Code <i class="fas fa-code"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>`;
        });

    container.innerHTML = html;

    if (typeof VanillaTilt !== "undefined") {
        VanillaTilt.init(document.querySelectorAll(".tilt"), { max: 15 });
    }
}


// ================= LOAD DATA =================

fetchData("projects").then(data => showProjects(data));


// ================= DISABLE DEVELOPER MODE =================

document.onkeydown = function (e) {
    if (e.keyCode == 123) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 73) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 67) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 74) return false;
    if (e.ctrlKey && e.keyCode == 85) return false;
};


/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: false
});

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });

/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });

//dark mode particle
function updateParticlesColor(color) {
  if (window.pJSDom && window.pJSDom.length > 0) {
    let pJS = window.pJSDom[0].pJS;
    pJS.particles.color.value = color;
    pJS.particles.line_linked.color = color;
    pJS.fn.particlesRefresh();
  }
}

// 🌗 Dark Mode Toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggleSwitch = document.querySelector("#darkmode-toggle");
  const body = document.body;

  function setDarkMode(enabled) {
    if (enabled) {
      body.classList.add("dark-mode");
      localStorage.setItem("dark-mode", "enabled");
      if (toggleSwitch) toggleSwitch.checked = true;
    } else {
      body.classList.remove("dark-mode");
      localStorage.setItem("dark-mode", "disabled");
      if (toggleSwitch) toggleSwitch.checked = false;
    }
  }

  function syncReadmeTheme(enabled) {
    const light = document.getElementById('gh-md-light');
    const dark = document.getElementById('gh-md-dark');
    if (light) light.disabled = !!enabled;
    if (dark) dark.disabled = !enabled;
    const readme = document.getElementById('readme');
    if (readme) readme.setAttribute('data-color-mode', enabled ? 'dark' : 'light');
  }
  const _origSetDarkMode = setDarkMode;
  setDarkMode = function(enabled){ _origSetDarkMode(enabled); syncReadmeTheme(enabled); };
  setDarkMode(localStorage.getItem("dark-mode") === "enabled");

  if (toggleSwitch) {
    toggleSwitch.addEventListener("change", () => {
      setDarkMode(toggleSwitch.checked);
    });
  }
});

// ================= GITHUB SHOWCASE =================

document.addEventListener("DOMContentLoaded", async () => {
  const username = "Abhishek11-hub";

  const profileContainer = document.querySelector("#profile");
  const reposContainer = document.querySelector("#repos");
  const readmeContainer = document.querySelector("#readme");

  if (!profileContainer || !reposContainer) return;

  try {
    const profileRes = await fetch(`https://api.github.com/users/${username}`);
    if (!profileRes.ok) throw new Error("profile");
    const profile = await profileRes.json();

    profileContainer.innerHTML = `
      <img src="${profile.avatar_url}" alt="${profile.name || username}" class="avatar" />
      <h2>${profile.name || profile.login}</h2>
      <p>${profile.bio || "Aspiring Full Stack Developer"}</p>
      <p>👥 ${profile.followers} followers • ${profile.following} following</p>
      <p>📂 ${profile.public_repos} public repos</p>
      <a href="${profile.html_url}" target="_blank" class="btn">View Profile</a>
    `;

    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);
    const repos = reposRes.ok ? await reposRes.json() : [];

    reposContainer.innerHTML = repos.length
      ? repos.slice(0, 6).map((repo) => `
          <div class="repo-card fade-in">
            <h3><a href="${repo.html_url}" target="_blank">${repo.name}</a></h3>
            <p>${repo.description || "No description"}</p>
            <p>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</p>
          </div>
        `).join("")
      : `<p class="repo-empty">No public repositories yet — check back soon!</p>`;
  } catch (err) {
    profileContainer.innerHTML = `
      <img src="https://github.com/Abhishek11-hub.png?size=200" alt="Abhishek Yadav" class="avatar" />
      <h2>Abhishek Yadav</h2>
      <p>Aspiring Full Stack Developer</p>
      <a href="https://github.com/Abhishek11-hub" target="_blank" class="btn">View GitHub Profile</a>
    `;
    reposContainer.innerHTML = `<p class="repo-empty">Visit my GitHub to see my latest work.</p>`;
  }

  if (!readmeContainer) return;

  try {
    const baseRaw = `https://raw.githubusercontent.com/${username}/${username}/main/`;
    const baseBlob = `https://github.com/${username}/${username}/blob/main/`;
    const CACHE_KEY = "gh-readme-html";
    const CACHE_TTL = 2 * 60 * 1000;

    const normalizeReadme = (html) => {
      const wrap = document.createElement("div");
      wrap.innerHTML = html;
      wrap.querySelectorAll("a.anchor").forEach((a) => a.remove());
      wrap.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && !/^(https?:|data:|\/\/)/i.test(src)) img.setAttribute("src", baseRaw + src.replace(/^\.\/+/, ""));
        img.loading = "lazy";
        img.style.maxWidth = "100%";
        img.removeAttribute("height");
      });
      wrap.querySelectorAll("a").forEach((a) => {
        let href = a.getAttribute("href");
        if (!href) return;
        if (!/^(https?:|mailto:|#)/i.test(href)) {
          href = baseBlob + href.replace(/^\.\/+/, "").replace(/^\//, "");
          a.setAttribute("href", href);
        }
        if (/^https?:/i.test(href)) {
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener noreferrer");
        }
      });
      return wrap.innerHTML;
    };

    let renderedHtml = "";

    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && cached.html && Date.now() - cached.at < CACHE_TTL) renderedHtml = cached.html;
    } catch (e) { /* ignore cache errors */ }

    if (!renderedHtml) {
      try {
        const ghRes = await fetch(`https://api.github.com/repos/${username}/${username}/readme`, {
          headers: { Accept: "application/vnd.github.html+json" }
        });
        if (ghRes.ok) {
          const rawHtml = await ghRes.text();
          const doc = new DOMParser().parseFromString(rawHtml, "text/html");
          const article = doc.querySelector("article.markdown-body") || doc.body;
          renderedHtml = article.innerHTML;
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ html: renderedHtml, at: Date.now() }));
          } catch (e) { /* ignore */ }
        }
      } catch (e) { /* fall through to raw markdown */ }
    }

    if (!renderedHtml) {
      const readmeRes = await fetch(`https://raw.githubusercontent.com/${username}/${username}/main/README.md`);
      if (!readmeRes.ok) throw new Error("no readme");
      const readmeText = await readmeRes.text();
      if (typeof showdown !== "undefined") {
        const converter = new showdown.Converter({
          tables: true,
          tasklists: true,
          strikethrough: true,
          ghCodeBlocks: true,
          ghCompatibleHeaderId: true,
          simplifiedAutoLink: true,
          emoji: true,
          parseImgDimensions: true,
          literalMidWordUnderscores: true,
          simpleLineBreaks: false
        });
        renderedHtml = converter.makeHtml(readmeText);
      } else {
        renderedHtml = `<pre style="white-space:pre-wrap">${readmeText.replace(/</g, "&lt;")}</pre>`;
      }
    }

    readmeContainer.innerHTML = `<div class="fade-in markdown-body">${normalizeReadme(renderedHtml)}</div>`;
  } catch (err) {
    readmeContainer.innerHTML = `<div class="fade-in"><p>Check out my repositories on <a href="https://github.com/Abhishek11-hub" target="_blank" style="color:#2563eb">GitHub</a>.</p></div>`;
  }
});
