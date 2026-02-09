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

const header = document.querySelector("#header");

function scrollHeader() {
    if (window.scrollY >= 50) {
        header.classList.add("scroll-header");
    } else {
        header.classList.remove("scroll-header");
    }
}

window.addEventListener("scroll", scrollHeader);


/*========================================
  ScrollReveal Base Configuration
========================================*/
const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 600,
    delay: 300,
    easing: "ease-out",
});


/*========================================
  HEADER
========================================*/
sr.reveal(".header__logo", {
    origin: "left",
    distance: "80px",
    duration: 1000,
});

sr.reveal(".header__nav__menu", {
    origin: "right",
    distance: "80px",
    duration: 1000,
});


sr.reveal(".home__content", {
    origin: "left",
    distance: "100px",
    delay: 300,
    duration: 1500,
});

sr.reveal(".home__images", {
    origin: "top",
    distance: "50px",
    delay: 400,
    duration: 1200,
});


sr.reveal(".section__title", {
    origin: "top",
    distance: "120px",
    delay: 200,
    duration: 1500,
});


/*========================================
  RECIPE SECTION
========================================*/
sr.reveal(".recipe__image", {
    origin: "left",
    distance: "140px",
    delay: 400,
    duration: 1800,
});

sr.reveal(".recipe__content", {
    origin: "right",
    distance: "140px",
    delay: 400,
    duration: 1800,
});


sr.reveal(".popular__card", {
    origin: "top",
    distance: "140px",
    delay: 300,
    duration: 1800,
});



sr.reveal(".delivery__content", {
    origin: "right",
    distance: "140px",
    delay: 400,
    duration: 1800,
});

sr.reveal(".delivery__image-wrapper", {
    origin: "left",
    distance: "140px",
    delay: 400,
    duration: 1800,
});



sr.reveal(".contact__image", {
    origin: "left",
    distance: "140px",
    delay: 300,
    duration: 1800,
});

sr.reveal(".contact__info", {
    origin: "bottom",
    distance: "120px",
    delay: 300,
    duration: 1800,
    interval: 200,
});


/*========================================
  FOOTER
========================================*/
sr.reveal(".footer__container", {
    origin: "bottom",
    distance: "120px",
    delay: 300,
    duration: 1800,
});

