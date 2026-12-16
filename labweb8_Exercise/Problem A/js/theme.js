
//theme js

// 1. Display Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId.length > 1) {

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

                // Close mobile navigation menu
                const menu = document.getElementById("navbarNav");

                if (menu.classList.contains("show")) {
                    bootstrap.Collapse.getOrCreateInstance(menu).hide();
                }
            }
        }

    });

});


// 3. Booking Form Validation
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {

        event.stopPropagation();

        bookingForm.classList.add("was-validated");

    } else {

        // Show Success Alert
        document.getElementById("successAlert").classList.remove("d-none");

        // Show Toast
        const toastElement = document.getElementById("bookingToast");

        const toast = new bootstrap.Toast(toastElement);

        toast.show();

        // Reset Form
        bookingForm.reset();

        bookingForm.classList.remove("was-validated");

    }

});
