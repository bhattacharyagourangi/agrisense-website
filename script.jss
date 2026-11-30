
/* ==========================
   AGRISENSE WEBSITE SCRIPT
   ========================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("AgriSense website loaded successfully!");

    // Contact form demonstration
    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const message = document.getElementById("customerMessage").value.trim();

        if (!name || !email || !message) {

            formMessage.textContent = "Please complete all fields.";

            return;
        }

        formMessage.textContent =
            "Thank you, " + name +
            "! This is a demonstration form. Please note that your enquiry has not been sent.";

        contactForm.reset();

    });

});
