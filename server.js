const form = document.getElementById("formvalidation");

const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const phoneNumber = document.getElementById("phoneNumber");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confrimPassword");
const terms = document.getElementById("terms");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let isValid = true;

    // FIRST NAME
    if(firstName.value.trim() === ""){
        setError(firstName,"firstNameError","First name is required");
        isValid = false;
    }
    else{
        setSuccess(firstName,"firstNameError");
    }

    // LAST NAME
    if(lastName.value.trim() === ""){
        setError(lastName,"lastNameError","Last name is required");
        isValid = false;
    }
    else{
        setSuccess(lastName,"lastNameError");
    }

    // EMAIL
    if(email.value.trim() === ""){
        setError(email,"emailError","Email is required");
        isValid = false;
    }
    else if(!validateEmail(email.value)){
        setError(email,"emailError","Enter valid email");
        isValid = false;
    }
    else{
        setSuccess(email,"emailError");
    }

    // PHONE NUMBER
    if(phoneNumber.value.trim() === ""){
        setError(phoneNumber,"phoneNumberError","Phone number required");
        isValid = false;
    }
    else if(!/^[0-9]{10}$/.test(phoneNumber.value)){
        setError(phoneNumber,"phoneNumberError","Enter valid 10 digit number");
        isValid = false;
    }
    else{
        setSuccess(phoneNumber,"phoneNumberError");
    }

    // PASSWORD
    if(password.value.trim() === ""){
        setError(password,"passwordError","Password is required");
        isValid = false;
    }
    else if(password.value.length < 6){
        setError(password,"passwordError","Minimum 6 characters");
        isValid = false;
    }
    else{
        setSuccess(password,"passwordError");
    }

    // CONFIRM PASSWORD
    if(confirmPassword.value.trim() === ""){
        setError(confirmPassword,"confirmPasswordError","Confirm password");
        isValid = false;
    }
    else if(confirmPassword.value !== password.value){
        setError(confirmPassword,"confirmPasswordError","Passwords do not match");
        isValid = false;
    }
    else{
        setSuccess(confirmPassword,"confirmPasswordError");
    }

    // TERMS
    const termsError = document.getElementById("termsError");

    if(!terms.checked){
        termsError.textContent = "Accept terms & conditions";
        isValid = false;
    }
    else{
        termsError.textContent = "";
    }

    // SUCCESS
    if(isValid){

        successMessage.textContent = "Registration Successful!";

        form.reset();

        const inputs = document.querySelectorAll("input");

        inputs.forEach(input => {
            input.classList.remove("success");
        });
    }
    else{
        successMessage.textContent = "";
    }

});

// ERROR FUNCTION
function setError(element,errorId,message){

    const errorElement = document.getElementById(errorId);

    errorElement.textContent = message;

    element.classList.add("error");
    element.classList.remove("success");
}

// SUCCESS FUNCTION
function setSuccess(element,errorId){

    const errorElement = document.getElementById(errorId);

    errorElement.textContent = "";

    element.classList.add("success");
    element.classList.remove("error");
}

// EMAIL VALIDATION
function validateEmail(email){

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}