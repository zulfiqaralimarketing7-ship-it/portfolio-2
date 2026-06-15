// ── Year ──
document.getElementById("year").textContent = new Date().getFullYear();

// ── Theme toggle ──
const body        = document.body;
const themeBtn    = document.getElementById("themeToggle");
const moonIcon    = document.getElementById("moonIcon");
const sunIcon     = document.getElementById("sunIcon");

const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "light") {
  body.classList.remove("dark");
  body.classList.add("light");
  moonIcon.style.display = "none";
  sunIcon.style.display  = "block";
}

themeBtn.addEventListener("click", () => {
  const isLight = body.classList.toggle("light");
  body.classList.toggle("dark", !isLight);
  moonIcon.style.display = isLight ? "none"  : "block";
  sunIcon.style.display  = isLight ? "block" : "none";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// ── Navbar scroll ──
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ── Mobile drawer ──
const menuToggle   = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

menuToggle.addEventListener("click", () => {
  mobileDrawer.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) {
    mobileDrawer.classList.remove("open");
  }
});

function closeDrawer() {
  mobileDrawer.classList.remove("open");
}

// ── Active nav link on scroll ──
const sections  = document.querySelectorAll("section[id], footer[id]");
const navLinks  = document.querySelectorAll(".nav-link");

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove("active"));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add("active");
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => observerNav.observe(s));

// ── Typing animation ──
const roles  = ["Freelance Web Developer", "PHP Developer", "E-Commerce Expert", "UI/UX Enthusiast"];
let rIndex   = 0;
let cIndex   = 0;
let deleting = false;
const typingEl = document.getElementById("typingText");

function type() {
  const current = roles[rIndex];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ++cIndex);
    if (cIndex === current.length) {
      setTimeout(() => { deleting = true; }, 1800);
      setTimeout(type, 1900);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, --cIndex);
    if (cIndex === 0) {
      deleting = false;
      rIndex = (rIndex + 1) % roles.length;
      setTimeout(type, 400);
      return;
    }
  }
  setTimeout(type, deleting ? 55 : 90);
}
type();

// ── Reveal on scroll ──
const reveals = document.querySelectorAll(".reveal");
const observerReveal = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = Array.from(entry.target.parentElement.querySelectorAll(".reveal"));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, idx * 80);
      observerReveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(r => observerReveal.observe(r));

// ── Skill bars (animate when in view) ──
const skillFills = document.querySelectorAll(".skill-fill");
const observerSkills = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillFills.forEach(fill => {
        fill.style.width = fill.dataset.width + "%";
      });
      observerSkills.disconnect();
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById("skills");
if (skillsSection) observerSkills.observe(skillsSection);

// ── Portfolio filter ──
const filterBtns   = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const cats = card.dataset.category || "";
      if (filter === "all" || cats.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// ── Back to top button ──
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});

// ── Smooth scroll for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});
