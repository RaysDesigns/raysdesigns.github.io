/* =========================================================
   RAYMOND KENNY — INTERACTIONS
   Pure ES module, no build step required.
   ========================================================= */

/* ---------- Loader ---------- */
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  if (!loader) {
    startHero();
    return;
  }
  setTimeout(() => {
    loader.classList.add("hidden");
    startHero();
  }, 650);
});

/* ---------- Smooth scroll (Lenis) ---------- */
let lenis;
function initLenis() {
  if (typeof Lenis === "undefined") return;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
    prevent: (node) => Boolean(node.closest("[data-lenis-prevent], .ig-phone__screen")),
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  if (typeof ScrollTrigger !== "undefined") {
    lenis.on("scroll", ScrollTrigger.update);
    if (typeof gsap !== "undefined") {
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }
}

/* Custom cursor removed — using native cursor. */

/* ---------- Navbar ---------- */
function setNavHeight() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  document.documentElement.style.setProperty(
    "--nav-height",
    `${nav.getBoundingClientRect().height}px`
  );
}

function initNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    setNavHeight();
  };
  onScroll();
  setNavHeight();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", setNavHeight, { passive: true });
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(setNavHeight).observe(nav);
  }

  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector(".menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        document.body.style.overflow = "";
      })
    );
  }
}

/* ---------- Reveals on scroll ---------- */
function initReveals() {
  const els = document.querySelectorAll(".reveal, .split-line");
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Hero entry animation ---------- */
function startHero() {
  const lines = document.querySelectorAll(".hero .split-line");
  lines.forEach((l, i) => {
    setTimeout(() => l.classList.add("in"), 150 + i * 110);
  });
  const reveals = document.querySelectorAll(".hero .reveal");
  reveals.forEach((r, i) => {
    setTimeout(() => r.classList.add("in"), 500 + i * 150);
  });
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic) || 0.35;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------- Parallax with mouse on hero ---------- */
function initHeroParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const gradient = hero.querySelector(".hero__gradient");
  if (!gradient) return;
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gradient.style.transform = `translate3d(${x * 30}px, ${y * 30}px, 0)`;
  });
}

/* ---------- Work-page sticky tabs ---------- */
function initWorkTabs() {
  const tabs = document.querySelectorAll(".work-tab");
  if (!tabs.length) return;

  const workTabs = document.querySelector(".work-tabs");
  const nav = document.querySelector(".nav");

  if (workTabs && nav) {
    const updateStuck = () => {
      const navH = nav.getBoundingClientRect().height;
      workTabs.classList.toggle("is-stuck", workTabs.getBoundingClientRect().top <= navH + 0.5);
    };
    updateStuck();
    window.addEventListener("scroll", updateStuck, { passive: true });
    window.addEventListener("resize", updateStuck, { passive: true });
  }

  const getTabsScrollOffset = () => {
    const navH =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--nav-height")
      ) || 68;
    const tabsH = workTabs?.offsetHeight || 48;
    return -(navH + tabsH + 8);
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      const id = tab.getAttribute("href")?.replace("#", "");
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = getTabsScrollOffset();
      if (lenis) lenis.scrollTo(target, { offset });
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const sections = Array.from(tabs)
    .map((t) => document.getElementById(t.getAttribute("href").replace("#", "")))
    .filter(Boolean);

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          tabs.forEach((t) => t.classList.remove("active"));
          const matching = document.querySelector(
            `.work-tab[href="#${e.target.id}"]`
          );
          if (matching) matching.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((s) => obs.observe(s));
}

