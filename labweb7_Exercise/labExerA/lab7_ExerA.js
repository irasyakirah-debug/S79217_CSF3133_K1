
// AUTOMATIC SLIDESHOW
let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


// VOLUNTEER REGISTRATION PROGRESS BAR
let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const fullMessage = document.getElementById("full-message");

// Update progress display
function updateProgress() {

    progressBar.style.width = progress + "%";

    progressText.textContent = progress + "% Completed";

}

// Join button
joinButton.addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        updateProgress();

    }

    // Check whether registration is full
    if (progress === 100) {

        fullMessage.textContent = "Registration full!";

        joinButton.disabled = true;

    }

});


// Reset button
resetButton.addEventListener("click", function () {

    progress = 0;

    updateProgress();

    fullMessage.textContent = "";

    joinButton.disabled = false;

});


// COLLAPSIBLE FAQ SECTION
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }

    });

});
