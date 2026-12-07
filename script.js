const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value || "Not specified";
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !message) return;
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`Hello VR HUB,\\n\\nName: ${name}\\nEmail: ${email}\\nService: ${service}\\n\\nProject details:\\n${message}\\n\\nSent from the VR HUB website.`);
    const hint = document.getElementById("formHint");
    if (hint) hint.textContent = "Your email app should open with the enquiry details. Please review and send it.";
    window.location.href = `mailto:vrhub11v@gmail.com?subject=${subject}&body=${body}`;
  });
}

const revealTargets = document.querySelectorAll(".about-grid, .values-row, .service-card, .journey article, .process-grid article, .faq-list, .contact-form, .team-card, .home-link-grid>a");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add("reveal"); observer.observe(el); });
}
