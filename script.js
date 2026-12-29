
// Initialize EmailJS
emailjs.init({
    publicKey: "FzjleH0lkWGwaYOXs"
});

// Form submission
document.getElementById("registrationForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const button = document.getElementById("submitBtn");
    const message = document.getElementById("message");

    button.disabled = true;
    button.textContent = "Registering...";

    const templateParams = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        college: document.getElementById("college").value,
        department: document.getElementById("department").value,
        year: document.getElementById("year").value,
        event: document.getElementById("event").value,
        participation: document.getElementById("participation").value
    };

    try {

        await emailjs.send(
            "service_c366o2q",
            "template_rp8x2ec",
            templateParams
        );

        message.style.color = "green";
        message.textContent = "Registration Successful! Confirmation email sent.";

        this.reset();

    } catch (error) {

        console.error("Email Error:", error);

        message.style.color = "red";
        message.textContent = "Email failed! Please try again.";

    } finally {

        button.disabled = false;
        button.textContent = "Register Now";

    }

});
