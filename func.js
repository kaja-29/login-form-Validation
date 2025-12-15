
        var form = document.getElementById("form");
        var Username = document.getElementById("Username");
        var Email = document.getElementById("Email");
        var password = document.getElementById("password");
        var password2 = document.getElementById("password2");

        form.addEventListener('submit', (e) => {
            e.preventDefault() // this is helps to prevent load the browser
            validinput(); // <---- we creating here a function to trim and validate
        });
        function validinput() {
            const Usernameval = Username.value.trim();
            const Emailval = Email.value.trim();
            const passwordval = password.value.trim();
            const password2val = password2.value.trim();

            if (Usernameval === '') // <--- if username is empty below condition will be applied
            {
                setError(Username, 'Enter a valid Username') // <--- again we create a one function with 
                // consist of one element name and messege 
            }
            else {
                setsuccess(Username); // if everything valid the setsuces function condition will apply
            }

            if (Emailval === '') {
                setError(Email, 'Enter your Email');
            }

            else if (!isEmail(Emailval)) {
                setError(Email, 'Pls Check & Give valid Email');
            }

            else {
                setsuccess(Email);
            }

            function isEmail(email) {
                return /^[a-z0-9]+(\.[a-z0-9]+)*@gmail\.com$/.test(email);
            }

            if (passwordval === '') {
                setError(password, 'Enter your password');
            }

            else {
                setsuccess(password);
            }

            if (password2val === '') {
                setError(password2, 'confirm your password');
            }

            else if (passwordval !== password2val) {
                setError(password2, 'Enter the same password')
            }

            else {
                setsuccess(password2)
            }

            if (Usernameval !== '' &&
                isEmail(Emailval) &&
                passwordval !== '' &&
                password2val !== '' &&
                passwordval === password2val
            ) { alert("Account Successfully Created !") }

            else {
                alert("Please fix the errors in the form.")
            };
        };

        function setError(input, message) {
            const fromcontrol = input.parentElement;
            const info = fromcontrol.querySelector('small');
            fromcontrol.className = 'form-father error';
            info.innerText = message;
        }

        function setsuccess(input) {
            const fromcontrol = input.parentElement;
            fromcontrol.className = 'form-father success';

        }