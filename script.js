const gameContainer = document.getElementById("game-container");
const runButton = document.getElementById("run-btn");
const scoreLabel = document.getElementById("score");
const messageLabel = document.getElementById("message");

let clicks = 0;
let lastEscapeTime = 0;

function moveButtonRandomly() {
    const maxLeft = Math.max(0, gameContainer.clientWidth - runButton.offsetWidth);
    const maxTop = Math.max(0, gameContainer.clientHeight - runButton.offsetHeight);

    runButton.style.left = `${Math.random() * maxLeft}px`;
    runButton.style.top = `${Math.random() * maxTop}px`;
}

function handleButtonClick() {
    clicks += 1;
    scoreLabel.textContent = `Kliknięcia: ${clicks}`;
    if (clicks === 5) {
        messageLabel.textContent = "Gratulacje! Udało Ci się kliknąć 5 razy!";
    }
    moveButtonRandomly();
}

gameContainer.addEventListener("pointermove", (event) => {
    const now = Date.now();
    if (now - lastEscapeTime < 400) return;

    const buttonBounds = runButton.getBoundingClientRect();
    const distanceX = Math.max(buttonBounds.left - event.clientX, 0, event.clientX - buttonBounds.right);
    const distanceY = Math.max(buttonBounds.top - event.clientY, 0, event.clientY - buttonBounds.bottom);

    if (Math.hypot(distanceX, distanceY) < 70) {
        lastEscapeTime = now;
        moveButtonRandomly();
    }
});

runButton.addEventListener("click", handleButtonClick);
