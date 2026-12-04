// Mobile Navigation
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

// Add mobile menu button
const menuButton = document.createElement("button");

menuButton.classList.add("menu-button");
menuButton.textContent = "☰";
menuButton.setAttribute("aria-label", "Open navigation menu");

navbar.appendChild(menuButton);

// Toggle mobile menu
menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }
});

// Close menu after clicking a link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuButton.textContent = "☰";
    });
});