const data = window.PORTFOLIO;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
// Each language page loads its own content file before this renderer.

// Keep the editable content tied to the originals. New photos also work before
// their WebP variants have been generated.
function imageAttributes(source, sizes, revision) {
  const variants = window.IMAGE_VARIANTS?.[source];
  const suffix = revision ? `?v=${encodeURIComponent(revision)}` : "";
  if (!variants) return `src="${source}${suffix}"`;

  const first = variants[0];
  const attrs = `src="${first.src}${suffix}" width="${first.width}" height="${first.height}" decoding="async"`;
  if (variants.length === 1) return attrs;
  const srcset = variants.map(image => `${encodeURI(image.src)}${suffix} ${image.width}w`).join(", ");
  return `${attrs} srcset="${srcset}" sizes="${sizes}"`;
}

function videoPoster(source) {
  const variants = window.IMAGE_VARIANTS?.[source];
  if (!variants) return source;
  return (variants.find(image => image.width >= 960) || variants.at(-1)).src;
}

function renderActivityPosts(activities) {
  return activities.map((activity, index) => {
    const images = activity.images || [activity.image];
    const title = activity.title;
    const category = activity.category;
    const tag = activity.tag || activity.meta || category;
    const summary = activity.summary || activity.subtitle;
    return `
      <article class="activity-post" data-activity="${index}" tabindex="0">
        <div class="activity-post-head">
          <div>
            <p>${category}</p>
            <h3>${title}</h3>
          </div>
          <span>${String(index + 1).padStart(2, "0")}</span>
        </div>
        <div class="activity-carousel${activity.imageFit === "contain" ? " activity-carousel-contain" : ""}" data-slide="0" aria-label="${title}">
          <div class="activity-slides">
            ${images.map((image, imageIndex) => `
              <img ${imageAttributes(image, "(max-width: 600px) 86vw, (max-width: 850px) 430px, 460px")} alt="${title} ${data.ui.photo} ${imageIndex + 1}" loading="lazy">
            `).join("")}
          </div>
          ${images.length > 1 ? `
            <button class="activity-slide-control prev" type="button" aria-label="${data.ui.previousPhoto}">‹</button>
            <button class="activity-slide-control next" type="button" aria-label="${data.ui.nextPhoto}">›</button>
            <span class="activity-slide-count">1 / ${images.length}</span>
            <div class="activity-dots">
              ${images.map((_, dotIndex) => `<span class="${dotIndex === 0 ? "active" : ""}"></span>`).join("")}
            </div>
          ` : ""}
        </div>
        <div class="activity-post-body">
          <div class="activity-meta-row">
            <span>${tag}</span>
            ${activity.date ? `<time>${activity.date}</time>` : ""}
          </div>
          <p>${summary}</p>
        </div>
      </article>
    `;
  }).join("");
}

function renderContent() {
  $("#partner-count").textContent = `${data.partners.length}+`;
  $(".about-partners").innerHTML = data.partners.map(partner => `
    <li title="${partner.name}" style="--partner-logo-scale: ${partner.logoScale || 1}">
      <img ${imageAttributes(partner.image, "96px")} alt="${partner.name}" loading="lazy">
    </li>
  `).join("");

  $("#skill-groups").innerHTML = Object.entries(data.skills).map(([title, skills]) => `
    <div class="skill-group"><h3>${title}</h3><div>${skills.map(skill => `<span>${skill}</span>`).join("")}</div></div>
  `).join("");

  $("#experience-list").innerHTML = data.experience.map(item => `
    <article class="timeline-item reveal">
      <p>${item.period}</p>
      <div><img ${imageAttributes(item.logo, "72px")} alt="" loading="lazy"><h3>${item.role}</h3><h4>${item.company}</h4><p>${item.detail}</p></div>
    </article>
  `).join("");

  $("#education-list").innerHTML = data.education.map(item => `
    <article class="education-card reveal">
      ${item.badge ? `<img class="education-badge" ${imageAttributes(item.badge, "72px")} alt="${item.school} badge" loading="lazy">` : ""}
      <div class="education-copy">
        <p>${item.period}</p>
        <h3>${item.degree}</h3>
        <h4>${item.school}</h4>
        <span>${item.note}</span>
      </div>
    </article>
  `).join("");

  renderProjects();

  $("#activity-list").innerHTML = renderActivityPosts(data.activities);

  const extraActivityList = $("#activity-list-extra");
  if (extraActivityList) {
    extraActivityList.innerHTML = renderActivityPosts(data.activityExtra || data.activities);
  }

  setupActivityCarousels();

  $("#honor-list").innerHTML = data.honors.map(([year, award, event], index) => `
    <li class="reveal"><span>${String(index + 1).padStart(2, "0")}</span><time>${year}</time><strong>${award}</strong><p>${event}</p></li>
  `).join("");

  renderMarquees();
}

