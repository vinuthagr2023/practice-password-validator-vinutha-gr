const readlineSync = require("readline-sync");

let password;
let isValid = false;

do {
    password = readlineSync.question("Enter a password: ");

    let hasUppercase = false;
    let hasNumber = false;

    // Check each character
    for (let char of password) {
        if (char >= "A" && char <= "Z") {
            hasUppercase = true;
        }
        if (char >= "0" && char <= "9") {
            hasNumber = true;
        }
    }

    // Check all conditions
    if (
        password.length >= 8 &&
        hasUppercase &&
        hasNumber
    ) {
        isValid = true;
        console.log("✅ Password is valid. You are successful!");
    } else {
        console.log("❌ Password does not meet requirements. Try again.");
    }

} while (!isValid);