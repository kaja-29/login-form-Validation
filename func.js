
var form = document.getElementById("form");
var Username = document.getElementById("Username");
var Email = document.getElementById("Email");
var password = document.getElementById("password");
var password2 = document.getElementById("password2");



form.addEventListener('submit', (e) => {
    e.preventDefault(); // this is helps to prevent load the browser
    // <---- we creating here a function to trim and validate
    content();

    let usernameVal = Username.value.trim();
    let emailVal = Email.value.trim();
    let passVal = password.value.trim();
    let pass2Val = password2.value.trim();

    if (usernameVal !== "" && emailVal !== "" &&
        passVal !== "" && passVal === pass2Val
    ) {
        alert("Thanks for Submitting");
        document.querySelectorAll(".form-father").forEach(control => {
            control.classList.remove('success', 'error');
        })
        let data = {
            username: usernameVal, Email: emailVal, password: passVal
        }

        let store = JSON.parse(localStorage.getItem("Data")) || [];
        store.push(data);

        localStorage.setItem("Data",JSON.stringify(store));
        form.reset();
    }

    else {
        alert("pls enter all details")
    };
});

function content() {
    validUsername();
    validEmail();
    validpassword1();
    validpassword2();
}

Username.addEventListener("input", validUsername);
Email.addEventListener("input", validEmail);
password.addEventListener("input", validpassword1);
password2.addEventListener("input", validpassword2);


function validUsername() {
    const Usernameval = Username.value.trim();
    if (Usernameval === '') {
        setError(Username, "Enter an valid Username");
    }
    else {
        setsuccess(Username);
    }
}

function validEmail() {
    const Emailval = Email.value.trim();
    if (Emailval === '') {
        setError(Email, "Enter an valid Email")
    }

    else if (!isEmail(Emailval)) {
        setError(Email, "Enter an valid Email")
    }

    else {
        setsuccess(Email)
    }

    function isEmail(email) {
        return /^[a-z0-9]+(\.[a-z0-9]+)*@gmail\.com$/.test(email);
    }

};

function validpassword1() {
    const password1val = password.value.trim();
    if (password1val === '') {
        setError(password, "Password cannot be empty");
    }
    else {
        setsuccess(password);
    }
}

function validpassword2() {
    const password1val = password.value.trim();
    const password2val = password2.value.trim();
    if (password2val === '') {
        setError(password2, "Enter an valid password");
    }

    else if (password1val !== password2val) {
        setError(password2, "Pls enter an same password here")
    }
    else {
        setsuccess(password2);
    }
}






function setError(input, message) {
    const fromcontrol = input.parentElement;

    const info = fromcontrol.querySelector('small');
    fromcontrol.classList.remove('success');
    fromcontrol.classList.add('error');
    info.innerText = message;
}

function setsuccess(input) {
    const fromcontrol = input.parentElement;

    fromcontrol.classList.remove('error');
    fromcontrol.classList.add('success');

}



