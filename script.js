// Select elements
const enterBtn = document.getElementById('enter-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const mainContent = document.getElementById('main-content');
const welcomeAudio = document.getElementById('welcome-audio');

// Click event for Enter button
enterBtn.addEventListener('click', () => {

    // Hide welcome screen
    welcomeScreen.style.display = 'none';

    // Show main content
    mainContent.style.display = 'block';

    // Play audio
    welcomeAudio.play().catch(error => {
        console.log("Autoplay blocked, user interaction required:", error);
    });

});

// Founder Note Fade-in on scroll
const founderSection = document.getElementById('founder-note');

window.addEventListener('scroll', () => {
    const sectionTop = founderSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if(sectionTop < screenHeight - 100){
        founderSection.classList.add('fade-in', 'show');
    }
});


// About Images Fade-in on Scroll
const aboutImages = document.querySelectorAll('.about-image');

window.addEventListener('scroll', () => {
    aboutImages.forEach(img => {
        const imgTop = img.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(imgTop < screenHeight - 100){
            img.classList.add('show');
        }
    });
});

// PDF Cards Fade-in on Scroll
const pdfCards = document.querySelectorAll('.pdf-card');

window.addEventListener('scroll', () => {
    pdfCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(cardTop < screenHeight - 100){
            card.classList.add('show');
        }
    });
});

// Guess the Number Game
let randomNumber = Math.floor(Math.random() * 100) + 1;
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const gameMessage = document.getElementById('gameMessage');

guessBtn.addEventListener('click', () => {
    const userGuess = Number(guessInput.value);

    if(!userGuess || userGuess < 1 || userGuess > 100){
        gameMessage.textContent = "Please enter a number between 1 and 100.";
        gameMessage.style.color = "red";
        return;
    }

    if(userGuess === randomNumber){
        gameMessage.textContent = `🎉 Correct! The number was ${randomNumber}. Try again!`;
        gameMessage.style.color = "green";
        randomNumber = Math.floor(Math.random() * 100) + 1; // reset game
    } else if(userGuess < randomNumber){
        gameMessage.textContent = "📈 Too low! Try a higher number.";
        gameMessage.style.color = "#1E3A8A";
    } else {
        gameMessage.textContent = "📉 Too high! Try a lower number.";
        gameMessage.style.color = "#1E3A8A";
    }
});


// Catch the Ball Game
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let paddleWidth = 60;
let paddleHeight = 10;
let paddleX = (canvas.width - paddleWidth)/2;

let ballRadius = 10;
let x = canvas.width / 2; // start ball at horizontal center
let y = 0;
let dy = 2;

let rightPressed = false;
let leftPressed = false;

const catchMessage = document.getElementById("catchMessage");
let score = 0;

// Keyboard controls
document.addEventListener("keydown", (e) => {
    if(e.key === "ArrowRight") rightPressed = true;
    if(e.key === "ArrowLeft") leftPressed = true;
});
document.addEventListener("keyup", (e) => {
    if(e.key === "ArrowRight") rightPressed = false;
    if(e.key === "ArrowLeft") leftPressed = false;
});

// Touch controls for mobile
canvas.addEventListener("touchmove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const touchX = e.touches[0].clientX - rect.left;
    paddleX = touchX - paddleWidth/2;
});

function drawBall(){
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI*2);
    ctx.fillStyle = "#2563EB";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle(){
    ctx.beginPath();
    ctx.rect(paddleX, canvas.height - paddleHeight - 5, paddleWidth, paddleHeight);
    ctx.fillStyle = "#1E3A8A";
    ctx.fill();
    ctx.closePath();
}

