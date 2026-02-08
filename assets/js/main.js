const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navIcon = document.querySelector(".nav__toggle-icon");

navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";

    // Toggle aria-expanded
    navToggle.setAttribute("aria-expanded", !isOpen);

    // Toggle menu visibility
    mobileMenu.hidden = isOpen;
    mobileMenu.classList.toggle("show");

    // Animate hamburger icon
    navIcon.classList.toggle("open");
});
