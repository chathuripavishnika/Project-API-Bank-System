document.getElementById("statusForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let panCard = document.getElementById("panCard").value;

    let result = document.getElementById("result");

    if (panCard === "") {

        result.innerHTML = "Please enter your PAN Card Number";
        result.style.color = "red";

    } else {

        result.innerHTML = "Application status will be displayed here after API connection.";
        result.style.color = "blue";

    }

});