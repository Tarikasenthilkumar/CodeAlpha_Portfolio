// Typing effect
const roles = ["Frontend Developer", "Cyber Security Student", "Ethical Hacking Enthusiast", "Problem Solver"];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typedEl.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// Navbar background + back-to-top button on scroll
const navbar = document.getElementById("navbar");
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Highlight the nav link of the section on screen
const sections = document.querySelectorAll("section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.querySelectorAll("a").forEach(a =>
        a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => sectionObserver.observe(s));

// Reveal-on-scroll animations + skill bars
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".bar i").forEach(bar => bar.style.width = bar.dataset.width + "%");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Contact form (front-end only: opens the user's mail app with the message filled in)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const subject = encodeURIComponent(`Portfolio message from ${form.name.value}`);
  const body = encodeURIComponent(`${form.message.value}\n\nFrom: ${form.name.value} (${form.email.value})`);
  window.location.href = `mailto:tarika.portfolio@example.com?subject=${subject}&body=${body}`;
  document.getElementById("formStatus").textContent = "Thanks! Your mail app should open now.";
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
