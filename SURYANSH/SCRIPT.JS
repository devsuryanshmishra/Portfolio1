
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuBtn.textContent = "✕";

    } else {

        menuBtn.textContent = "☰";

    }

});


// Close Menu After Clicking

document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// Automatic Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Console Message

console.log("Welcome to Suryansh Mishra Portfolio!");
