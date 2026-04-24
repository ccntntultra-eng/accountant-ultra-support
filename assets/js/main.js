// Toggle the mobile navigation menu.
const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  const closeNav = () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.querySelectorAll(".lang-switcher").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Node)) {
      return;
    }

    if (!nav.contains(target) && !navToggle.contains(target)) {
      closeNav();
    }
  });
}

// Add a top scroll progress bar and back-to-top control.
const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
document.body.appendChild(scrollProgress);

const backToTopButton = document.createElement("button");
backToTopButton.className = "back-to-top";
backToTopButton.type = "button";
backToTopButton.setAttribute("aria-label", "العودة إلى أعلى الصفحة");
backToTopButton.textContent = "↑";
document.body.appendChild(backToTopButton);

const updateScrollUi = () => {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? Math.min(scrollTop / scrollHeight, 1) : 0;

  scrollProgress.style.transform = `scaleX(${progress})`;

  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", scrollTop > 24);
  }

  backToTopButton.classList.toggle("is-visible", scrollTop > 420);
};

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", updateScrollUi, { passive: true });
window.addEventListener("resize", updateScrollUi);
updateScrollUi();

// Add subtle spotlight and tilt interactions on desktop pointers.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");
const interactiveSurfaces = document.querySelectorAll(
  [
    ".hero-card",
    ".feature-card",
    ".quick-link-card",
    ".showcase-panel",
    ".process-card",
    ".info-card",
    ".faq-item",
    ".legal-section",
    ".contact-card",
    ".form-card",
    ".support-note",
    ".support-cta"
  ].join(", ")
);

const resetSurfaceTilt = (surface) => {
  surface.style.setProperty("--tilt-x", "0deg");
  surface.style.setProperty("--tilt-y", "0deg");
  surface.style.setProperty("--lift", "0px");
};

if (!prefersReducedMotion.matches && finePointer.matches) {
  interactiveSurfaces.forEach((surface) => {
    surface.classList.add("tilt-surface");

    surface.addEventListener("pointermove", (event) => {
      const rect = surface.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width;
      const relativeY = (event.clientY - rect.top) / rect.height;
      const rotateY = (relativeX - 0.5) * 6;
      const rotateX = (0.5 - relativeY) * 6;

      surface.style.setProperty("--mouse-x", `${relativeX * 100}%`);
      surface.style.setProperty("--mouse-y", `${relativeY * 100}%`);
      surface.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      surface.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      surface.style.setProperty("--lift", "-2px");
    });

    surface.addEventListener("pointerleave", () => {
      resetSurfaceTilt(surface);
    });
  });
} else {
  interactiveSurfaces.forEach((surface) => {
    resetSurfaceTilt(surface);
  });
}

// Reveal key sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  [
    ".hero-copy",
    ".hero-card",
    ".hero-metric",
    ".signal-chip",
    ".telemetry-row",
    ".section-heading",
    ".feature-card",
    ".feature-code",
    ".quick-link-card",
    ".showcase-copy",
    ".showcase-panel",
    ".process-card",
    ".info-card",
    ".faq-item",
    ".support-cta",
    ".page-hero .container",
    ".legal-summary",
    ".legal-content",
    ".legal-section",
    ".contact-card",
    ".form-card",
    ".support-note"
  ].join(", ")
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealTargets.forEach((element) => {
    element.classList.add("reveal-ready");
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => {
    element.classList.add("is-visible");
  });
}

// Build a mailto link from the support form fields.
const supportForm = document.getElementById("supportForm");

if (supportForm) {
  supportForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isEnglish = document.documentElement.lang === "en";

    const formData = new FormData(supportForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const issueType = String(formData.get("issueType") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = isEnglish
      ? `Support Request - Accountant Ultra - ${issueType}`
      : `طلب دعم فني - المحاسب ألترا - ${issueType}`;

    const body = isEnglish
      ? [
          "Hello,",
          "",
          "I would like to contact you regarding Accountant Ultra.",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Issue Type: ${issueType}`,
          "",
          "Message Details:",
          message
        ].join("\n")
      : [
          "مرحباً،",
          "",
          "أرغب في التواصل بخصوص تطبيق المحاسب ألترا.",
          "",
          `الاسم: ${name}`,
          `البريد الإلكتروني: ${email}`,
          `نوع المشكلة: ${issueType}`,
          "",
          "تفاصيل الرسالة:",
          message
        ].join("\n");

    const mailtoUrl = `mailto:ccntntultra@gmail.com?cc=${encodeURIComponent("hani20047@gmail.com")}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  });
}
