const revealTargets = document.querySelectorAll(
  ".section-heading, .about-copy, .project-card, .experience-list article"
);

revealTargets.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "opacity .65s ease, transform .65s ease";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((element) => observer.observe(element));
