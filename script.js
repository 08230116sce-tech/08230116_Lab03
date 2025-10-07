// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", function() {

  // =========================
  // 1️⃣ Dynamic Greeting
  // =========================
  const greetingElement = document.getElementById("greeting");
  if (greetingElement) {
    const now = new Date();
    const hours = now.getHours();
    let greeting;
    
    if (hours < 12) greeting = "Good Morning! I'm Dema Lhamo ☀️";
    else if (hours < 18) greeting = "Good Afternoon! I'm Dema Lhamo 🌤️";
    else greeting = "Good Evening! I'm Dema Lhamo 🌙";

    greetingElement.textContent = greeting;
  }

  // =========================
  // 2️⃣ Dark/Light Mode Toggle
  // =========================
  const darkBtn = document.getElementById("dark-mode-btn");
  darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    // Change button text dynamically
    if (document.body.classList.contains("light-mode")) {
      darkBtn.textContent = "☀️ Switch to Dark Mode";
    } else {
      darkBtn.textContent = "🌙 Switch to Light Mode";
    }
  });

  // =========================
  // 3️⃣ Contact Form Submission
  // =========================
  const contactForm = document.getElementById("contactForm");
  const thankYouMsg = document.getElementById("thankYouMsg");

  contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page refresh

    // Show thank-you message
    thankYouMsg.style.display = "block";

    // Optional: reset form fields
    contactForm.reset();

    // Optional: hide thank-you message after 5 seconds
    setTimeout(() => {
      thankYouMsg.style.display = "none";
    }, 5000);
  });

});
