// ======================
// Elements
// ======================

const overlay = document.getElementById("overlay");

const overlayBtn = document.getElementById("overlayBtn");

const signUpForm = document.getElementById("signUpForm");

const signInForm = document.getElementById("signInForm");

let loginMode = false;
// ======================
// Overlay Button Click
// ======================

overlayBtn.addEventListener("click", function () {

    if (!loginMode) {

        // Move Blue Panel Right
        overlay.classList.remove("left-0");
        overlay.classList.add("left-1/2");

        // Hide Sign Up
        signUpForm.classList.add("opacity-0");
        signUpForm.classList.add("pointer-events-none");

        // Show Sign In
        signInForm.classList.remove("opacity-0");
        signInForm.classList.remove("pointer-events-none");

        // Change Text
        overlay.querySelector("h2").innerHTML = "Hello, Friend!";
        overlay.querySelector("p").innerHTML =
            "Enter your personal details and start your journey with us.";

        overlayBtn.innerHTML = "SIGN UP";

        loginMode = true;

    } else {

        // Move Blue Panel Left
        overlay.classList.remove("left-1/2");
        overlay.classList.add("left-0");

        // Show Sign Up
        signUpForm.classList.remove("opacity-0");
        signUpForm.classList.remove("pointer-events-none");

        // Hide Sign In
        signInForm.classList.add("opacity-0");
        signInForm.classList.add("pointer-events-none");

        // Change Text
        overlay.querySelector("h2").innerHTML = "Welcome Back!";
        overlay.querySelector("p").innerHTML =
            "Stay connected with us by logging into your account.";

        overlayBtn.innerHTML = "SIGN IN";

        loginMode = false;

    }

});