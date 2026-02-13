document.addEventListener("DOMContentLoaded", function () {

    var formInputs = document.querySelectorAll("#username, #email, #password");
    formInputs.forEach(function (input) {
        input.addEventListener("focus", function () { this.style.backgroundColor = "#fffae0"; });
        input.addEventListener("blur", function () { this.style.backgroundColor = "white"; });
    });

    var form = document.getElementById("signup-form");
    var usernameEl = document.getElementById("username");
    var emailEl = document.getElementById("email");
    var passwordEl = document.getElementById("password");
    var termsEl = document.getElementById("terms");
    var errorUsername = document.getElementById("error-username");
    var errorEmail = document.getElementById("error-email");
    var errorPassword = document.getElementById("error-password");
    var errorTerms = document.getElementById("error-terms");

    function showError(span, input, msg) {
        span.textContent = msg;
        span.style.display = "block";
        input.classList.add("error-border");
    }
    function clearError(span, input) {
        span.textContent = "";
        span.style.display = "none";
        input.classList.remove("error-border");
    }

    function validEmail(s) {
        var t = (s && s.trim()) || "";
        var i = t.indexOf("@"), j = t.lastIndexOf(".");
        return i > 0 && j > i + 1 && j < t.length - 1;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearError(errorUsername, usernameEl);
        clearError(errorEmail, emailEl);
        clearError(errorPassword, passwordEl);
        clearError(errorTerms, termsEl);

        var ok = true;
        if (!usernameEl.value.trim()) { showError(errorUsername, usernameEl, "Username is required"); ok = false; }
        if (!emailEl.value.trim() || !validEmail(emailEl.value)) { showError(errorEmail, emailEl, "Enter a valid email address"); ok = false; }
        if (passwordEl.value.length < 8) { showError(errorPassword, passwordEl, "Password must be at least 8 characters"); ok = false; }
        if (!termsEl.checked) { showError(errorTerms, termsEl, "You must accept the terms"); ok = false; }

        if (ok) alert("Registration successful! Welcome to the Travel Photo Club.");
    });

    var thumbs = document.querySelectorAll(".thumb");
    var captionEl = document.getElementById("image-caption");

    function selectThumb(thumb) {
        thumbs.forEach(function (t) { t.classList.remove("expanded"); });
        thumb.classList.add("expanded");
        var city = thumb.getAttribute("data-city") || (thumb.querySelector("img") && thumb.querySelector("img").getAttribute("alt")) || "";
        captionEl.textContent = "You selected: " + (city || "Unknown");
    }

    thumbs.forEach(function (thumb) {
        thumb.addEventListener("click", function () { selectThumb(thumb); });
        thumb.addEventListener("keydown", function (e) {
            if (e.key === "Enter") { e.preventDefault(); selectThumb(thumb); }
        });
    });
});
