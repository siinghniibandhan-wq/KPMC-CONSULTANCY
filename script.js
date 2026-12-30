// All website enquiry forms open WhatsApp with their submitted details pre-filled.
const WHATSAPP_NUMBER = "917644841104";

const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
const form = document.querySelector("#enquiry");
const status = document.querySelector("#status");

function closeMenu() {
  nav?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-label", "Open navigation");
}

menu?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open") ?? false;
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

document.querySelectorAll("[data-interest]").forEach((link) => {
  link.addEventListener("click", () => {
    const field = document.querySelector('[name="interest"]');
    if (!field) return;
    const requested = link.dataset.interest;
    const option = [...field.options].find((item) => item.text === requested || item.value === requested);
    field.value = option ? option.value : "Other / not sure";
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const message = [
    "KPMC CONSULTANCY — NEW ENQUIRY",
    "",
    "Name: " + values.get("name"),
    "Email: " + values.get("email"),
    "Phone / WhatsApp: " + values.get("phone"),
    "Preferred call date: " + (values.get("call_date") || "Flexible"),
    "Preferred call time: " + (values.get("call_time") || "Flexible"),
    "Service: " + values.get("interest"),
    "",
    "Requirement:",
    values.get("message")
  ].join("\n");

  const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  status.textContent = "WhatsApp is opening with your enquiry. Review the details and tap Send to contact KPMC. Your call will be confirmed separately.";
  status.setAttribute("data-state", "pending");
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

/* Scroll-triggered reveals and gentle section choreography. */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealGroups = [".intro > *",".heading",".cards article",".twocol article",".prices article",".management-package",".quick",".pharmvisual",".pharmgrid > div",".points p",".steps article",".contactgrid > *",".ecosystem-item"];
  const elements = [...new Set(revealGroups.flatMap((selector) => [...document.querySelectorAll(selector)]))];
  elements.forEach((element) => {
    element.setAttribute("data-reveal", "");
    if (element.matches(".cards article,.prices article,.ecosystem-item,.steps article,.points p")) {
      const siblingIndex = [...element.parentElement.children].indexOf(element);
      element.style.setProperty("--reveal-delay", Math.min(siblingIndex, 5) * 75 + "ms");
    }
  });
  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, {threshold:0.12,rootMargin:"0px 0px -45px 0px"});
  elements.forEach((element) => observer.observe(element));
})();
