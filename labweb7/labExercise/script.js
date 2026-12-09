
/* 1. LOGIN FORM */
document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;

        document.getElementById("loginMessage").textContent =
            "Welcome! You have successfully logged in, " + email;
    });


    /* 2. AUTOMATIC SLIDESHOW */
    let slideIndex = 0;

    function showSlides() {
        const slides = document.getElementsByClassName("slide");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;

        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";

        setTimeout(showSlides, 3000);
    }

    showSlides();


    /* 3. PROGRESS BAR */
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const increaseButton = document.getElementById("increase-progress");

    let progress = 0;

    increaseButton.addEventListener("click", function() {

        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
            progressText.textContent = progress + "% Completed";
        } else {
            alert("Progress is complete!");
        }

    });


    /* 4. COLLAPSIBLE SECTION */
    const collapsibleButton =
        document.querySelector(".collapsible");

    const content =
        document.querySelector(".collapsible-content");

    collapsibleButton.addEventListener("click", function() {

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }

    });

});


/* 5. CONTACT BUTTON */
function contactMe() {
    alert("Thank you for visiting my profile!");
}
