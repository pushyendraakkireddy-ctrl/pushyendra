
/* ===================================
   THEME MANAGEMENT
=================================== */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeIcon.textContent = "Light";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
    } else {
        themeIcon.textContent = "Dark";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }

}

applyTheme(
    savedTheme === "dark" ? "dark" : "light"
);


themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

});


/* ===================================
   MOBILE NAVIGATION
=================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* Close menu when a navigation link is clicked */

const navigationItems =
    document.querySelectorAll(".nav-links a");

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* Close mobile menu when Escape is pressed */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.focus();

    }

});


/* ===================================
   SCROLL REVEAL ANIMATION
=================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* ===================================
   FOOTER YEAR
=================================== */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


/* ===================================
   HANDLE PAGE LOAD
=================================== */

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

});
