document.documentElement.classList.add("has-js");
const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeMenu() {
  nav?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
}
menu?.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav?.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia("(min-width:641px)").addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});
window.addEventListener(
  "scroll",
  () => header?.classList.toggle("scrolled", window.scrollY > 10),
  { passive: true },
);
document
  .querySelectorAll("[data-year]")
  .forEach((el) => (el.textContent = new Date().getFullYear()));
// All decorative motion shares one pause state, including reduced-motion changes.
const motionButtons = document.querySelectorAll("[data-motion-toggle]");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let userPaused = false;
function updateMotion() {
  const paused = userPaused || motionPreference.matches;
  document.body.classList.toggle("motion-paused", paused);
  motionButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute("aria-label", paused ? "播放页面动画" : "暂停页面动画");
    button.textContent = paused ? "播放动画 ▷" : "暂停动画 Ⅱ";
  });
}
motionButtons.forEach((button) =>
  button.addEventListener("click", () => {
    userPaused = !userPaused;
    updateMotion();
  }),
);
motionPreference.addEventListener("change", updateMotion);
updateMotion();
document.querySelectorAll("[data-word-play]").forEach((scene) => {
  const button = scene.querySelector(".word-button");
  button.addEventListener("click", () => {
    const forward = scene.classList.toggle("is-forward");
    button.setAttribute("aria-pressed", String(forward));
    scene.querySelector(".word-announcement").textContent = forward
      ? "立于高处，行向远方。继续向前。"
      : "立于高处，行向远方";
  });
});
const dialog = document.querySelector(".lightbox");
if (dialog) {
  document.querySelectorAll("[data-image]").forEach((btn) =>
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      dialog.querySelector("img").src = btn.dataset.image;
      dialog.querySelector("img").alt = btn.dataset.caption;
      dialog.querySelector("p").textContent = btn.dataset.caption;
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }),
  );
  dialog
    .querySelector(".lightbox-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
}
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".section-heading,.about-label,.about-copy,.people-list")
    .forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
}

// Reading progress is computed from the actual article, not the page footer.
const article = document.querySelector(".article-body");
const progress = document.querySelector(".reading-progress span");
if (article && progress) {
  let queued = false;
  const update = () => {
    const start = article.getBoundingClientRect().top + window.scrollY - 150;
    const distance = Math.max(
      1,
      article.offsetHeight - window.innerHeight + 150,
    );
    const value = Math.max(0, Math.min(1, (window.scrollY - start) / distance));
    progress.style.transform = `scaleX(${value})`;
    let current = null;
    article.querySelectorAll("section[id]").forEach((section) => {
      if (section.getBoundingClientRect().top < 200) current = section.id;
    });
    document.querySelectorAll(".article-toc a").forEach((link) => {
      if (link.hash === `#${current}`)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    queued = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", update);
  update();
}


// A small, cookie-free notice. The dismissal is remembered for this tab only.
const cookieNoticeKey = "turtlehome-cookie-notice-dismissed";
let cookieNoticeDismissed = false;
try {
  cookieNoticeDismissed = sessionStorage.getItem(cookieNoticeKey) === "1";
} catch {
  // Storage may be unavailable; the notice still works for this page view.
}
if (!cookieNoticeDismissed) {
  const cookieNotice = document.createElement("dialog");
  cookieNotice.className = "cookie-notice";
  cookieNotice.setAttribute("aria-labelledby", "cookie-notice-title");
  cookieNotice.innerHTML = `
    <section class="cookie-notice-card">
      <div class="cookie-notice-topline">
        <span class="cookie-notice-brand">TURTLE’S HOME</span>
        <span class="cookie-notice-index">A SMALL PRIVACY NOTE</span>
      </div>
      <div class="cookie-notice-mark" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>
      <p class="cookie-notice-eyebrow">关于 Cookie 的一件小事</p>
      <h2 id="cookie-notice-title">我们不使用 Cookie。</h2>
      <p class="cookie-notice-copy">
        即使不使用 Cookie，我们也能为您提供良好的体验。<br class="cookie-notice-break" />
        感谢您支持我们不使用 Cookie。
      </p>
      <div class="cookie-notice-note">
        <span class="cookie-notice-dot" aria-hidden="true"></span>
        <span>少一点追踪，多一点自在。</span>
      </div>
      <div class="cookie-notice-actions">
        <button class="cookie-notice-primary" type="button" data-cookie-accept>
          同意不使用 Cookie <span aria-hidden="true">↗</span>
        </button>
        <button class="cookie-notice-secondary" type="button" data-cookie-ack>
          我知道了
        </button>
      </div>
      <div class="cookie-notice-bottom">立于高处，行向远方。</div>
    </section>
  `;
  document.body.append(cookieNotice);

  const dismissCookieNotice = () => {
    cookieNoticeDismissed = true;
    try {
      sessionStorage.setItem(cookieNoticeKey, "1");
    } catch {
      // Dismissal remains effective until this page is left.
    }
    if (cookieNotice.open) cookieNotice.close();
  };
  cookieNotice.querySelectorAll("[data-cookie-accept], [data-cookie-ack]").forEach((button) => {
    button.addEventListener("click", dismissCookieNotice);
  });
  cookieNotice.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismissCookieNotice();
  });
  cookieNotice.showModal();
}
