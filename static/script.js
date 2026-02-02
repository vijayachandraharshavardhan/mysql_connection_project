document.addEventListener("DOMContentLoaded", () => {
    const animcon = document.getElementById("animcon");
    const hands = document.getElementById("hands");

    const emailInput =
        document.querySelector('input[type="email"], input[type="text"]');
    const passwordInput =
        document.querySelector('input[type="password"]');

    if (!animcon || !hands) return;

    // 🙈 CLOSE EYES (PASSWORD FOCUS)
    function closeye() {
        animcon.style.backgroundImage =
            "url('https://raw.githubusercontent.com/naaficodes/Monkey-Login/master/images/monkey_pwd.gif')";
        hands.style.marginTop = "0%";
    }

    // 👀 OPEN EYES (EMAIL / USERNAME)
    function openeye() {
        animcon.style.backgroundImage =
            "url('https://raw.githubusercontent.com/naaficodes/Monkey-Login/master/images/monkey.gif')";
        hands.style.marginTop = "110%";
    }

    if (emailInput) {
        emailInput.addEventListener("focus", openeye);
        emailInput.addEventListener("input", openeye);
    }

    if (passwordInput) {
        passwordInput.addEventListener("focus", closeye);
        passwordInput.addEventListener("blur", openeye);
    }
});
