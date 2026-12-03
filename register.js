```javascript
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {

        document.getElementById("message").innerHTML =
            "Passwords do not match!";

        return;
    }

    if (password.length < 6) {

        document.getElementById("message").innerHTML =
            "Password must contain at least 6 characters!";

        return;
    }

    document.getElementById("message").innerHTML =
        "Registration validation successful!";

});