function renderMarquees() {
  const partnerTemplate = data.partners.map(partner => `
    <article class="partner-item" style="--partner-logo-scale: ${partner.logoScale || 1}">
      <div class="partner-logo"><img ${imageAttributes(partner.image, "(max-width: 600px) 174px, 224px")} alt="${partner.name}" loading="lazy"></div>
      <p>${partner.name}</p>
    </article>
  `).join("");

  const certificateTemplate = (duplicate = false) => data.certificates.map(certificate => `
    <article class="certificate-item ${certificate.display === "document" ? "certificate-document" : ""}">
      <a class="certificate-image" href="${certificate.image}" target="_blank" rel="noopener"${duplicate ? ' tabindex="-1"' : ""}>
        <img ${imageAttributes(certificate.image, "(max-width: 600px) 290px, 360px", certificate.revision)} alt="${certificate.title}" loading="lazy">
      </a>
      <div><h4>${certificate.title}</h4><p>${certificate.subtitle}</p></div>
    </article>
  `).join("");

  const partnerItems = partnerTemplate.repeat(Math.max(1, Math.ceil(5 / data.partners.length)));
  const certificateRepeat = Math.max(1, Math.ceil(4 / data.certificates.length));
  const certificateItems = certificateTemplate().repeat(certificateRepeat);
  const duplicateCertificateItems = certificateTemplate(true).repeat(certificateRepeat);

  // Two identical groups create a continuous loop without a visible jump.
  $("#partner-track").innerHTML = `
    <div class="marquee-group">${partnerItems}</div>
    <div class="marquee-group" aria-hidden="true">${partnerItems}</div>
  `;
  $("#certificate-track").innerHTML = `
    <div class="marquee-group">${certificateItems}</div>
    <div class="marquee-group" aria-hidden="true">${duplicateCertificateItems}</div>
  `;
}

function setupMarquee(rail) {
  const track = $(".marquee-track", rail);
  let drag;
  let dragged = false;

  function moveBy(pixels) {
    const animation = track.getAnimations().find(a => a.animationName === "marquee-scroll");
    if (!animation) {
      // Reduced motion uses native horizontal scrolling.
      const before = rail.scrollLeft;
      rail.scrollLeft += pixels;
      return rail.scrollLeft !== before;
    }
    // Scrub the existing animation so it resumes from the selected position.
    const { duration, direction } = animation.effect.getTiming();
    const distance = track.firstElementChild.offsetWidth;
    if (!distance) return false;
    const delta = pixels / distance * duration * (direction === "reverse" ? -1 : 1);
    animation.currentTime = ((animation.currentTime + delta) % duration + duration) % duration;
    return true;
  }

  rail.addEventListener("wheel", event => {
    if (event.ctrlKey || event.metaKey || !event.cancelable) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1;
    if (delta && moveBy(delta * unit)) event.preventDefault();
  }, { passive: false });

  rail.addEventListener("dragstart", event => event.preventDefault());
  rail.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged = false;
    drag = { id: event.pointerId, x: event.clientX };
    event.target.setPointerCapture(event.pointerId);
  });
  rail.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const delta = drag.x - event.clientX;
    if (!dragged && Math.abs(delta) < 5) return;
    dragged = true;
    rail.classList.add("dragging");
    moveBy(delta);
    drag.x = event.clientX;
  });
  rail.addEventListener("lostpointercapture", event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    rail.classList.remove("dragging");
  });
  rail.addEventListener("click", event => {
    if (dragged && event.detail) event.preventDefault();
  });
}

function renderProjects(filter = "All") {
  const projects = filter === "All" ? data.projects : data.projects.filter(project => project.category === filter);
  $("#project-list").innerHTML = projects.map(project => `
    <button class="project-card reveal" type="button" data-project="${project.number}" aria-label="${data.ui.viewProject} ${project.title} ${data.ui.details}">
      <div class="project-photo"><span class="project-number">${project.number}</span><img ${imageAttributes(project.image, "(max-width: 600px) calc(100vw - 32px), (max-width: 850px) 328px, min(50vw - 36px, 578px)")} alt="" loading="lazy"></div>
      <div class="project-meta"><p>${project.category}</p><span>${data.ui.viewDetails}</span></div>
      <h3>${project.title}</h3><p class="project-subtitle">${project.subtitle}</p>
      <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    </button>
  `).join("");
  observeReveals();
}