/* ---------- 3D tilt on featured cards ---------- */
function initTilt() {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    el.style.transformStyle = "preserve-3d";
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1200px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------- Marquee duplicator ---------- */
function initMarquee() {
  document.querySelectorAll(".marquee__track").forEach((track) => {
    track.innerHTML = track.innerHTML + track.innerHTML;
  });
}

/* ---------- Lightbox (portfolio work images) ---------- */
const LIGHTBOX_CONTAINERS =
  ".mosaic, .system-shelf, .kit-stack, .photo-slide, .case-fullbleed, .editorial__visual, .motion-tile, .project-card__media, .print-flip, [data-lightbox-group]";

const LIGHTBOX_EXCLUDE =
  ".case-hero, .hero, .placeholder-card, .nav, .menu, .footer, .video-embed, .about-portrait";

function isLightboxImage(img) {
  if (!(img instanceof HTMLImageElement) || !img.src) return false;
  if (img.closest(LIGHTBOX_EXCLUDE)) return false;
  if (img.hasAttribute("data-no-lightbox")) return false;
  if (img.hasAttribute("data-lightbox")) return true;
  return Boolean(img.closest(LIGHTBOX_CONTAINERS));
}

function getLightboxGallery(img) {
  const deck = img.closest("[data-flyer-deck]");
  if (deck) {
    return [...deck.querySelectorAll(".flyer-sheet img")].filter((el) => el.src);
  }
  const kit = img.closest("[data-kit-stack]");
  if (kit) {
    return [...kit.querySelectorAll(".kit-stack__item img")].filter((el) => el.src);
  }
  const photoSlide = img.closest("[data-photo-slide]");
  if (photoSlide) {
    return [...photoSlide.querySelectorAll(".photo-slide__item img")].filter((el) => el.src);
  }
  const phoneCarousel = img.closest("[data-phone-carousel]");
  if (phoneCarousel) {
    return [...phoneCarousel.querySelectorAll(".phone-carousel__slide img")].filter((el) => el.src);
  }
  const carousel = img.closest("[data-box-carousel]");
  if (carousel) {
    return [...carousel.querySelectorAll(".box-carousel__item img")].filter((el) => el.src);
  }
  const printFlip = img.closest("[data-print-flip]");
  if (printFlip) {
    return [...printFlip.querySelectorAll(".print-flip__face img")].filter((el) => el.src);
  }
  const group = img.closest("[data-lightbox-group]") || img.closest(LIGHTBOX_CONTAINERS);
  if (!group) return [img];
  if (group.matches(".case-fullbleed, .editorial__visual, .project-card__media")) {
    return [img];
  }
  return [...group.querySelectorAll("img")].filter(isLightboxImage);
}

function initLightbox() {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.innerHTML = `
    <div class="lightbox__backdrop" data-lightbox-close></div>
    <button type="button" class="lightbox__close" aria-label="Close" data-lightbox-close>×</button>
    <button type="button" class="lightbox__prev" aria-label="Previous image">‹</button>
    <button type="button" class="lightbox__next" aria-label="Next image">›</button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" src="" alt="" />
      <figcaption class="lightbox__caption"></figcaption>
    </figure>
  `;
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector(".lightbox__img");
  const lbCaption = lightbox.querySelector(".lightbox__caption");
  const btnPrev = lightbox.querySelector(".lightbox__prev");
  const btnNext = lightbox.querySelector(".lightbox__next");
  let gallery = [];
  let index = 0;
  let lastFocus = null;

  const showSlide = (i) => {
    index = (i + gallery.length) % gallery.length;
    const slide = gallery[index];
    lbImg.src = slide.currentSrc || slide.src;
    lbImg.alt = slide.alt || "";
    const caption = slide.getAttribute("data-lightbox-caption") || slide.alt || "";
    lbCaption.textContent = caption;
    lbCaption.hidden = !caption;
    btnPrev.hidden = gallery.length < 2;
    btnNext.hidden = gallery.length < 2;
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lbImg.removeAttribute("src");
    if (lenis?.start) lenis.start();
    lastFocus?.focus();
  };

  const openLightbox = (img) => {
    gallery = getLightboxGallery(img);
    index = Math.max(0, gallery.indexOf(img));
    lastFocus = document.activeElement;
    showSlide(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    if (lenis?.stop) lenis.stop();
    lightbox.querySelector(".lightbox__close").focus();
  };

  lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  btnPrev.addEventListener("click", () => showSlide(index - 1));
  btnNext.addEventListener("click", () => showSlide(index + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(index - 1);
    if (e.key === "ArrowRight") showSlide(index + 1);
  });

  document.addEventListener("click", (e) => {
    const img = e.target.closest("img");
    if (!img || !isLightboxImage(img)) return;

    const sheet = img.closest(".flyer-sheet");
    if (sheet) {
      if (sheet.closest("[data-flyer-done]")) return;
      const pile = sheet.parentElement;
      if (pile?.hasAttribute("data-flyer-stack") && sheet !== pile.querySelector(".flyer-sheet")) {
        return;
      }
    }

    const boxItem = img.closest(".box-carousel__item");
    if (boxItem && boxItem.getAttribute("data-slot") !== "0") {
      return;
    }

    const kitItem = img.closest(".kit-stack__item");
    if (kitItem && !kitItem.classList.contains("is-active")) {
      return;
    }

    const photoItem = img.closest(".photo-slide__item");
    if (photoItem && !photoItem.classList.contains("is-active")) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    openLightbox(img);
  });
}

/* ---------- Active nav highlight ---------- */
function setActiveNav() {
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav__links a, .menu a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
  });
}

