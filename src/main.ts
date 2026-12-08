import "./styles/main.css";
import { renderLandingPage } from "./components/LandingPage";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  if (root.children.length === 0) {
    root.innerHTML = renderLandingPage();
  }

  // 1. Mobile navigation drawer
  const menuToggle = root.querySelector<HTMLButtonElement>("#mobile-menu-toggle");
  const mobileDrawer = root.querySelector<HTMLDivElement>("#mobile-nav-drawer");

  const setDrawerOpen = (open: boolean) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    mobileDrawer.hidden = !open;
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!isOpen);
  });

  for (const link of root.querySelectorAll<HTMLAnchorElement>(".mobile-nav-link")) {
    link.addEventListener("click", () => setDrawerOpen(false));
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setDrawerOpen(false);
    }
  });

  // 2. Interactive 3-step How-It-Works panel (desktop >= 992px only; mobile stacked steps are static)
  const desktopWorksMedia = window.matchMedia("(min-width: 992px)");
  const stepButtons = Array.from(root.querySelectorAll<HTMLButtonElement>(".works_step"));

  const syncWorksSteps = () => {
    const isDesktop = desktopWorksMedia.matches;
    for (const btn of stepButtons) {
      if (isDesktop) {
        btn.removeAttribute("tabindex");
        btn.setAttribute("aria-pressed", String(btn.classList.contains("is-active")));
      } else {
        btn.setAttribute("tabindex", "-1");
        btn.removeAttribute("aria-pressed");
      }
    }
  };

  syncWorksSteps();
  desktopWorksMedia.addEventListener("change", syncWorksSteps);

  for (const btn of stepButtons) {
    btn.addEventListener("click", () => {
      if (!desktopWorksMedia.matches) return;
      for (const other of stepButtons) {
        const isTarget = other === btn;
        other.classList.toggle("is-active", isTarget);
        other.setAttribute("aria-pressed", String(isTarget));
      }
    });
  }

  // 3. FAQ accessible accordion
  const faqTriggers = Array.from(root.querySelectorAll<HTMLButtonElement>(".faq_trigger"));
  for (const trigger of faqTriggers) {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("aria-controls");
      const panel = targetId ? root.querySelector<HTMLElement>(`#${targetId}`) : null;
      if (!panel) return;
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  }

  // 4. Unified privacy-first waitlist preview (optional email vs anonymous zone interest)
  const waitlistForm = root.querySelector<HTMLFormElement>("#waitlist-preview-form");
  const waitlistEmail = root.querySelector<HTMLInputElement>("#waitlist-email");
  const waitlistZone = root.querySelector("#waitlist-zone");
  const waitlistSubmitLabel = root.querySelector<HTMLElement>("#waitlist-submit-label");
  const waitlistStatus = root.querySelector<HTMLElement>("#waitlist-preview-status");

  const syncSubmitLabel = () => {
    if (!waitlistSubmitLabel || !waitlistEmail) return;
    const hasEmail = waitlistEmail.value.trim().length > 0;
    waitlistSubmitLabel.textContent = hasEmail
      ? "Avisame al lanzar"
      : "Sumar mi interés sin email";
  };

  syncSubmitLabel();
  waitlistEmail?.addEventListener("input", syncSubmitLabel);

  waitlistForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!waitlistStatus) return;
    const hasEmail = (waitlistEmail?.value.trim().length ?? 0) > 0;
    const zoneLabel =
      waitlistZone instanceof HTMLSelectElement && waitlistZone.value
        ? waitlistZone.value
        : "AMBA";
    waitlistStatus.textContent = hasEmail
      ? `Registro con aviso por email (${zoneLabel}, vista previa): vamos a habilitar el envío real en la próxima etapa.`
      : `Interés anónimo registrado para ${zoneLabel} sin datos personales (vista previa): el almacenamiento se habilita en la próxima etapa.`;
    waitlistStatus.hidden = false;
  });

  // 5. Progressive reveal observer
  const revealEls = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01 },
    );

    const markVisibleInView = () => {
      const thresholdY = window.innerHeight * 0.98;
      for (const el of revealEls) {
        if (el.classList.contains("is-visible")) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      }
    };

    for (const el of revealEls) {
      observer.observe(el);
    }

    markVisibleInView();
    window.addEventListener("scroll", markVisibleInView, { passive: true });
    window.addEventListener("resize", markVisibleInView, { passive: true });
    window.addEventListener("hashchange", markVisibleInView);
  } else {
    for (const el of revealEls) {
      el.classList.add("is-visible");
    }
  }
}
