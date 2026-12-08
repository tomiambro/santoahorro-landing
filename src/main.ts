import "./styles/main.css";
import { getBrandIconOption, resolveBrandIconVariant } from "./components/BrandMark";
import { renderLandingPage } from "./components/LandingPage";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  const params = new URLSearchParams(window.location.search);
  const brandIcon = resolveBrandIconVariant(window.location.search);
  if (params.has("logo")) {
    const faviconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (faviconLink) {
      faviconLink.href = getBrandIconOption(brandIcon).faviconPath;
    }
  }

  root.innerHTML = renderLandingPage(brandIcon);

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

  // 4. Waitlist role switching + "Soy comercio" pre-selection
  const waitlistPanel = root.querySelector<HTMLElement>("#waitlist-panel");
  const roleTabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-role-tab]"));
  const shopField = root.querySelector<HTMLElement>("#waitlist-shop-field");

  const selectWaitlistRole = (role: "comprador" | "vendedor") => {
    if (!waitlistPanel) return;
    waitlistPanel.dataset.activeRole = role;
    for (const tab of roleTabs) {
      const active = tab.dataset.roleTab === role;
      tab.setAttribute("aria-selected", String(active));
      tab.classList.toggle("bg-[var(--nx-black)]", active);
      tab.classList.toggle("text-white", active);
      tab.classList.toggle("bg-transparent", !active);
      tab.classList.toggle("text-[var(--nx-text-secondary)]", !active);
    }
    if (shopField) {
      shopField.hidden = role !== "vendedor";
    }
  };

  for (const tab of roleTabs) {
    tab.addEventListener("click", () => {
      const role = tab.dataset.roleTab === "vendedor" ? "vendedor" : "comprador";
      selectWaitlistRole(role);
    });
  }

  const merchantCta = root.querySelector<HTMLAnchorElement>("#cta-soy-comercio");
  merchantCta?.addEventListener("click", () => {
    selectWaitlistRole("vendedor");
    const shopInput = root.querySelector<HTMLInputElement>("#waitlist-shop-name");
    window.setTimeout(() => {
      shopInput?.focus({ preventScroll: true });
    }, 250);
  });

  const waitlistForm = root.querySelector<HTMLFormElement>("#waitlist-preview-form");
  const waitlistStatus = root.querySelector<HTMLElement>("#waitlist-preview-status");
  waitlistForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!waitlistStatus) return;
    const activeRole = waitlistPanel?.dataset.activeRole === "vendedor" ? "comercio" : "comprador";
    waitlistStatus.textContent = `Registro de vista previa (${activeRole}): estamos habilitando el almacenamiento de la lista de espera en la próxima etapa.`;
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
