// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(isOpen) {
  navLinks.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
  menuToggle.textContent = isOpen ? "×" : "☰";
}

menuToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("active"));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks.classList.contains("active")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Project filter
const filters = document.querySelectorAll("[data-filter]");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(filter => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });

    document.querySelectorAll(".project").forEach(card => {
      card.hidden =
        button.dataset.filter !== "all" &&
        card.dataset.type !== button.dataset.filter;
    });
  });
});
