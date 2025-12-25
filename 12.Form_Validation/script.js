let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");

let form = document.querySelector("form");

let nameError = document.querySelector("#name-error");
let emailError = document.querySelector("#email-error");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (nameInput.value.trim().length < 2) {
        nameError.style.display = "block";
        isValid = false;
    } else {
        nameError.style.display = "none";
    }

    // Validate Email
    if (emailInput.value.trim().length < 6) {
        emailError.style.display = "block";
        isValid = false;
    } else {
        emailError.style.display = "none";
    }

    // You can add more validation for password, select, etc.

    if (isValid) {
        // If all validations pass
        console.log("Form is valid, ready to submit!");
        // form.submit(); // Uncomment to actually submit the form
    }
});
