import "./styles/main.css";
import { renderScaffoldShell } from "./components/ScaffoldShell";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  root.innerHTML = renderScaffoldShell();

  const revealEls = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
  const markVisibleInView = () => {
    const thresholdY = window.innerHeight * 0.98;
    for (const el of revealEls) {
      if (el.classList.contains("is-visible")) continue;
      if (el.getBoundingClientRect().top <= thresholdY) {
        el.classList.add("is-visible");
      }
    }
  };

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
      { threshold: 0.08 },
    );

    for (const el of revealEls) {
      observer.observe(el);
    }

    markVisibleInView();
    window.addEventListener("hashchange", markVisibleInView);
  } else {
    for (const el of revealEls) {
      el.classList.add("is-visible");
    }
  }
}
