
function showMood(mood) {
    document.getElementById("moodResult").innerText =
        "Your selected mood: " + mood + " ❤️";
}

const quotes = [
    "Believe in yourself. You can do anything!",
    "Every day is a fresh start.",
    "Smile! Beautiful things are coming.",
    "Never give up on your dreams.",
    "You are stronger than you think!"
];

function newQuote() {
    let random = Math.floor(Math.random() * quotes.length);
    document.getElementById("quoteText").innerText = quotes[random];
}

const jokes = [
    "Why did the computer go to the doctor? It had a virus! 😂",
    "Why was the math book sad? It had too many problems! 🤣",
    "What do you call a sleeping computer? A nap-top! 😴",
    "Why did the student bring a ladder? To go to high school! 😂"
];

function newJoke() {
    let random = Math.floor(Math.random() * jokes.length);
    document.getElementById("jokeText").innerText = jokes[random];
}
