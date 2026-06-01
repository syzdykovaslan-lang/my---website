const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    mobileNav.hidden = open;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

const reviewsTrack = document.getElementById("reviews-track");
document.querySelectorAll(".review-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!reviewsTrack) return;
    const dir = Number(btn.dataset.dir);
    const card = reviewsTrack.querySelector(".review-card");
    const gap = 24;
    const step = (card?.offsetWidth ?? 420) + gap;
    reviewsTrack.scrollBy({ left: dir * step, behavior: "smooth" });
  });
});

const orderForm = document.getElementById("order-form");
const formMessage = document.getElementById("form-message");

if (orderForm && formMessage) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formMessage.hidden = false;
    formMessage.textContent = "Спасибо! Мы отправим подтверждение на ваш email.";
    formMessage.className = "form-message success";
    orderForm.reset();
  });
}

const header = document.querySelector(".site-header");
let lastY = window.scrollY;

window.addEventListener(
  "scroll",
  () => {
    if (!header) return;
    const y = window.scrollY;
    header.style.boxShadow =
      y > 20 ? "0 4px 24px rgba(20, 67, 61, 0.08)" : "none";
    lastY = y;
  },
  { passive: true }
);