function draw(){
    ctx.clearRect(0,0,canvas.width, canvas.height);
    drawBall();
    drawPaddle();

    // Ball movement
    y += dy;

    // Paddle movement
    if(rightPressed && paddleX < canvas.width - paddleWidth){
        paddleX += 5;
    }
    if(leftPressed && paddleX > 0){
        paddleX -= 5;
    }

    // Collision detection
    if(y + ballRadius > canvas.height - paddleHeight - 5){
        if(x > paddleX && x < paddleX + paddleWidth){
            score++;
            catchMessage.textContent = "🎯 Score: " + score;
            y = 0;
            x = Math.random() * (canvas.width - ballRadius*2) + ballRadius;
        } else {
            catchMessage.textContent = "💥 Missed! Score: " + score;
            y = 0;
            x = Math.random() * (canvas.width - ballRadius*2) + ballRadius;
        }
    }

    requestAnimationFrame(draw);
}

// Catch the Ball Game with Start, Pause, Stop
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");

let animationId; // to store requestAnimationFrame
let gameRunning = false;

// Draw function (existing)
function draw(){
    ctx.clearRect(0,0,canvas.width, canvas.height);
    drawBall();
    drawPaddle();

    if(!gameRunning) return; // stop updating if paused/stopped

    // Ball movement
    y += dy;

    // Paddle movement
    if(rightPressed && paddleX < canvas.width - paddleWidth){
        paddleX += 5;
    }
    if(leftPressed && paddleX > 0){
        paddleX -= 5;
    }

    // Collision detection
    if(y + ballRadius > canvas.height - paddleHeight - 5){
        if(x > paddleX && x < paddleX + paddleWidth){
            score++;
            catchMessage.textContent = "🎯 Score: " + score;
            y = 0;
            x = Math.random() * (canvas.width - ballRadius*2) + ballRadius;
        } else {
            catchMessage.textContent = "💥 Missed! Score: " + score;
            y = 0;
            x = Math.random() * (canvas.width - ballRadius*2) + ballRadius;
        }
    }

    animationId = requestAnimationFrame(draw);
}

// Start button
startBtn.addEventListener('click', () => {
    if(!gameRunning){
        gameRunning = true;
        draw(); // start the loop
    }
});

// Pause button
pauseBtn.addEventListener('click', () => {
    gameRunning = false; // stops updates but keeps canvas visible
});

// Stop button
stopBtn.addEventListener('click', () => {
    gameRunning = false;
    cancelAnimationFrame(animationId);
    score = 0;
    catchMessage.textContent = "Game stopped. Score reset.";
    y = 0;
    x = canvas.width / 2;
    paddleX = (canvas.width - paddleWidth)/2;
    ctx.clearRect(0,0,canvas.width,canvas.height); // clear canvas
    drawBall();
    drawPaddle();
});

draw();


// Memory Card Matching Game
const memoryGrid = document.getElementById("memoryGrid");
const memoryMessage = document.getElementById("memoryMessage");

// Emoji pairs for cards
const cardValues = ["🍎","🍌","🍇","🍉","🍓","🍒","🥝","🍍"];
let cardsArray = [...cardValues, ...cardValues]; // duplicate for pairs

// Shuffle array
cardsArray.sort(() => 0.5 - Math.random());

// Generate cards
cardsArray.forEach((value, index) => {
    const card = document.createElement("div");
    card.classList.add("memory-card");
    card.dataset.value = value;
    card.textContent = "?"; // hide value initially
    memoryGrid.appendChild(card);
});

let flippedCards = [];
let matchedPairs = 0;

// Card click event
memoryGrid.addEventListener("click", e => {
    const clicked = e.target;
    if(!clicked.classList.contains("memory-card") || clicked.classList.contains("flipped")){
        return;
    }

    clicked.classList.add("flipped");
    clicked.textContent = clicked.dataset.value;
    flippedCards.push(clicked);

    if(flippedCards.length === 2){
        if(flippedCards[0].dataset.value === flippedCards[1].dataset.value){
            // Match found
            matchedPairs++;
            flippedCards = [];
            memoryMessage.textContent = `Matched Pairs: ${matchedPairs}`;
            if(matchedPairs === cardValues.length){
                memoryMessage.textContent = "🎉 Congratulations! You matched all pairs!";
            }
        } else {
            // Not a match
            setTimeout(() => {
                flippedCards.forEach(card => {
                    card.classList.remove("flipped");
                    card.textContent = "?";
                });
                flippedCards = [];
            }, 800);
        }
    }
});