/* ---------- Instagram phone embeds ---------- */
function initInstagramPhones() {
  const screens = document.querySelectorAll(".ig-phone__screen");
  if (!screens.length) return;

  /* Instagram captioned embeds render correctly at 540px */
  const NATIVE_W = 540;
  const supportsZoom = typeof CSS !== "undefined" && CSS.supports("zoom", "1");
  let ticking = false;

  const screenWidth = (screen) => {
    const phone = screen.closest(".ig-phone");
    if (!phone) return screen.clientWidth;
    const styles = getComputedStyle(phone);
    const padX =
      (parseFloat(styles.paddingLeft) || 0) +
      (parseFloat(styles.paddingRight) || 0);
    return Math.max(0, phone.clientWidth - padX);
  };

  const lockNativeWidth = (wrap) => {
    wrap.style.width = `${NATIVE_W}px`;
    wrap.querySelectorAll("iframe, .instagram-media").forEach((el) => {
      el.style.setProperty("width", `${NATIVE_W}px`, "important");
      el.style.setProperty("min-width", `${NATIVE_W}px`, "important");
      el.style.setProperty("max-width", `${NATIVE_W}px`, "important");
      if (el.tagName === "IFRAME") {
        el.setAttribute("width", String(NATIVE_W));
      }
    });
  };

  const fitAll = () => {
    const widths = [...screens].map(screenWidth).filter((w) => w > 0);
    if (!widths.length) return;
    const frameW = Math.min(...widths);
    const scale = frameW / NATIVE_W;

    screens.forEach((screen) => {
      const wrap = screen.querySelector(".ig-phone__fit");
      if (!wrap) return;

      lockNativeWidth(wrap);

      if (supportsZoom) {
        wrap.style.transform = "";
        wrap.style.marginBottom = "";
        wrap.style.zoom = String(scale);
        return;
      }

      /* Firefox fallback */
      wrap.style.zoom = "";
      wrap.style.transformOrigin = "top left";
      wrap.style.transform = `scale(${scale})`;
      wrap.style.marginBottom = `${wrap.scrollHeight * (scale - 1)}px`;
    });
  };

  const scheduleFit = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      fitAll();
    });
  };

  screens.forEach((screen) => {
    const observer = new MutationObserver(() => {
      scheduleFit();
      if (screen.querySelector("iframe")) observer.disconnect();
    });
    observer.observe(screen, { childList: true, subtree: true });

    const phone = screen.closest(".ig-phone");
    if (typeof ResizeObserver !== "undefined" && phone) {
      new ResizeObserver(scheduleFit).observe(phone);
    }

    screen.addEventListener(
      "wheel",
      (event) => {
        event.stopPropagation();
      },
      { passive: true }
    );
  });

  window.addEventListener("resize", scheduleFit, { passive: true });
  window.addEventListener("load", fitAll);

  if (window.instgrm?.Embeds?.process) window.instgrm.Embeds.process();
  fitAll();
  [300, 800, 1600, 3200].forEach((ms) => setTimeout(fitAll, ms));
}

