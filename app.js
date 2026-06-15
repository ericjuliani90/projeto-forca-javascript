const WORD_BANK = ["COMPUTADOR", "SISTEMAS", "DESENVOLVIMENTO", "ANALISE", "INTERNET"];
let secretWord = "";
let guessedLetters = [];
let errorCount = 0;
let scoreStreak = parseInt(localStorage.getItem('game_streak_saves')) || 0;

const viewWord = document.getElementById("view-word");
const outputPanel = document.getElementById("output-panel");
const virtualKeyboard = document.getElementById("virtual-keyboard");
const triggerReset = document.getElementById("trigger-reset");
const viewStreak = document.getElementById("view-streak");
const canvas = document.getElementById("renderArea");
const paint = canvas.getContext("2d");

function bootstrapGame() {
    secretWord = WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
    guessedLetters = [];
    errorCount = 0;
    
    viewStreak.textContent = scoreStreak;
    outputPanel.textContent = "";
    
    setupGallowsGraphics();
    buildInterfaceKeyboard();
    renderWordProgress();
}

function renderWordProgress() {
    const displayStr = secretWord.split("").map(letter => guessedLetters.includes(letter) ? letter : "_").join(" ");
    viewWord.textContent = displayStr;

    const checkingVictory = secretWord.split("").every(letter => guessedLetters.includes(letter));

    if (checkingVictory) {
        outputPanel.textContent = "🏆 Vitória confirmada! Excelente desempenho.";
        scoreStreak++;
        localStorage.setItem('game_streak_saves', scoreStreak);
        disableAllKeys();
    } else if (errorCount >= 6) {
        outputPanel.textContent = `💥 Fim de jogo! A palavra oculta era: ${secretWord}`;
        scoreStreak = 0;
        localStorage.setItem('game_streak_saves', 0);
        disableAllKeys();
    }
}

function buildInterfaceKeyboard() {
    virtualKeyboard.innerHTML = "";
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(char => {
        const btn = document.createElement("button");
        btn.textContent = char;
        btn.classList.add("key");
        btn.addEventListener("click", () => {
            btn.disabled = true;
            guessedLetters.push(char);
            
            if (!secretWord.includes(char)) {
                errorCount++;
                drawStickmanComponent(errorCount);
            }
            renderWordProgress();
        });
        virtualKeyboard.appendChild(btn);
    });
}

function disableAllKeys() {
    document.querySelectorAll(".key").forEach(b => b.disabled = true);
}

function setupGallowsGraphics() {
    paint.clearRect(0, 0, canvas.width, canvas.height);
    paint.strokeStyle = "#37474f";
    paint.lineWidth = 4;
    paint.beginPath();
    paint.moveTo(10, 170); paint.lineTo(150, 170);
    paint.moveTo(40, 170); paint.lineTo(40, 10);  
    paint.moveTo(40, 10);  paint.lineTo(110, 10); 
    paint.moveTo(110, 10); paint.lineTo(110, 30); 
    paint.stroke();
}

function drawStickmanComponent(step) {
    paint.strokeStyle = "#b0bec5";
    paint.lineWidth = 3;
    paint.beginPath();
    switch(step) {
        case 1: paint.arc(110, 45, 15, 0, Math.PI * 2); break;
        case 2: paint.moveTo(110, 60); paint.lineTo(110, 110); break;
        case 3: paint.moveTo(110, 75); paint.lineTo(90, 95); break;  
        case 4: paint.moveTo(110, 75); paint.lineTo(130, 95); break; 
        case 5: paint.moveTo(110, 110); paint.lineTo(90, 145); break;
        case 6: paint.moveTo(110, 110); paint.lineTo(130, 145); break;
    }
    paint.stroke();
}

triggerReset.addEventListener("click", bootstrapGame);
bootstrapGame();