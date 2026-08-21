const passwordBox = document.getElementById("password");

const lengthSlider = document.getElementById("length");

const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");

const lowercase = document.getElementById("lowercase");

const numbers = document.getElementById("numbers");

const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");

const copyBtn = document.getElementById("copyBtn");


const upperChars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowerChars =
    "abcdefghijklmnopqrstuvwxyz";

const numberChars =
    "0123456789";

const symbolChars =
    "!@#$%^&*()_+";


lengthSlider.addEventListener("input", function () {

    lengthValue.textContent =
        lengthSlider.value;

});


function getRandomCharacter(characters) {

    const randomIndex =
        Math.floor(
            Math.random() * characters.length
        );

    return characters[randomIndex];

}


function generatePassword() {

    let characterPool = "";

    let password = "";

    const length =
        Number(lengthSlider.value);


    // Add selected character groups

    if (uppercase.checked) {

        characterPool += upperChars;

        password +=
            getRandomCharacter(upperChars);

    }


    if (lowercase.checked) {

        characterPool += lowerChars;

        password +=
            getRandomCharacter(lowerChars);

    }


    if (numbers.checked) {

        characterPool += numberChars;

        password +=
            getRandomCharacter(numberChars);

    }


    if (symbols.checked) {

        characterPool += symbolChars;

        password +=
            getRandomCharacter(symbolChars);

    }


    if (characterPool === "") {

        alert(
            "Please select at least one option!"
        );

        return;

    }


    // Fill remaining password length

    while (password.length < length) {

        password +=
            getRandomCharacter(characterPool);

    }


    // Shuffle password

    password =
        password
            .split("")
            .sort(() => Math.random() - 0.5)
            .join("");


    passwordBox.value = password;

    checkStrength(password);

}


function checkStrength(password) {

    let score = 0;


    if (password.length >= 8) {

        score++;

    }


    if (password.length >= 12) {

        score++;

    }


    if (/[A-Z]/.test(password)) {

        score++;

    }


    if (/[a-z]/.test(password)) {

        score++;

    }


    if (/[0-9]/.test(password)) {

        score++;

    }


    if (/[!@#$%^&*()_+]/.test(password)) {

        score++;

    }


    const strengthBar =
        document.getElementById(
            "strengthBar"
        );

    const strengthText =
        document.getElementById(
            "strengthText"
        );


    if (score <= 2) {

        strengthBar.style.width = "33%";

        strengthBar.style.background = "red";

        strengthText.textContent = "Weak";

        strengthText.style.color = "red";

    }

    else if (score <= 4) {

        strengthBar.style.width = "66%";

        strengthBar.style.background = "orange";

        strengthText.textContent = "Medium";

        strengthText.style.color = "orange";

    }

    else {

        strengthBar.style.width = "100%";

        strengthBar.style.background = "green";

        strengthText.textContent = "Strong";

        strengthText.style.color = "green";

    }

}


generateBtn.addEventListener(
    "click",
    generatePassword
);


copyBtn.addEventListener(
    "click",
    function () {

        if (passwordBox.value === "") {

            alert(
                "Generate a password first!"
            );

            return;

        }

        navigator.clipboard.writeText(
            passwordBox.value
        );

        copyBtn.textContent = "✓";

        setTimeout(function () {

            copyBtn.textContent = "📋";

        }, 1500);

    }
);


// Generate password when page loads

generatePassword();