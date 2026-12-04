const API_URL = "YOUR_MOCKAPI_URL";

document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (password !== confirmPassword) {
        message.innerHTML = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    if (password.length < 6) {
        message.innerHTML = "Password must contain at least 6 characters!";
        message.style.color = "red";
        return;
    }

    try {

        let response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName: fullName,
                email: email,
                phone: phone,
                username: username,
                password: password
            })
        });

        if (response.ok) {
            message.innerHTML = "Registration Successful!";
            message.style.color = "green";

            document.getElementById("registerForm").reset();

        } else {
            message.innerHTML = "Registration Failed!";
            message.style.color = "red";
        }

    } catch (error) {
        message.innerHTML = "API Connection Failed!";
        message.style.color = "red";
    }

});
