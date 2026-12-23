
// =================================
// 1. DARK AND LIGHT MODE
// =================================

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
});


// =================================
// 2. CONTACT FORM EMAIL VALIDATION
// =================================

const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    emailError.textContent = "";
    emailError.style.color = "red";

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email.";
    } 
    else if (!emailInput.validity.valid) {
        emailError.textContent = "Please enter a valid email.";
    } 
    else {
        emailError.style.color = "green";
        emailError.textContent = "Email is valid!";
    }
});


// =================================
// 3. BACK TO TOP BUTTON
// =================================

const backToTopButton = document.getElementById("back-to-top");

// Show button when scrolling down
window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

// Scroll smoothly to the top
backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
