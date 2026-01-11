if (window.location.pathname.includes("loan.html")) {
    if (!localStorage.getItem("loggedInUser")) {
        window.location.href = "login.html";
    }
}

function register() {
    let user = {
        name: name.value,
        email: email.value,
        password: password.value
    };

    if (localStorage.getItem(user.email)) {
        alert("User already exists");
        return;
    }

    localStorage.setItem(user.email, JSON.stringify(user));
    alert("Registered Successfully");
    window.location.href = "login.html";
}

function login() {
    let user = JSON.parse(localStorage.getItem(email.value));

    if (user && user.password === password.value) {
        localStorage.setItem("loggedInUser", user.email);
        window.location.href = "loan.html";
    } else {
        alert("Invalid login");
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
