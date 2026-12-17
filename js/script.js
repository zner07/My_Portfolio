const $ = id => document.getElementById(id);
const root = document.documentElement;

// Mobile menu
const menuToggle = $("menu-toggle");
const navLinks = $("nav-links");
function setMenu(isOpen) {
  navLinks.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("active")));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Quick settings
[["light", "light"], ["calm", "calm"]].forEach(([id, name]) => {
  $(id).addEventListener("click", () => $(id).setAttribute("aria-pressed", root.classList.toggle(name)));
});
$("glow").addEventListener("input", e => root.style.setProperty("--glow", e.target.value / 100));

// Skill switches
const switches = document.querySelectorAll("[data-cat]");
switches.forEach(button => button.addEventListener("click", () => {
  const turnOn = button.getAttribute("aria-pressed") !== "true";
  switches.forEach(s => s.setAttribute("aria-pressed", turnOn && s === button));
  document.querySelectorAll("[data-in]").forEach(chip => {
    const match = chip.dataset.in.split(" ").includes(button.dataset.cat);
    chip.classList.toggle("lit", turnOn && match);
    chip.classList.toggle("dim", turnOn && !match);
  });
}));

// Clock
const tick = () => $("clock").textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
tick();
setInterval(tick, 15000);
