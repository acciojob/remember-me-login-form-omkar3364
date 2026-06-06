const form = document.getElementById("loginForm");
        const username = document.getElementById("username");
        const password = document.getElementById("password");
        const checkbox = document.getElementById("checkbox");
        const existingBtn = document.getElementById("existing");

        // Check saved data
        const savedUsername = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        if (savedUsername && savedPassword) {
            existingBtn.style.display = "block";
        }

        // Form submit
        form.addEventListener("submit", function(event) {

            event.preventDefault();

            if (checkbox.checked) {

			    localStorage.setItem("username", username.value);
			    localStorage.setItem("password", password.value);
			
			    existingBtn.style.display = "block";
			
			} else {

			    localStorage.removeItem("username");
			    localStorage.removeItem("password");
			
			    existingBtn.style.display = "none";
			
			}

            alert(`Logged in as ${username.value}`);

        });

        // Existing user login
        existingBtn.addEventListener("click", function() {

            const existingUser = localStorage.getItem("username");

            alert(`Logged in as ${existingUser}`);

        });