/* ---------- Flyer paper stack ---------- */
function initFlyerDecks() {
  const decks = document.querySelectorAll("[data-flyer-deck]");
  if (!decks.length) return;

  decks.forEach((deck) => {
    const stack = deck.querySelector("[data-flyer-stack]");
    const done = deck.querySelector("[data-flyer-done]");
    const prevBtn = deck.querySelector("[data-flyer-prev]");
    const nextBtn = deck.querySelector("[data-flyer-next]");
    const countEl = deck.querySelector("[data-flyer-count]");
    if (!stack || !done || !prevBtn || !nextBtn) return;

    const total = stack.querySelectorAll(".flyer-sheet").length;
    let busy = false;

    const syncTopClick = () => {
      [...stack.querySelectorAll(".flyer-sheet")].forEach((sheet, i) => {
        const img = sheet.querySelector("img");
        if (!img) return;
        if (i === 0) {
          sheet.classList.add("is-top");
          img.removeAttribute("data-no-lightbox");
          img.setAttribute("data-lightbox", "");
          img.classList.add("lightbox-trigger");
        } else {
          sheet.classList.remove("is-top");
          img.setAttribute("data-no-lightbox", "");
          img.removeAttribute("data-lightbox");
          img.classList.remove("lightbox-trigger");
        }
      });
      done.querySelectorAll("img").forEach((img) => {
        img.setAttribute("data-no-lightbox", "");
        img.removeAttribute("data-lightbox");
        img.classList.remove("lightbox-trigger");
      });
    };

    const restack = (pile, fromTop = true) => {
      const sheets = [...pile.querySelectorAll(".flyer-sheet")];
      const stackStep = 2;
      sheets.forEach((sheet, i) => {
        const depth = fromTop ? i : sheets.length - 1 - i;
        const x = Math.min(depth, 5) * stackStep;
        const y = Math.min(depth, 5) * stackStep;
        sheet.style.zIndex = String(sheets.length - depth);
        sheet.style.transform = `translate(${x}px, ${y}px)`;
        sheet.style.opacity = depth > 4 ? "0" : "1";
        sheet.classList.toggle("is-stack-face", depth === 0);
      });
      syncTopClick();
    };

    const updateUI = () => {
      const remaining = stack.querySelectorAll(".flyer-sheet").length;
      const viewed = done.querySelectorAll(".flyer-sheet").length;
      const current = Math.min(viewed + 1, total);
      if (countEl) countEl.textContent = `${current} / ${total}`;
      prevBtn.disabled = busy || viewed === 0;
      nextBtn.disabled = busy || remaining === 0;
      syncTopClick();
    };

    const waitTransition = (el) =>
      new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          el.removeEventListener("transitionend", onEnd);
          resolve();
        };
        const onEnd = (event) => {
          if (event.target !== el || event.propertyName !== "transform") return;
          finish();
        };
        el.addEventListener("transitionend", onEnd);
        setTimeout(finish, 780);
      });

    const settle = (sheet) => {
      sheet.classList.add("is-settling");
      sheet.classList.remove("is-lifting", "is-returning");
      sheet.style.transform = "";
      sheet.style.opacity = "";
      sheet.style.transformOrigin = "";
      restack(stack, true);
      restack(done, false);
      void sheet.offsetWidth;
      sheet.classList.remove("is-settling");
    };

    const pileDelta = () => {
      const stackRect = stack.getBoundingClientRect();
      const doneRect = done.getBoundingClientRect();
      const scale = doneRect.width / Math.max(stackRect.width, 1);
      return {
        dx: doneRect.left - stackRect.left,
        dy: doneRect.top - stackRect.top,
        scale,
      };
    };

    const goNext = async () => {
      const top = stack.querySelector(".flyer-sheet");
      if (!top || busy) return;
      busy = true;
      updateUI();

      const { dx, dy, scale } = pileDelta();
      top.classList.add("is-lifting");
      top.style.transformOrigin = "top left";
      top.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      await waitTransition(top);

      /* Lock size before reparenting so the downscale doesn’t pop */
      top.classList.add("is-settling");
      done.appendChild(top);
      settle(top);
      busy = false;
      updateUI();
    };

    const goPrev = async () => {
      const sheets = done.querySelectorAll(".flyer-sheet");
      const sheet = sheets[sheets.length - 1];
      if (!sheet || busy) return;
      busy = true;
      updateUI();

      const { dx, dy, scale } = pileDelta();
      stack.insertBefore(sheet, stack.firstChild);
      sheet.classList.add("is-returning", "is-settling");
      sheet.style.zIndex = "40";
      sheet.style.transformOrigin = "top left";
      sheet.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      void sheet.offsetWidth;
      sheet.classList.remove("is-settling");
      sheet.style.transform = "translate(0, 0) scale(1)";
      await waitTransition(sheet);

      settle(sheet);
      busy = false;
      updateUI();
    };

    restack(stack, true);
    restack(done, false);
    updateUI();

    nextBtn.addEventListener("click", goNext);
    prevBtn.addEventListener("click", goPrev);
  });
}

