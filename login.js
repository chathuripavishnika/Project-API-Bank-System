document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if (username === "" || password === "") {

        message.innerHTML = "Please fill all fields";
        message.style.color = "red";

    } else {

        message.innerHTML = "Login form validation successful!";
        message.style.color = "green";

    }

});