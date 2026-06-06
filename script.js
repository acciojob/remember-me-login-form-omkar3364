const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existingBtn = document.getElementById("existing");

// Hide button initially
existingBtn.hidden = true;

// Check saved credentials
const savedUsername = localStorage.getItem("username");
const savedPassword = localStorage.getItem("password");

// Show button if credentials exist
if (savedUsername && savedPassword) {
    existingBtn.hidden = false;
}

// Form submit
form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert(`Logged in as ${username.value}`);

    if (checkbox.checked) {

        localStorage.setItem("username", username.value);
        localStorage.setItem("password", password.value);

        existingBtn.hidden = false;

    } else {

        localStorage.removeItem("username");
        localStorage.removeItem("password");

        existingBtn.hidden = true;
    }

});

// Existing user login
existingBtn.addEventListener("click", function() {

    const existingUser = localStorage.getItem("username");

    alert(`Logged in as ${existingUser}`);

});