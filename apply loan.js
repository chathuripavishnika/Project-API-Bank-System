document.getElementById("loanForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value;
    let annualIncome = document.getElementById("annualIncome").value;

    let message = document.getElementById("message");

    if (fullName === "" || annualIncome === "") {

        message.innerHTML = "Please fill all fields!";
        message.style.color = "red";

    } else {

        message.innerHTML = "Loan application form validation successful!";
        message.style.color = "green";

    }

});