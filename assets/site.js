(function () {
  const site = window.MAROUAN_SITE;
  const page = document.body.dataset.page || "home";
  const filmSlug = document.body.dataset.film;
  const root = page === "home" ? "" : page === "film" ? "../../" : "../";
  const $ = (selector) => document.querySelector(selector);

  function link(href) {
    if (/^https?:|^mailto:/.test(href)) return href;
    return root + href.replace(/^\//, "");
  }

  function nav() {
    const current = page === "film" ? "/films" : page === "home" ? "/" : `/${page}`;
    return `
      <a class="brand" href="${link("/")}">
        <span>${site.director.name}</span>
        <span lang="ar" dir="rtl">${site.director.arabic}</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav id="site-nav" class="site-nav" aria-label="Primary">
        ${[
          ["/films/", "Films"],
          ["/research/", "Research & Teaching"],
          ["/curation/", "Curation & Initiatives"],
          ["/about/", "About"],
          ["/contact/", "Contact"]
        ]
          .map(([href, label]) => `<a ${current === href.slice(0, -1) ? "aria-current='page'" : ""} href="${link(href)}">${label}</a>`)
          .join("")}
      </nav>`;
  }

  function img(src, alt, cls = "") {
    return `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy" decoding="async">`;
  }

  function metaRows(film) {
    return [
      ["Status", film.status],
      ["Runtime", film.runtime],
      ["Countries", film.countries],
      ["Languages", film.languages],
      ["Premiere", film.premiere],
      ["Availability", film.availability]
    ]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
  }

  function filmCard(film, i) {
    return `
      <article class="film-card reveal" style="--i:${i}">
        <a class="film-image" href="${link(`/films/${film.slug}/`)}">${img(film.image, film.imageAlt)}</a>
        <div class="film-copy">
          <p class="mono">${film.year} / ${film.status}</p>
          <h3><a href="${link(`/films/${film.slug}/`)}">${film.title}</a></h3>
          <p class="collab">${film.collaborators}</p>
          <p>${film.logline}</p>
        </div>
      </article>`;
  }

  function filmStripItem(film, i) {
    return `
      <a class="film-strip-item" href="${link(`/films/${film.slug}/`)}" style="--i:${i}">
        <span>${String(i + 1).padStart(2, "0")}</span>
        <strong>${film.title}</strong>
        <em>${film.year}</em>
      </a>`;
  }

  function indexRow(film) {
    return `
      <a class="index-row" href="${link(`/films/${film.slug}/`)}">
        <span>${film.title}</span>
        <span>${film.collaborators}</span>
        <span>${film.year}</span>
        <span>${film.status}</span>
      </a>`;
  }

  function header() {
    return `<header class="site-header">${nav()}</header>`;
  }

  function footer() {
    return `
      <footer class="site-footer">
        <div>
          <strong>${site.director.name}</strong><br>
          <span lang="ar" dir="rtl">${site.director.arabic}</span>
        </div>
        <p>Filmmaking, research, teaching and curation between Cairo and international moving-image contexts.</p>
        <a href="${link("/contact/")}">Contact</a>
      </footer>`;
  }

  function home() {
    const featured = site.films[1];
    return `
      ${header()}
      <main>
        <section class="hero">
          <figure class="hero-media">
            ${img(site.images.hero, site.images.heroAlt)}
            <figcaption>Dreamaway, 2018</figcaption>
          </figure>
          <div class="hero-copy reveal">
            <p class="mono">Filmmaker / Educator / Cairo</p>
            <h1>${site.director.name}<span lang="ar" dir="rtl">${site.director.arabic}</span></h1>
            <p>${site.director.positioning}</p>
            <div class="actions">
              <a class="button primary" href="${link("/films/")}">View films</a>
              <a class="button" href="${link("/films/the-missing-planet/")}">Current project</a>
            </div>
          </div>
        </section>

        <section class="early-work section-pad reveal">
          <div class="rule-label">Featured work</div>
          <a class="feature-still" href="${link(`/films/${featured.slug}/`)}">${img(featured.image, featured.imageAlt)}</a>
          <div class="feature-text">
            <p class="mono">${featured.year} / ${featured.status}</p>
            <h2>${featured.title}</h2>
            <p>${featured.logline}</p>
            <a href="${link(`/films/${featured.slug}/`)}">Open project</a>
          </div>
        </section>

        <section class="current-project section-pad reveal">
          <div class="current-mark">In development</div>
          <div>
            <h2>The Missing Planet</h2>
            <p>${site.films[0].logline}</p>
          </div>
          <dl>${metaRows(site.films[0])}</dl>
          <a class="button primary" href="${link("/films/the-missing-planet/")}">Project note</a>
        </section>

        <section class="works section-pad">
          <div class="section-title">
            <h2>Selected films</h2>
            <div class="toggle" aria-label="Film view">
              <button type="button" data-view="grid" aria-pressed="true">Grid</button>
              <button type="button" data-view="index" aria-pressed="false">Index</button>
            </div>
          </div>
          <div class="films-grid" data-films-grid>${site.films.slice(1).map(filmCard).join("")}</div>
          <div class="films-index" data-films-index hidden>${site.films.map(indexRow).join("")}</div>
        </section>

        <section class="gateways section-pad reveal">
          ${[
            ["Research & Teaching", site.practice.research, "/research/"],
            ["Curation & Initiatives", site.practice.initiatives, "/curation/"],
            ["About / Resources", site.director.secondary, "/about/"]
          ]
            .map(([title, text, href]) => `<a href="${link(href)}"><span>${title}</span><p>${text}</p></a>`)
            .join("")}
        </section>
      </main>
      ${footer()}`;
  }

  function films() {
    return `
      ${header()}
      <main>
        <section class="archive-hero reveal">
          <div class="archive-statement">
            <p class="mono">Filmography</p>
            <h1>Films as works.</h1>
            <p>Five projects across hybrid documentary, speculative fiction, collaboration and research-led moving image practice.</p>
          </div>
          <div class="archive-visuals" aria-label="Selected film stills">
            ${site.films.slice(0, 3).map((film, i) => `<a href="${link(`/films/${film.slug}/`)}">${img(film.image, film.imageAlt)}<span>${film.title}</span></a>`).join("")}
          </div>
          <nav class="film-strip" aria-label="Film index">
            ${site.films.map(filmStripItem).join("")}
          </nav>
        </section>
        <section class="works section-pad">
          <div class="films-grid all-films">${site.films.map(filmCard).join("")}</div>
        </section>
      </main>
      ${footer()}`;
  }

  function filmPage() {
    const film = site.films.find((item) => item.slug === filmSlug) || site.films[0];
    return `
      ${header()}
      <main class="project">
        <section class="project-hero">
          <div class="project-title reveal">
            <p class="mono">${film.year} / ${film.status}</p>
            <h1>${film.title}</h1>
            <p class="collab">${film.collaborators}</p>
          </div>
          <figure>${img(film.image, film.imageAlt)}</figure>
        </section>
        <section class="project-body">
          <aside class="project-meta"><dl>${metaRows(film)}</dl></aside>
          <article class="project-text reveal">
            <p class="logline">${film.logline}</p>
            <p>${film.synopsis}</p>
            <h2>Selected recognition</h2>
            <ul>${(film.recognition || []).map((item) => `<li>${item}</li>`).join("")}</ul>
            ${film.festivals ? `<h2>Selected festivals</h2><ul>${film.festivals.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
            <div class="actions">${film.links.map((item) => `<a class="button" href="${link(item.href)}">${item.label}</a>`).join("")}</div>
          </article>
        </section>
        ${film.gallery ? `<section class="gallery section-pad">${film.gallery.map((src, i) => img(src, `${film.title} still ${i + 1}`)).join("")}</section>` : ""}
        <nav class="next-film" aria-label="Next film">${nextFilm(film)}</nav>
      </main>
      ${footer()}`;
  }

  function nextFilm(film) {
    const i = site.films.findIndex((item) => item.slug === film.slug);
    const next = site.films[(i + 1) % site.films.length];
    return `<a href="${link(`/films/${next.slug}/`)}"><span>Next film</span><strong>${next.title}</strong></a>`;
  }

  function research() {
    return `
      ${header()}
      <main class="page-main split-page">
        <section class="page-intro reveal">
          <p class="mono">Research & Teaching</p>
          <h1>Practice as inquiry.</h1>
          <p>${site.practice.research}</p>
        </section>
        <section class="list-section reveal">
          <h2>Teaching and workshops</h2>
          <ul>${site.practice.teaching.map((item) => `<li>${item}</li>`).join("")}</ul>
        </section>
      </main>
      ${footer()}`;
  }

  function curation() {
    return `
      ${header()}
      <main class="page-main split-page">
        <section class="page-intro reveal">
          <p class="mono">Curation & Initiatives</p>
          <h1>Platforms for Arab and African cinema.</h1>
          <p>${site.practice.initiatives}</p>
        </section>
        <section class="list-section reveal">
          <h2>Selected activity</h2>
          <ul>${site.practice.curation.map((item) => `<li>${item}</li>`).join("")}</ul>
        </section>
      </main>
      ${footer()}`;
  }

  function about() {
    return `
      ${header()}
      <main class="page-main about-page">
        <section class="about-grid reveal">
          <figure>${img(site.director.portrait, site.director.portraitAlt)}<figcaption>Photo: Doreen Schwarz</figcaption></figure>
          <div>
            <p class="mono">About</p>
            <h1>${site.director.name}</h1>
            <p class="lead">${site.director.secondary}</p>
            <p>${site.director.currentRole}.</p>
          </div>
        </section>
        <section class="bio-blocks section-pad reveal">
          <article><h2>50 words</h2><p>Marouan Omara is an Egyptian filmmaker and educator working across hybrid documentary, speculative fiction and collaborative practice.</p></article>
          <article><h2>120 words</h2><p>Marouan Omara is an Egyptian filmmaker and educator whose work explores memory, absence and the politics of visibility. His films include Dreamaway, CROP, Azziara / The Visit and One Plus One Makes a Pharaoh's Chocolate Cake. Alongside filmmaking, he teaches, curates and supports platforms for Arab and African cinema.</p></article>
          <article><h2>Resources to complete</h2><p>Current CV, approved 250-word bio, downloadable portrait, press kit links and representation contacts should be added before launch.</p></article>
        </section>
      </main>
      ${footer()}`;
  }

  function contact() {
    return `
      ${header()}
      <main class="page-main contact-page">
        <section class="page-intro reveal">
          <p class="mono">Contact</p>
          <h1>For projects, screeners, teaching and press.</h1>
          <p>Use the relevant route below. Direct email, representation and distribution contacts need final confirmation before launch.</p>
        </section>
        <section class="contact-routes reveal">
          ${["Production / development", "Festival / screener", "Teaching / workshop", "Press / resources"].map((item) => `<article><h2>${item}</h2><p>Contact detail to be confirmed.</p></article>`).join("")}
        </section>
      </main>
      ${footer()}`;
  }

  const renderers = { home, films, film: filmPage, research, curation, about, contact };
  $("#app").innerHTML = (renderers[page] || home)();

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".nav-toggle");
    if (toggle) {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("nav-open", !open);
    }
    const view = event.target.closest("[data-view]");
    if (view) {
      const mode = view.dataset.view;
      $("[data-films-grid]").hidden = mode !== "grid";
      $("[data-films-index]").hidden = mode !== "index";
      document.querySelectorAll("[data-view]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.view === mode));
      });
    }
  });

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
