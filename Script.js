
/*
   Senior Support Network
   External JavaScript file
   This function checks the volunteer form and displays a message.
*/

// Wait until the webpage has finished loading before accessing the form.
document.addEventListener("DOMContentLoaded", function () {

    // Select the volunteer form and its confirmation message.
    const volunteerForm = document.getElementById("volunteerForm");
    const formMessage = document.getElementById("formMessage");

    // Only run this function on the page that contains the volunteer form.
    if (volunteerForm) {

        // Listen for the visitor submitting the form.
        volunteerForm.addEventListener("submit", function (event) {

            // Prevent the browser from refreshing the page.
            event.preventDefault();

            // Check that the required form fields are valid.
            if (volunteerForm.checkValidity()) {

                // Display a confirmation without sending personal information.
                formMessage.textContent =
                    "Thank you for your interest! Your form demonstration was completed successfully.";

                // Clear the form fields after submission.
                volunteerForm.reset();

            } else {

                // Ask the visitor to complete any missing required fields.
                formMessage.textContent =
                    "Please complete all required fields before submitting.";

                volunteerForm.reportValidity();
            }

        });
    }

});
