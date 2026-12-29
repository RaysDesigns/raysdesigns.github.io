/* =========================================================
   RAYMOND KENNY — INTERACTIONS
   ========================================================= */

function initNav() {
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setOpen(menu.hidden));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initFilters() {
  const filters = [...document.querySelectorAll(".filter")];
  if (!filters.length) return;
  const cards = [...document.querySelectorAll("[data-category]")];

  const apply = (value) => {
    filters.forEach((f) => f.setAttribute("aria-pressed", String(f.dataset.filter === value)));
    cards.forEach((card) => {
      card.hidden = value !== "all" && !card.dataset.category.split(" ").includes(value);
    });
  };

  filters.forEach((f) => {
    f.addEventListener("click", () => {
      const value = f.dataset.filter;
      apply(value);
      history.replaceState(null, "", value === "all" ? location.pathname : `#${value}`);
    });
  });

  const fromHash = () => {
    const value = location.hash.slice(1);
    if (filters.some((f) => f.dataset.filter === value)) apply(value);
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();
}

function initScrollers() {
  document.querySelectorAll("[data-scroller]").forEach((root) => {
    const track = root.querySelector(".scroller");
    const prev = root.querySelector("[data-prev]");
    const next = root.querySelector("[data-next]");
    if (!track || !prev || !next) return;

    const update = () => {
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    const step = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" });

    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  });
}

function initLightbox() {
  const frames = document.querySelectorAll(".gallery__frame");
  if (!frames.length) return;

  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `
    <button type="button" class="icon-btn lightbox__close" aria-label="Close">×</button>
    <button type="button" class="icon-btn lightbox__prev" aria-label="Previous image">←</button>
    <button type="button" class="icon-btn lightbox__next" aria-label="Next image">→</button>
    <figure><img alt="" /><figcaption></figcaption></figure>`;
  document.body.appendChild(box);

  const img = box.querySelector("img");
  const caption = box.querySelector("figcaption");
  const prev = box.querySelector(".lightbox__prev");
  const next = box.querySelector(".lightbox__next");
  let items = [];
  let index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const src = items[index].querySelector("img");
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    caption.textContent = src.alt;
    prev.hidden = next.hidden = items.length < 2;
  };

  frames.forEach((frame) => {
    frame.addEventListener("click", () => {
      const group = frame.closest(".gallery, .scroller");
      items = group ? [...group.querySelectorAll(".gallery__frame")] : [frame];
      show(items.indexOf(frame));
      box.showModal();
      document.body.classList.add("lightbox-open");
    });
  });

  box.querySelector(".lightbox__close").addEventListener("click", () => box.close());
  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  box.addEventListener("click", (e) => {
    if (e.target === box) box.close();
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  box.addEventListener("close", () => document.body.classList.remove("lightbox-open"));
}

function initInstagramPhones() {
  const screens = [...document.querySelectorAll(".ig-phone__screen")];
  if (!screens.length) return;
  const nativeWidth = 540;
  const supportsZoom = CSS.supports("zoom", "1");

  const fit = () => {
    screens.forEach((screen) => {
      const wrap = screen.querySelector(".ig-phone__fit");
      if (!wrap || !screen.clientWidth) return;
      const scale = screen.clientWidth / nativeWidth;
      if (supportsZoom) {
        wrap.style.zoom = String(scale);
      } else {
        wrap.style.transform = `scale(${scale})`;
        wrap.style.marginBottom = `${wrap.scrollHeight * (scale - 1)}px`;
      }
    });
  };

  screens.forEach((screen) => {
    new MutationObserver(fit).observe(screen, { childList: true, subtree: true });
  });
  window.addEventListener("resize", fit, { passive: true });
  window.addEventListener("load", fit);
  fit();
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initFilters();
  initScrollers();
  initLightbox();
  initInstagramPhones();
});
