function checkForm() {
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const passwordConfirm = document.getElementById("passwordConfirm");
  const formErrors= document.getElementById("formErrors");

  let errors = [];
  const inputs = [fullName, email, password, passwordConfirm];
  inputs.forEach(input => input.classList.remove("error"));
  formErrors.innerHTML= "";
  formErrors.classList.add("hide");


  if (fullName.value.trim().length < 1) {
    errors.push("Missing full name.");
    fullName.classList.add("error");
  }

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/;
  if (!emailRegex.test(email.value.trim())) {
    errors.push("Invalid or missing email address.");
    email.classList.add("error");
  }

  if (password.value.length < 10 || password.value.length > 20) {
    errors.push("Password must be between 10 and 20 characters.");
    password.classList.add("error");
  }

  if (!/[a-z]/.test(password.value)) {
    errors.push("Password must contain at least one lowercase character.");
    password.classList.add("error");
  }

  if (!/[A-Z]/.test(password.value)) {
    errors.push("Password must contain at least one uppercase character.");
    password.classList.add("error");
  }

  if (!/\d/.test(password.value)) {
    errors.push("Password must contain at least one digit.");
    password.classList.add("error");
  }

  if (password.value!== passwordConfirm.value) {
    errors.push("Password and confirmation password don't match.");
    passwordConfirm.classList.add("error");
  }
  if (errors.length > 0) {
    formErrors.classList.remove("hide");
    const errorList = document.createElement("ul");
    errors.forEach(msg => {
      const li = document.createElement("li");
      li.textContent = msg;
      errorList.appendChild(li);
    });
    formErrors.appendChild(errorList);
  } else {
    formErrors.classList.add("hide");
  }
}

document.getElementById("submit").addEventListener("click", function(event) {
  checkForm();
  event.preventDefault(); 
});
