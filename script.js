
// Select the navigation bar
const navbar = document.querySelector(".navbar");

// Change navbar style when scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "#0b132b";
        navbar.style.padding = "15px 8%";
        navbar.style.boxShadow = "0 3px 10px rgba(0,0,0,0.3)";
    } else {
        navbar.style.backgroundColor = "#14213d";
        navbar.style.padding = "20px 8%";
        navbar.style.boxShadow = "none";
    }

});

// Mobile Hamburger Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close menu
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