/* ---------- Sensor box carousel ---------- */
function initBoxCarousels() {
  const carousels = document.querySelectorAll("[data-box-carousel]");
  if (!carousels.length) return;

  carousels.forEach((root) => {
    const items = [...root.querySelectorAll(".box-carousel__item")];
    const prevBtn = root.querySelector("[data-box-prev]");
    const nextBtn = root.querySelector("[data-box-next]");
    const countEl = root.querySelector("[data-box-count]");
    if (!items.length || !prevBtn || !nextBtn) return;

    const total = items.length;
    let index = 0;

    const wrapOffset = (offset) => {
      let o = offset;
      while (o > Math.floor(total / 2)) o -= total;
      while (o < -Math.floor((total - 1) / 2)) o += total;
      return o;
    };

    const render = () => {
      items.forEach((item, i) => {
        const offset = wrapOffset(i - index);
        const abs = Math.abs(offset);
        const visible = abs <= 2;
        item.classList.toggle("is-visible", visible);
        item.classList.toggle("is-active", offset === 0);
        if (visible) {
          item.setAttribute("data-slot", String(offset));
          item.removeAttribute("data-no-lightbox");
        } else {
          item.removeAttribute("data-slot");
        }
        const img = item.querySelector("img");
        if (img) {
          if (offset === 0) {
            img.setAttribute("data-lightbox", "");
            img.removeAttribute("data-no-lightbox");
            img.classList.add("lightbox-trigger");
          } else {
            img.removeAttribute("data-lightbox");
            img.setAttribute("data-no-lightbox", "");
            img.classList.remove("lightbox-trigger");
          }
        }
      });
      if (countEl) countEl.textContent = `${index + 1} / ${total}`;
    };

    const go = (dir) => {
      index = (index + dir + total) % total;
      render();
    };

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));

    /* Tap side cards to bring them to center */
    items.forEach((item, i) => {
      item.addEventListener("click", (e) => {
        if (item.getAttribute("data-slot") === "0") return;
        if (!item.classList.contains("is-visible")) return;
        e.preventDefault();
        index = i;
        render();
      });
    });

    render();
  });
}

