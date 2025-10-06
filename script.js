// ==============================
// Welcome Message on Page Load
// ==============================
window.addEventListener("load", function() {
    alert("Welcome to Dema Lhamo's Portfolio!");
});

// ==============================
// Dark Mode Toggle
// ==============================
const darkBtn = document.getElementById("dark-mode-btn");
darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

// ==============================
// Smooth Scroll Navigation
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = document.querySelector(this.getAttribute('href'));
        if(targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==============================
// Contact Form Submission Alert
// ==============================
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload
    alert("Thank you! Your message has been sent.");
    contactForm.reset(); // Clear form inputs
});

// ==============================
// Project Card Hover Effect
// ==============================
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach(card => {
    card.addEventListener("mouseover", function() {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });
    card.addEventListener("mouseout", function() {
        card.style.transform = "scale(1)";
    });
});

// ==============================
// Auto-update Footer Year
// ==============================
document.getElementById("year").textContent = new Date().getFullYear();
