
// Senior Support Network
// This function handles the volunteer interest form.

function handleVolunteerForm(event) {
    event.preventDefault();

    const formMessage = document.getElementById("formMessage");

    formMessage.textContent =
        "Thank you for your interest in volunteering with Senior Support Network! Your form has been completed.";

    event.target.reset();
}

// Find the volunteer form and connect the function.
const volunteerForm = document.getElementById("volunteerForm");

if (volunteerForm) {
    volunteerForm.addEventListener("submit", handleVolunteerForm);
}
