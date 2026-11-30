
/* =====================================
   PALKER TALENT SHOW REGISTRATION
   JavaScript
===================================== */

// Registration fee per participant
const FEE_PER_PARTICIPANT = 10; // Change this amount

// Get form elements
const registrationForm = document.getElementById("registrationForm");

// Calculate registration fee
function calculateFee() {
    const participants = Number(
        document.querySelector('[name="participants"]').value
    );

    const total = participants * FEE_PER_PARTICIPANT;

    return total;
}

// Validate phone number
function validatePhone(phone) {
    const phonePattern = /^[0-9+() -]{7,20}$/;
    return phonePattern.test(phone);
}

// Validate email
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Registration form submission
registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get registration information
    const participantName =
        document.querySelector('[name="participantName"]').value.trim();

    const parentName =
        document.querySelector('[name="parentName"]').value.trim();

    const phone =
        document.querySelector('[name="phone"]').value.trim();

    const email =
        document.querySelector('[name="email"]').value.trim();

    const address =
        document.querySelector('[name="address"]').value.trim();

    const category =
        document.querySelector('[name="category"]').value;

    const performance =
        document.querySelector('[name="performance"]').value.trim();

    const participants =
        Number(document.querySelector('[name="participants"]').value);

    const amount =
        Number(document.querySelector('[name="amount"]').value);

    const paymentMethod =
        document.querySelector('[name="paymentMethod"]').value;

    const paymentReference =
        document.querySelector('[name="paymentReference"]').value.trim();

    const paymentStatus =
        document.querySelector('[name="paymentStatus"]').value;

    // Validate required information
    if (!participantName || !parentName || !phone ||
        !email || !address || !category || !paymentMethod) {

        alert("Please complete all required fields.");
        return;
    }

    // Phone validation
    if (!validatePhone(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    // Email validation
    if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Participant validation
    if (!Number.isInteger(participants) ||
        participants < 1 || participants > 20) {

        alert("Participant count must be between 1 and 20.");
        return;
    }

    // Payment validation
    const expectedFee = calculateFee();

    if (!Number.isFinite(amount) || amount < 0 ||
        amount !== expectedFee) {

        alert("Registration fee should be $" + expectedFee.toFixed(2));
        return;
    }

    if (paymentStatus === "Paid" && !paymentReference) {
        alert("Please enter the payment confirmation number.");
        return;
    }

    // Registration confirmation
    const registrationID =
        "PALKER-" + Date.now();

    alert(
        "Registration Details Verified!\n\n" +
        "Registration ID: " + registrationID + "\n" +
        "Participant: " + participantName + "\n" +
        "Talent: " + category + "\n" +
        "Participants: " + participants + "\n" +
        "Registration Fee: $" + expectedFee.toFixed(2) + "\n" +
        "Payment Status: " + paymentStatus + "\n\n" +
        "Thank you for registering!"
    );

    // IMPORTANT:
    // This version validates the form only.
    // Connect a secure backend to save registrations.

});

// Update fee automatically when participant count changes
document.querySelector('[name="participants"]')
    .addEventListener("input", function() {

        const total = calculateFee();

        document.querySelector('[name="amount"]').value =
            total.toFixed(2);
    });

// Set initial registration fee
document.querySelector('[name="amount"]').value =
    calculateFee().toFixed(2);