/* ---------- Service kit stack (fade + grow from back) ---------- */
function initKitStacks() {
  const stacks = document.querySelectorAll("[data-kit-stack]");
  if (!stacks.length) return;

  stacks.forEach((root) => {
    const items = [...root.querySelectorAll(".kit-stack__item")];
    const prevBtn = root.querySelector("[data-kit-prev]");
    const nextBtn = root.querySelector("[data-kit-next]");
    const countEl = root.querySelector("[data-kit-count]");
    if (items.length < 2 || !prevBtn || !nextBtn) return;

    const total = items.length;
    let index = 0;
    let busy = false;
    const DURATION = 800;

    const syncLightbox = () => {
      items.forEach((item, i) => {
        const img = item.querySelector("img");
        if (!img) return;
        if (i === index) {
          img.setAttribute("data-lightbox", "");
          img.removeAttribute("data-no-lightbox");
        } else {
          img.removeAttribute("data-lightbox");
          img.setAttribute("data-no-lightbox", "");
        }
      });
    };

    const updateCount = () => {
      if (countEl) countEl.textContent = `${index + 1} / ${total}`;
    };

    const go = (dir) => {
      if (busy) return;
      const nextIndex = (index + dir + total) % total;
      if (nextIndex === index) return;
      busy = true;

      const outgoing = items[index];
      const incoming = items[nextIndex];

      outgoing.classList.remove("is-active");
      outgoing.classList.add("is-leaving");

      /* Ensure incoming starts tiny/faded before activating */
      incoming.classList.remove("is-leaving", "is-active");
      void incoming.offsetWidth;
      incoming.classList.add("is-active");

      index = nextIndex;
      updateCount();
      syncLightbox();

      window.setTimeout(() => {
        outgoing.classList.remove("is-leaving");
        busy = false;
      }, DURATION);
    };

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));

    items.forEach((item) => item.classList.remove("is-active", "is-leaving"));
    items[0].classList.add("is-active");
    updateCount();
    syncLightbox();
  });
}

/* ---------- Print page flip (two-sided sheet) ---------- */
function initPrintFlips() {
  const flips = document.querySelectorAll("[data-print-flip]");
  if (!flips.length) return;

  flips.forEach((root) => {
    const page = root.querySelector("[data-flip-page]");
    const prevBtn = root.querySelector("[data-flip-prev]");
    const nextBtn = root.querySelector("[data-flip-next]");
    const countEl = root.querySelector("[data-flip-count]");
    const captions = [...root.querySelectorAll("[data-flip-caption]")];
    if (!page || !prevBtn || !nextBtn) return;

    let side = 0; /* 0 = front (menu), 1 = back (ad) */
    let busy = false;

    const render = () => {
      page.classList.toggle("is-flipped", side === 1);
      root.classList.toggle("is-showing-back", side === 1);
      captions.forEach((cap) => {
        const i = Number(cap.getAttribute("data-flip-caption"));
        cap.classList.toggle("is-active", i === side);
      });
      if (countEl) countEl.textContent = `${side + 1} / 2`;
      prevBtn.disabled = side === 0 || busy;
      nextBtn.disabled = side === 1 || busy;
    };

    const go = (dir) => {
      const next = side + dir;
      if (busy || next < 0 || next > 1) return;
      busy = true;
      prevBtn.disabled = true;
      nextBtn.disabled = true;

      captions.forEach((cap) => cap.classList.remove("is-active"));
      side = next;
      page.classList.toggle("is-flipped", side === 1);
      if (countEl) countEl.textContent = `${side + 1} / 2`;

      /* Caption swap as the sheet crosses the center spine */
      window.setTimeout(() => {
        root.classList.toggle("is-showing-back", side === 1);
        captions.forEach((cap) => {
          const i = Number(cap.getAttribute("data-flip-caption"));
          cap.classList.toggle("is-active", i === side);
        });
      }, 480);

      window.setTimeout(() => {
        busy = false;
        prevBtn.disabled = side === 0;
        nextBtn.disabled = side === 1;
      }, 1000);
    };

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));
    render();
  });
}

