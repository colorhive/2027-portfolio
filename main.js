// Mobile menu
const header = document.querySelector("[data-header]");
const menuBtn = document.querySelector("[data-menu]");
if (header && menuBtn) {
  menuBtn.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  header.querySelectorAll(".nav a").forEach((a) =>
    a.addEventListener("click", () => {
      header.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );
}

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

// Sample work filters
const filters = document.querySelector("[data-filters]");
if (filters) {
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-cats]")];
  filters.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    projects.forEach((p) => {
      p.hidden = f !== "all" && !p.dataset.cats.split(" ").includes(f);
      if (!p.hidden) p.classList.add("is-in");
    });
  });
}

// Resume print button
document.querySelector("[data-print]")?.addEventListener("click", () => window.print());
