import "./styles/main.css";
import { renderScaffoldShell } from "./components/ScaffoldShell";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  root.innerHTML = renderScaffoldShell();

  const revealEls = root.querySelectorAll<HTMLElement>(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    for (const el of revealEls) {
      observer.observe(el);
    }
  } else {
    for (const el of revealEls) {
      el.classList.add("is-visible");
    }
  }
}