/* ---------- Photo slideshow (trade-show banners, etc.) ---------- */
function initPhotoSlides() {
  const slides = document.querySelectorAll("[data-photo-slide]");
  if (!slides.length) return;

  slides.forEach((root) => {
    const items = [...root.querySelectorAll(".photo-slide__item")];
    const prevBtn = root.querySelector("[data-slide-prev]");
    const nextBtn = root.querySelector("[data-slide-next]");
    const countEl = root.querySelector("[data-slide-count]");
    if (items.length < 2 || !prevBtn || !nextBtn) return;

    const total = items.length;
    let index = 0;

    const syncLightbox = () => {
      items.forEach((item, i) => {
        const img = item.querySelector("img");
        if (!img) return;
        if (i === index) {
          img.setAttribute("data-lightbox", "");
          img.removeAttribute("data-no-lightbox");
          img.classList.add("lightbox-trigger");
        } else {
          img.removeAttribute("data-lightbox");
          img.setAttribute("data-no-lightbox", "");
          img.classList.remove("lightbox-trigger");
        }
      });
    };

    const render = () => {
      items.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
      });
      if (countEl) countEl.textContent = `${index + 1} / ${total}`;
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === total - 1;
      syncLightbox();
    };

    const go = (dir) => {
      const next = index + dir;
      if (next < 0 || next >= total) return;
      index = next;
      render();
    };

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));
    render();
  });
}

/* ---------- Phone carousel (Instagram-style slide deck) ---------- */
function initPhoneCarousels() {
  const carousels = document.querySelectorAll("[data-phone-carousel]");
  if (!carousels.length) return;

  carousels.forEach((root) => {
    const track = root.querySelector(".phone-carousel__track");
    const viewport = root.querySelector(".phone-carousel__viewport");
    const slides = [...root.querySelectorAll(".phone-carousel__slide")];
    const prevBtn = root.querySelector("[data-slide-prev]");
    const nextBtn = root.querySelector("[data-slide-next]");
    const countEl = root.querySelector("[data-slide-count]");
    const dotsWrap = root.querySelector(".phone-carousel__dots");
    if (!track || !viewport || slides.length < 2 || !prevBtn || !nextBtn) return;

    const total = slides.length;
    let index = 0;
    let touchStartX = 0;

    if (dotsWrap && !dotsWrap.children.length) {
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "phone-carousel__dot";
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => {
          index = i;
          render();
        });
        dotsWrap.appendChild(dot);
      });
    }

    const dots = dotsWrap ? [...dotsWrap.querySelectorAll(".phone-carousel__dot")] : [];

    const syncLightbox = () => {
      slides.forEach((slide, i) => {
        const img = slide.querySelector("img");
        if (!img) return;
        slide.classList.toggle("is-active", i === index);
        if (i === index) {
          img.setAttribute("data-lightbox", "");
          img.removeAttribute("data-no-lightbox");
          img.classList.add("lightbox-trigger");
        } else {
          img.removeAttribute("data-lightbox");
          img.setAttribute("data-no-lightbox", "");
          img.classList.remove("lightbox-trigger");
        }
      });
    };

    const render = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
      if (countEl) countEl.textContent = `${index + 1} / ${total}`;
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === total - 1;
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
      syncLightbox();
    };

    const go = (dir) => {
      const next = index + dir;
      if (next < 0 || next >= total) return;
      index = next;
      render();
    };

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));

    viewport.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) < 40) return;
        go(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    root.classList.add("is-ready");
    render();
  });
}

/* ---------- Init all ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initLenis();
  initNav();
  setActiveNav();
  initReveals();
  initMagnetic();
  initHeroParallax();
  initWorkTabs();
  initTilt();
  initMarquee();
  initLightbox();
  initInstagramPhones();
  initFlyerDecks();
  initBoxCarousels();
  initKitStacks();
  initPhotoSlides();
  initPhoneCarousels();
  initPrintFlips();
});
