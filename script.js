const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".subscribe-form").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.querySelector(".form-message");
  message.textContent = "Thanks for joining us — this demo form is ready to connect to your email service.";
  message.classList.add("success");
});
