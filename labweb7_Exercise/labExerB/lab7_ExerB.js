
// Get all form fields
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const activityField = document.getElementById("activity");

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");


const fields = [
    nameField,
    emailField,
    phoneField,
    activityField
];

function updateProgress() {

    let completedFields = 0;

    // Count the fields that have been filled
    fields.forEach(function(field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    // Calculate the percentage
    let percentage = completedFields * 25;

    progressBar.style.width = percentage + "%";

    progressText.textContent = percentage + "% Completed";

    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

fields.forEach(function(field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

const membershipForm = document.getElementById("membershipForm");

membershipForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for joining KampusFit Club!");

    membershipForm.reset();

    updateProgress();
});
