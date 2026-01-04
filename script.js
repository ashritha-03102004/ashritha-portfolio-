// year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// simple theme toggle (dark / light)
const toggleBtn = document.getElementById("themeToggle");
const root = document.documentElement;
const storedTheme = localStorage.getItem("theme");

if (storedTheme) {
  root.setAttribute("data-theme", storedTheme);
  toggleBtn.textContent = storedTheme === "light" ? "🌙" : "☀️";
}

toggleBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", current);
  localStorage.setItem("theme", current);
  toggleBtn.textContent = current === "light" ? "🌙" : "☀️";
});

// hero roles rotation
const roles = document.querySelectorAll(".hero-role");
let roleIndex = 0;
setInterval(() => {
  roles[roleIndex].classList.remove("hero-role-active");
  roleIndex = (roleIndex + 1) % roles.length;
  roles[roleIndex].classList.add("hero-role-active");
}, 3500);

// fake contact form handler
function handleSubmit(e) {
  e.preventDefault();
  alert("Thanks for reaching out! This demo form is not wired to a backend yet.");
}
