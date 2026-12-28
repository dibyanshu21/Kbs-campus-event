// 1. Dark / Light Mode Toggle (persists in localStorage)
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "dark";
htmlEl.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

// 2. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// 3. Bonus: Countdown Timer (March 20, 2027 10:00 AM IST)
const eventDate = new Date("March 20, 2027 10:00:00 GMT+0530").getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = eventDate - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = "<p>The event is live!</p>";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 4. Bonus: FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");
    const icon = btn.querySelector("span");
    icon.textContent = item.classList.contains("open") ? "−" : "+";
  });
});

// 5. Registration Form Validation
const form = document.getElementById("registrationForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const selectedEvent = document.getElementById("eventSelect").value;

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const eventError = document.getElementById("eventError");
  const successMsg = document.getElementById("successMsg");

  nameError.textContent = "";
  emailError.textContent = "";
  eventError.textContent = "";
  successMsg.textContent = "";

  let isValid = true;

  if (name.length < 2) {
    nameError.textContent = "Please enter your full name.";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (!selectedEvent) {
    eventError.textContent = "Please select an event track.";
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = `You're registered, ${name}! Confirmation sent to ${email} for "${selectedEvent}".`;
    form.reset();
  }
});
