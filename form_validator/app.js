const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirmPassword");
const phoneInput = document.querySelector("#phone");
const submitBtn = document.querySelector("#submitBtn");

const strengthBar = document.querySelector("#strengthBar");

const form = document.querySelector("#registerForm");

function validateForm(){

    let valid = true;

    // name
    if(nameInput.value.trim().length < 2 ||
       nameInput.value.trim().length > 50){

        document.querySelector("#nameError")
        .textContent = "Tên phải từ 2-50 ký tự";

        valid = false;
    }
    else{
        document.querySelector("#nameError")
        .textContent = "✅";
    }

    // email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(emailInput.value)){

        document.querySelector("#emailError")
        .textContent = "Email không hợp lệ";

        valid = false;
    }
    else{
        document.querySelector("#emailError")
        .textContent = "✅";
    }

    // password
    const password = passwordInput.value;

    let strength = 0;

    if(password.length >= 8) strength++;
    if(/[A-Z]/.test(password)) strength++;
    if(/[0-9]/.test(password)) strength++;
    if(/[!@#$%^&*]/.test(password)) strength++;

    if(strength <= 1){
        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";
    }
    else if(strength <= 3){
        strengthBar.style.width = "66%";
        strengthBar.style.background = "orange";
    }
    else{
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
    }

    // confirm
    if(confirmInput.value !== password){

        document.querySelector("#confirmError")
        .textContent = "Password không khớp";

        valid = false;
    }
    else{
        document.querySelector("#confirmError")
        .textContent = "✅";
    }

    // phone
    const phone = phoneInput.value.replace(/\D/g,'');

    if(phone.length !== 10){

        document.querySelector("#phoneError")
        .textContent = "Phone phải đủ 10 số";

        valid = false;
    }
    else{
        document.querySelector("#phoneError")
        .textContent = "✅";
    }

    submitBtn.disabled = !valid;
}

[nameInput,emailInput,passwordInput,confirmInput,phoneInput]
.forEach(input => {

    input.addEventListener("input", validateForm);

});

phoneInput.addEventListener("input", function(){

    let value = this.value.replace(/\D/g,'');

    if(value.length > 4 && value.length <= 7){
        value = value.replace(/(\d{4})(\d+)/,'$1-$2');
    }

    if(value.length > 7){
        value = value.replace(/(\d{4})(\d{3})(\d+)/,'$1-$2-$3');
    }

    this.value = value;
});

form.addEventListener("submit", function(e){

    e.preventDefault();

    document.querySelector("#successModal")
    .classList.remove("hidden");

    document.querySelector("#result")
    .textContent =
        `Tên: ${nameInput.value}
         - Email: ${emailInput.value}`;
});

document.querySelector("#closeModal")
.addEventListener("click", function(){

    document.querySelector("#successModal")
    .classList.add("hidden");
});