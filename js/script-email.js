function sendMail() {

    let parms = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    }

    emailjs
        .send("service_61tt0h7", "template_ndy5t6r", parms)
        .then(alert("Email Send Successfull!!"))
}