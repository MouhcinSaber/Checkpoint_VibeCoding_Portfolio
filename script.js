// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle")
const navList = document.querySelector(".nav-list")

navToggle.addEventListener("click", () => {
  const isActive = navList.classList.contains("active")

  navList.classList.toggle("active")
  navToggle.classList.toggle("active")
  navToggle.setAttribute("aria-expanded", !isActive)
})

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("active")
    navToggle.classList.remove("active")
    navToggle.setAttribute("aria-expanded", "false")
  })
})

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navToggle.contains(e.target) && !navList.contains(e.target)) {
    navList.classList.remove("active")
    navToggle.classList.remove("active")
    navToggle.setAttribute("aria-expanded", "false")
  }
})

// Hero reveal animation
window.addEventListener("load", () => {
  const hero = document.querySelector(".hero")
  setTimeout(() => {
    hero.classList.add("visible")
  }, 100)
})

// Smooth scroll for CTA button (fallback for browsers that don't support CSS scroll-behavior)
const ctaButton = document.querySelector(".cta-button")
ctaButton.addEventListener("click", (e) => {
  e.preventDefault()
  const target = document.querySelector("#projects")
  if (target) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
})

// Add scroll effect to header
let lastScrollY = window.scrollY
const header = document.querySelector(".header")

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY

  if (currentScrollY > 100) {
    header.style.backgroundColor = "rgba(4, 30, 66, 0.98)"
  } else {
    header.style.backgroundColor = "rgba(4, 30, 66, 0.95)"
  }

  lastScrollY = currentScrollY
})

// Keyboard navigation improvements
document.addEventListener("keydown", (e) => {
  // Close mobile menu with Escape key
  if (e.key === "Escape" && navList.classList.contains("active")) {
    navList.classList.remove("active")
    navToggle.classList.remove("active")
    navToggle.setAttribute("aria-expanded", "false")
    navToggle.focus()
  }
})

// Smooth scroll for all internal nav links (including Contact)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const observed = document.querySelectorAll(".about-now, .skills, .lab, .services, .testimonials, .faq");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  observed.forEach(sec => observer.observe(sec));
});