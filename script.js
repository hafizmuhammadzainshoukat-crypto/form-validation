let form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let password = document.getElementById("password");

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");

  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";

  let valid = true;

  if (name.value.trim() === "") {
    nameError.textContent = "Name is required";
    valid = false;
  }

  if (!email.value.includes("@")) {
    emailError.textContent = "Enter a valid email";
    valid = false;
  }

  if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});
