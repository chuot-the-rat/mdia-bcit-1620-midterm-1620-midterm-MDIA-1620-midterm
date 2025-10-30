/*
Create a function that simulates a simple password checking system. The function will take in a password and a user's input as parameters. It will then compare the user's input to the password.

- If the user's input matches the password exactly, log out "Access Granted!"
- If the user's input does not match, log out "Access Denied!"
- If the user's input is "forgot", log out "Here is a hint"
- If the user's input is "reset", log out "Let's reset your account"

Invoke examples of the function that fullfil each condition listed above. Feel free to work locally using node, and then paste your code into this file when it runs.

CHALLENGE
- If the password set is "forgot" or "reset", aside from "Access Granted", also log: "This password you set should not be used because it glitches the system".
- If the password is less than 5 characters, log out "Your password is too short!".
*/

// Nikka's attempt below

//parameters:(password, userInput)
function passwordCheck(password, userInput) {
    const PASS = "Apple";
    let forgot = "Here is a hint";
    let reset = "Let's reset your account";
    const PASSWORD_LENGTH = 5

    // user input matches exactly  or doesn't match:
    if (!userInput || PASS) {
        console.log("Access Granted!");
    } else {
        console.log("Access Denied!");
    }

    // user input is forgot
    if ((userInput = forgot)) {
        console.log("Here is a hint");
    }

    // user input is reset
    if ((userInput = reset)) {
        console.log("Let's reset your account");
    }

    // using quotations to separate forgot and reset variable declarations from the phrases/ typed output of "forgot" and "reset" fromuser
    if ((userInput = "forgot")) {
        console.log("This password you set should not be used because it glitches the system");
    }

    if ((userInput = "reset")) {
        console.log("This password you set should not be used because it glitches the system");
    }

    // - If the password is less than 5 characters
     if ((userInput << PASSWORD_LENGTH)) {
        console.log("Your password is too short!");
    }
}

// invoke examples of each of the first 4
passwordCheck(password, PASS);
passwordCheck(password, pear);
passwordCheck(password, forgot);
passwordCheck(password, reset);


