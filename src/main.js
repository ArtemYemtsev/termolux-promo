import './style.css';

// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // optional: stop observing once animated
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach((el) => {
  observer.observe(el);
});

// Header shrink effect on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('h-16', 'bg-slate-900/90');
    header.classList.remove('h-20', 'bg-slate-900/70');
  } else {
    header.classList.add('h-20', 'bg-slate-900/70');
    header.classList.remove('h-16', 'bg-slate-900/90');
  }
});

// Unicorn Studio Initialization
document.addEventListener("DOMContentLoaded", async () => {
  // We included the SDK script in index.html, so window.UnicornStudio is available
  if (window.UnicornStudio) {
    try {
      const scene = await window.UnicornStudio.addScene({
        elementId: "unicorn-container",
        projectId: "wezDIA3Gr0JinWyUsqb5",
        scale: 1,
        dpi: Math.min(window.devicePixelRatio, 2),
        fps: 60,
        lazyLoad: true,
      });
      console.log("Unicorn scene initialized successfully.");
    } catch (error) {
      console.error("Failed to load Unicorn Scene:", error);
    }
  } else {
    console.warn("UnicornStudio object not found on window");
  }
});