function observeReveals() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $$(".reveal").forEach(element => element.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal:not(.visible)").forEach(element => observer.observe(element));
}

function updateActivitySlide(carousel, next) {
  const slides = $(".activity-slides", carousel);
  if (!slides) return;
  const images = $$("img", slides);
  if (images.length <= 1) return;

  const index = (next + images.length) % images.length;
  carousel.dataset.slide = String(index);
  slides.style.transform = `translateX(${-100 * index}%)`;
  const count = $(".activity-slide-count", carousel);
  if (count) count.textContent = `${index + 1} / ${images.length}`;
  $$(".activity-dots span", carousel).forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
}

function setupActivityCarousels() {
  $$(".activity-carousel").forEach(carousel => {
    if (carousel.dataset.controlsReady === "true") return;
    carousel.dataset.controlsReady = "true";

    $(".prev", carousel)?.addEventListener("click", event => {
      event.stopPropagation();
      updateActivitySlide(carousel, Number(carousel.dataset.slide || 0) - 1);
    });
    $(".next", carousel)?.addEventListener("click", event => {
      event.stopPropagation();
      updateActivitySlide(carousel, Number(carousel.dataset.slide || 0) + 1);
    });

    let startX = 0;
    let isSwiping = false;
    carousel.addEventListener("pointerdown", event => {
      if (event.target.closest(".activity-slide-control") || (event.pointerType === "mouse" && event.button !== 0)) return;
      isSwiping = true;
      startX = event.clientX;
      carousel.setPointerCapture(event.pointerId);
    });
    carousel.addEventListener("pointerup", event => {
      if (!isSwiping) return;
      isSwiping = false;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 35) {
        updateActivitySlide(carousel, Number(carousel.dataset.slide || 0) + (delta < 0 ? 1 : -1));
      }
      if (carousel.hasPointerCapture(event.pointerId)) carousel.releasePointerCapture(event.pointerId);
    });
    carousel.addEventListener("pointercancel", event => {
      isSwiping = false;
      if (carousel.hasPointerCapture(event.pointerId)) carousel.releasePointerCapture(event.pointerId);
    });
  });
}

function setupActivityDrag() {
  const rails = $$(".activity-rail");
  if (!rails.length) return;

  rails.forEach(rail => {

  let isDragging = false;
  let hasDragged = false;
  let startX = 0;
  let startScrollLeft = 0;

  rail.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest(".activity-carousel")) return;
    isDragging = true;
    hasDragged = false;
    startX = event.clientX;
    startScrollLeft = rail.scrollLeft;
    rail.classList.add("dragging");
    rail.setPointerCapture(event.pointerId);
  });

  rail.addEventListener("pointermove", event => {
    if (!isDragging) return;
    event.preventDefault();
    hasDragged = Math.abs(event.clientX - startX) > 5;
    rail.scrollLeft = startScrollLeft - (event.clientX - startX);
  });

  const stopDragging = event => {
    if (!isDragging) return;
    isDragging = false;
    rail.classList.remove("dragging");
    if (rail.hasPointerCapture(event.pointerId)) {
      rail.releasePointerCapture(event.pointerId);
    }
  };

  rail.addEventListener("pointerup", stopDragging);
  rail.addEventListener("pointercancel", stopDragging);
  rail.addEventListener("pointerleave", stopDragging);
  rail.addEventListener("touchstart", event => {
    if (event.target.closest(".activity-carousel")) return;
    hasDragged = false;
    startX = event.touches[0].clientX;
  }, { passive: true });
  rail.addEventListener("touchmove", event => {
    if (event.target.closest(".activity-carousel")) return;
    hasDragged = Math.abs(event.touches[0].clientX - startX) > 8;
  }, { passive: true });

  });
}

function setupFeaturedVideo() {
  const preview = $(".video-preview");
  if (!preview) return;

  const thumbnail = $("img", preview);
  if (thumbnail) {
    thumbnail.addEventListener("error", () => {
      if (!thumbnail.src.includes("hqdefault.jpg")) {
        thumbnail.src = `https://img.youtube.com/vi/${preview.dataset.youtubeId}/hqdefault.jpg`;
      }
    }, { once: true });
  }

  preview.addEventListener("click", () => {
    const videoId = preview.dataset.youtubeId;
    if (!videoId) return;

    const iframe = document.createElement("iframe");
    const embed = new URL(`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`);
    const link = $(".video-link", preview.closest(".activity-video"));
    const start = link && new URL(link.href).searchParams.get("t");
    if (start) embed.searchParams.set("start", start);
    iframe.src = embed.href;
    iframe.title = "YouTube video player";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    iframe.className = "video-embed";

    preview.replaceWith(iframe);
  });
}

