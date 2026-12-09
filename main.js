/* Mobile navigation */
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("is-open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });
}

/* Fade-in on scroll */
const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    revealItems.forEach((item) => observer.observe(item));
    window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }, 3000);
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

/* Contact form: send through FormSubmit without leaving the page */
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  const status = contactForm.querySelector(".form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const contactEmail = "kekomago@protonmail.com";
  const endpoint = `https://formsubmit.co/ajax/${contactEmail}`;

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    submitButton.disabled = true;
    status.className = "form-status is-pending";
    status.textContent = "Envoi en cours…";

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    try {
      const payload = Object.fromEntries(new FormData(contactForm).entries());
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || String(data.success) !== "true") {
        throw new Error(data.message || "Envoi impossible");
      }

      contactForm.reset();
      status.className = "form-status is-success";
      status.textContent = "Merci ! Votre message a bien été envoyé.";
    } catch {
      status.className = "form-status is-error";
      status.textContent = "L’envoi a échoué. Écrivez-moi directement à ";
      const emailLink = document.createElement("a");
      emailLink.href = `mailto:${contactEmail}`;
      emailLink.textContent = contactEmail;
      status.append(emailLink, ".");
    } finally {
      window.clearTimeout(timeout);
      submitButton.disabled = false;
    }
  });
}

/* Replace video facades with YouTube players on demand */
const videoFacades = document.querySelectorAll(".video-facade");

videoFacades.forEach((facade) => {
  facade.addEventListener("click", () => {
    const videoId = facade.dataset.videoId;
    if (!videoId) {
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.title = facade.dataset.title || "Vidéo YouTube";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    facade.replaceChildren(iframe);
    iframe.focus();
  });
});
