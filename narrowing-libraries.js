import axios, {} from "axios";
import bcrypt from "bcryptjs";
import emoji from "emoji-random";
function displayInfo(info) {
    if (typeof info === "string") {
        console.log(info.toUpperCase()); // no errors :)
    }
    else {
        console.log(info); // Error: Property 'toUpperCase' does not exist on type 'number'.
    }
}
function displayWelcomeMessage(userName, favDrink) {
    !favDrink
        ? console.log("Hi " + userName)
        : console.log(`Hi ${userName}, would you like some ${favDrink.toUpperCase()} ?`); // Error: 'favDrink' is possibly 'undefined'.
}
displayWelcomeMessage("Alice", "tea");
displayWelcomeMessage("Bob");
let message;
// some code where we may set the value of 'message'...
// (for example, invoking a function or getting that info from an external API)
let numberOfCharacters = message?.length; // Error: 'message' is possibly 'undefined'
// option 1: type assertion with 'as' keyword
const a = "loading";
// option 2: type assertion with angle-brackets syntax
const b = "loading";
const playerOne = {
    name: "Alice",
    theme: "dark",
    status: "online",
};
const statusA = playerOne.status;
if (typeof statusA === "string") {
    console.log(statusA.toUpperCase()); // Error: Property 'toUpperCase' does not exist on type 'string | number'.
}
// const buttonElm = document.querySelector("#submit-btn")
// if (buttonElm instanceof HTMLButtonElement) {
//   buttonElm.disabled = true
// }
// one liner approach 😎
// (document.getElementById("submit-btn") as HTMLButtonElement).disabled = true;
async function getPosts() {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        console.log(response.data);
        // console.log(response.headers)
    }
    catch (error) {
        console.log(error);
    }
}
getPosts();
const salts = await bcrypt.genSalt(10);
const hashedPass = await bcrypt.hash("pass123", salts);
console.log(emoji.random());
//# sourceMappingURL=narrowing-libraries.js.map