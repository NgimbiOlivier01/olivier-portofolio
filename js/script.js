// Select the mobile menu button
const menuBtn = document.querySelector("#menu-btn");

// Select the mobile navigation menu
const mobileMenu = document.querySelector("#mobile-menu");

// Open and close the mobile menu
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";

    menuBtn.setAttribute("aria-expanded", String(!isExpanded));
});

// Close the mobile menu after clicking a navigation link
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// Automatically update the footer year
document.querySelector("#year").textContent = new Date().getFullYear();