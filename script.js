const messages = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "You can't resist me!",
    "God no, please nooo!",
    "Don't do it!",
    "I will be heartbroken!",
    "But like really heartbroken!",
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = (currentSize*1.5) + 'px';
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}