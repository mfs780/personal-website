// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal-on-scroll for sections, roles, founder cards, stats, skill groups
const targets = document.querySelectorAll(
  ".section, .role, .founder__card, .stat, .skill-group, .hero__lede, .hero__actions, .hero__stats"
);
targets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((el) => io.observe(el));
} else {
  targets.forEach((el) => el.classList.add("is-visible"));
}

// Subtle parallax on background glows
const glows = document.querySelectorAll(".bg-glow");
let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        glows.forEach((g, i) => {
          g.style.transform = `translate3d(0, ${y * (i === 0 ? -0.08 : 0.06)}px, 0)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);
