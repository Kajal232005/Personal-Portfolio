const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Mobile navigation
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
$$(".nav-link").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Theme toggle with saved preference
const themeToggle = $("#themeToggle");
const themeIcon = $("#themeIcon");
const savedTheme = localStorage.getItem("kajal-portfolio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeIcon.textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme === "dark";
  if (dark) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = "dark";
  localStorage.setItem("kajal-portfolio-theme", dark ? "light" : "dark");
  updateThemeButton();
});

// Typing animation
const roles = ["Software Developer", "Frontend Developer", "Creative Problem Solver"];
let roleIndex = 0, charIndex = 0, deleting = false;
const typingText = $("#typingText");
function typeRole() {
  const current = roles[roleIndex];
  typingText.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; setTimeout(typeRole, 1100); return; }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  setTimeout(typeRole, deleting ? 45 : 85);
}
typeRole();

// Skill category filters
$$(".skill-tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".skill-tab").forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-selected", "false");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  const category = tab.dataset.category;
  $$(".skill-card").forEach(card => {
    card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
  });
}));

// Project detail modal
const projectInfo = {
  sahay: {
    title: "SahayAyu",
    description: "SahayAyu is an AI-powered elderly care platform concept. Elderly users can request assistance from nearby volunteers. Planned capabilities include SOS alerts, volunteer assistance, role-based experiences for elders, guardians and volunteers, and an AI chatbot. The project has been developed as a learning-focused application using Flutter and Supabase.",
    stack: ["Flutter", "Dart", "Supabase", "AI chatbot"]
  },
  sos: {
    title: "Women Safety SOS",
    description: "An Android mini-project designed to help users trigger an emergency alert to saved contacts. The concept includes quick SOS triggers using device gestures or button actions, contact management, background operation and location sharing where available.",
    stack: ["Android", "Java", "SharedPreferences", "GPS / SMS"]
  }
};
const modal = $("#projectModal");
function openProject(key) {
  const project = projectInfo[key];
  if (!project) return;
  $("#modalTitle").textContent = project.title;
  $("#modalDescription").textContent = project.description;
  $("#modalStack").replaceChildren(...project.stack.map(label => {
    const span = document.createElement("span"); span.textContent = label; return span;
  }));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  $("#modalClose").focus();
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
$$(".details-btn").forEach(button => button.addEventListener("click", () => openProject(button.dataset.project)));
$("#modalClose").addEventListener("click", closeModal);
$$("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Contact form: opens the visitor's email application. Replace this address before publishing.
const PORTFOLIO_EMAIL = "your.email@example.com";
$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#name").value.trim();
  const sender = $("#senderEmail").value.trim();
  const message = $("#message").value.trim();
  if (!name || !sender || !message) return;
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Hi Kajal,\n\n${message}\n\nFrom: ${name}\nEmail: ${sender}`);
  $("#formNote").textContent = "Opening your email application…";
  window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
});

// Copy email button
$("#copyEmail").addEventListener("click", async () => {
  const email = $("#emailText").textContent.trim();
  const button = $("#copyEmail");
  try {
    await navigator.clipboard.writeText(email);
    button.textContent = "Copied!";
  } catch {
    button.textContent = "Select email";
  }
  setTimeout(() => button.textContent = "Copy", 1600);
});

// Scroll progress, back-to-top, active navigation
const progressBar = $("#progressBar");
const backToTop = $("#backToTop");
const sections = $$("main section[id]");
function handleScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  backToTop.classList.toggle("visible", window.scrollY > 450);
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Reveal elements on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => revealObserver.observe(el));

$("#year").textContent = new Date().getFullYear();
