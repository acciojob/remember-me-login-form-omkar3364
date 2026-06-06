//your JS code here. If required.
const form = document.getElementById("loginForm");
        const username = document.getElementById("username");
        const password = document.getElementById("password");
        const checkbox = document.getElementById("checkbox");
        const existingBtn = document.getElementById("existing");

        // Check if credentials already exist
        const savedUsername = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        if (savedUsername && savedPassword) {
            existingBtn.style.display = "block";
        }

        // Form Submit
        form.addEventListener("submit", function(event) {

            event.preventDefault();

            alert(`Logged in as ${username.value}`);

            if (checkbox.checked) {

                localStorage.setItem("username", username.value);
                localStorage.setItem("password", password.value);

            } else {

                localStorage.removeItem("username");
                localStorage.removeItem("password");

            }

        });

        // Existing User Login
        existingBtn.addEventListener("click", function() {

            const existingUser = localStorage.getItem("username");

            alert(`Logged in as ${existingUser}`);

        });
