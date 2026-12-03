const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('scroll-visible');
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeAnimated(root = document) {
  root.querySelectorAll('.about-section, .skill-item, .tech-category-item, .project-card').forEach((el, i) => {
    el.classList.add('scroll-animate');
    el.style.transitionDelay = `${i * 0.05}s`;
    scrollObserver.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => observeAnimated());
