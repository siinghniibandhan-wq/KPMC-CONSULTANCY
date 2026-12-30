// Set this to the verified KPMC enquiry mailbox before launch.
const ENQUIRY_EMAIL = "";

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

  if (!ENQUIRY_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ENQUIRY_EMAIL)) {
    status.textContent = "Enquiry setup is being finalised. Please contact KPMC through its verified business channel; this form is not yet connected.";
    status.setAttribute("data-state", "pending");
    return;
  }

  const values = new FormData(form);
  const subject = encodeURIComponent("KPMC Consultancy enquiry — " + values.get("interest"));
  const body = encodeURIComponent([
    "Name: " + values.get("name"),
    "Email: " + values.get("email"),
    "Phone: " + (values.get("phone") || "Not provided"),
    "Service: " + values.get("interest"),
    "",
    "Requirement:",
    values.get("message")
  ].join("\n"));

  status.textContent = "Opening your email application. Review the message and send it there.";
  window.location.href = "mailto:" + ENQUIRY_EMAIL + "?subject=" + subject + "&body=" + body;
});
