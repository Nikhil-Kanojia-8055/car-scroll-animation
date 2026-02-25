window.addEventListener("DOMContentLoaded", () => {
  const headline = document.getElementById("headline");
  const stats = document.querySelectorAll(".stat");
  const heroImage = document.getElementById("hero-image");

  // Headline fade in
  setTimeout(() => {
    headline.style.transition = "opacity 1s ease, transform 1s ease";
    headline.style.opacity = 1;
    headline.style.transform = "translateY(0)";
  }, 200);

  // Stats stagger animation
  stats.forEach((stat, index) => {
    setTimeout(() => {
      stat.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      stat.style.opacity = 1;
      stat.style.transform = "translateY(0)";
    }, 800 + index * 300);
  });

  // Smooth scroll-based animation
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const moveAmount = scrollTop * 0.3; // smoother movement
    heroImage.style.transform = `translateY(${moveAmount}px)`;
  });
});
