// Start with DOMContentLoaded Event:
document.addEventListener('DOMContentLoaded', function() {
    // Form Selection:
    const form = document.getElementById('registration-form');
    // Feedback Division Selection:
    const feedbackDiv = document.getElementById('form-feedback');

    // Form Submission and Event Prevention
    form.addEventListener('submit', function(event) {
        // Crucial: Prevent the form from submitting to the server
        event.preventDefault();

        // Input Retrieval and Trimming
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // Validation Logic Initialization
        let isValid = true; // Tracks overall validation status
        const messages = []; // Stores validation error messages

        // --- Validation Checks ---

        // 1. Username Validation: Min 3 characters
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
        }

        // 2. Email Validation: Must include '@' and '.'
        // Uses the basic .includes() string method
        if (!email.includes('@') || !email.includes('.')) {
            isValid = false;
            messages.push("Email must contain both '@' and '.' characters.");
        }

        // 3. Password Validation: Min 8 characters
        if (password.length < 8) {
            isValid = false;
            messages.push("Password must be at least 8 characters long.");
        }

        // --- Displaying Feedback ---

        // Make feedbackDiv visible
        feedbackDiv.style.display = "block";

        if (isValid) {
            // Success Message
            feedbackDiv.textContent = "Registration successful!";
            feedbackDiv.style.color = "#28a745"; // Success text color (Dark Green)
            feedbackDiv.style.backgroundColor = "#d4edda"; // Success background color
            
            // Optional: Clear the form on successful submission
            form.reset();
        } else {
            // Error Messages
            // Join messages with <br> to display each error on a new line
            feedbackDiv.innerHTML = messages.join('<br>');
            feedbackDiv.style.color = "#dc3545"; // Error text color (Red)
            feedbackDiv.style.backgroundColor = "#ffbaba"; // Error background color (already set in CSS, but good to be explicit)
        }
    });
});