function openProject(number) {
  const project = data.projects.find(item => item.number === number);
  if (!project) return;
  const focus = project.coverFocus;
  const cover = imageAttributes(project.image, focus
    ? "(max-width: 600px) 160vw, min(125vw, 1024px)"
    : "(max-width: 600px) calc(100vw - 56px), min(100vw - 132px, 820px)");
  const dialog = $("#project-dialog");
  $("#dialog-content").innerHTML = `
    <div class="project-overview">
      <p class="eyebrow">${project.number} / ${project.category}</p>
      <h2>${project.title}</h2><p class="dialog-subtitle">${project.subtitle}</p>
      ${focus ? `
        <div class="project-cover project-cover-focused">
          <img ${cover} alt="${project.title}" style="height: ${focus.zoom * 100}%; translate: -${focus.x}% -${focus.y}%">
        </div>
      ` : `<img class="project-cover${project.imageFit === "contain" ? " project-cover-contain" : ""}" ${cover} alt="${project.title}">`}
      <ul>${project.facts.map(fact => `<li>${fact}</li>`).join("")}</ul>
      <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      ${project.links?.length ? `
        <div class="project-links">
          ${project.links.map(link => `<a href="${link.href}" target="_blank" rel="noopener">${link.label} ↗</a>`).join("")}
        </div>
      ` : ""}
    </div>
    ${project.story?.length ? `
      <div class="project-story">
        <div class="story-divider"><span>${data.ui.projectStory}</span><span>${data.ui.scrollExplore}</span></div>
        ${project.story.map(renderStoryBlock).join("")}
      </div>
    ` : ""}
  `;
  dialog.showModal();
  requestAnimationFrame(() => {
    dialog.scrollTop = 0;
    $("#dialog-content").scrollTop = 0;
  });
}

function renderStoryBlock(block) {
  if (block.type === "text") {
    return `
      <section class="story-text">
        ${block.label ? `<p class="story-label">${block.label}</p>` : ""}
        <h3>${block.title}</h3>
        ${block.body.map(paragraph => `<p>${paragraph}</p>`).join("")}
      </section>
    `;
  }

  if (block.type === "image") {
    return `
      <figure class="story-media story-image">
        <img ${imageAttributes(block.src, "(max-width: 600px) calc(100vw - 16px), min(100vw - 32px, 920px)")} alt="${block.alt || ""}" loading="lazy">
        ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
      </figure>
    `;
  }

  if (block.type === "gallery") {
    return `
      <div class="story-gallery">
        ${block.items.map(item => `<img ${imageAttributes(item.src, "(max-width: 600px) calc(100vw - 16px), min(50vw - 17px, 459px)")} alt="${item.alt || ""}" loading="lazy">`).join("")}
      </div>
    `;
  }

  if (block.type === "video") {
    const isMov = block.src.toLowerCase().endsWith(".mov");
    return `
      <figure class="story-media story-video">
        <video controls playsinline preload="metadata" ${block.poster ? `poster="${videoPoster(block.poster)}"` : ""}>
          ${isMov ? `
            <source src="${block.src}" type="video/mp4">
            <source src="${block.src}" type="video/quicktime">
          ` : `<source src="${block.src}" type="video/mp4">`}
          ${data.ui.unsupportedVideo} <a href="${block.src}">${data.ui.openVideo}</a>
        </video>
        ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
      </figure>
    `;
  }

  return "";
}

function setupInteractions() {
  const menuButton = $(".menu-button");
  const nav = $("#primary-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  $$(".brand, nav a").forEach(link => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }));

  $("#project-list").addEventListener("click", event => {
    const card = event.target.closest("[data-project]");
    if (card) openProject(card.dataset.project);
  });

  const dialog = $("#project-dialog");
  $(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialog.scrollTop = 0;
    $("#dialog-content").scrollTop = 0;
  });
  setupActivityDrag();
  $$(".marquee").forEach(setupMarquee);
  setupFeaturedVideo();

  const topButton = $(".to-top");
  addEventListener("scroll", () => {
    $(".site-header").classList.toggle("scrolled", scrollY > 30);
    topButton.classList.toggle("visible", scrollY > 650);
  }, { passive: true });
  topButton.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  const sections = $$("main section[id]");
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$("nav a").forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -60%" });
  sections.forEach(section => navObserver.observe(section));
}

renderContent();
setupInteractions();
observeReveals();
$("#year").textContent = new Date().getFullYear();
