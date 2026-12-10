// --- DOM Elements ---
const inputEl = document.getElementById("expressionInput");
const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const autoPlayButton = document.getElementById("autoPlayButton");
const resetButton = document.getElementById("resetButton");
const expressionDisplay = document.getElementById("expressionDisplay");
const resultDiv = document.getElementById("result");
const stackVisual = document.getElementById("stackVisual");
const presetButtons = document.querySelectorAll(".preset-btn");

// --- State Variables ---
let expression = "";
let currentIndex = 0;
let autoPlayInterval = null;
const stack = [];
const bracketMap = { ")": "(", "]": "[", "}": "{" };
const openingBrackets = new Set(["(", "[", "{"]);

// --- Event Listeners ---
startButton.addEventListener("click", startSimulation);
nextButton.addEventListener("click", nextStep);
autoPlayButton.addEventListener("click", toggleAutoPlay);
resetButton.addEventListener("click", resetSimulation);

presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        resetSimulation();
        inputEl.value = btn.dataset.expr;
        startSimulation();
    });
});

// --- Core Functions ---
function startSimulation() {
    expression = inputEl.value.trim();
    if (expression.length === 0) return;

    stopAutoPlay();
    inputEl.disabled = true;
    startButton.style.display = "none";
    nextButton.style.display = "block";
    nextButton.textContent = "Next Step";
    autoPlayButton.style.display = "block";
    resultDiv.innerHTML = "";
    resultDiv.className = "";
    currentIndex = 0;
    stack.length = 0;
    stackVisual.innerHTML = "";

    updateExpressionDisplay();
}

function resetSimulation() {
    stopAutoPlay();
    expression = "";
    currentIndex = 0;
    stack.length = 0;

    inputEl.disabled = false;
    inputEl.value = "";
    startButton.style.display = "block";
    nextButton.style.display = "none";
    nextButton.textContent = "Next Step";
    autoPlayButton.style.display = "none";
    expressionDisplay.innerHTML = "";
    resultDiv.innerHTML = "";
    resultDiv.className = "";
    stackVisual.innerHTML = "";
}

function nextStep() {
    if (currentIndex >= expression.length) {
        finishSimulation();
        return;
    }

    const char = expression[currentIndex];
    const safeChar = escapeHtml(char);
    let isUnbalanced = false;

    if (openingBrackets.has(char)) {
        stack.push(char);
        visualPush(char);
        resultDiv.innerHTML = `Pushing <strong>"${safeChar}"</strong>`;
        resultDiv.className = "";
    } else if (bracketMap[char]) {
        if (stack.length === 0) {
            isUnbalanced = true;
            resultDiv.innerHTML = `Unbalanced: Found <strong> "${safeChar}"</strong>, but stack is empty!`;
        } else {
            const topElement = stack.pop();
            if (topElement !== bracketMap[char]) {
                isUnbalanced = true;
                resultDiv.innerHTML = `Unbalanced: Found <strong> "${safeChar}"</strong>, expected match for <strong> "${escapeHtml(topElement)}"</strong>!`;
            } else {
                visualPop();
                resultDiv.innerHTML = `Popping <strong>"${escapeHtml(topElement)}" </strong> : matches <strong>"${safeChar}"</strong>`;
                resultDiv.className = "";
            }
        }
    } else {
        resultDiv.innerHTML = `Ignoring <strong>${safeChar}</strong>`;
        resultDiv.className = "";
    }

    currentIndex++;
    updateExpressionDisplay();

    if (isUnbalanced) {
        stopAutoPlay();
        resultDiv.className = "unbalanced";
        nextButton.style.display = "none";
        autoPlayButton.style.display = "none";
        return;
    }

    if (currentIndex >= expression.length) {
        nextButton.textContent = "Check Result";
    }
}

function finishSimulation() {
    stopAutoPlay();
    if (stack.length === 0) {
        resultDiv.innerHTML = "Balanced Expression";
        resultDiv.className = "balanced";
    } else {
        resultDiv.innerHTML = "Unbalanced (Stack is not empty)";
        resultDiv.className = "unbalanced";
    }
    nextButton.style.display = "none";
    autoPlayButton.style.display = "none";
}

function toggleAutoPlay() {
    if (autoPlayInterval) {
        stopAutoPlay();
    } else {
        autoPlayButton.textContent = "Pause";
        autoPlayButton.classList.add("playing");
        autoPlayInterval = setInterval(nextStep, 650);
    }
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
    autoPlayButton.textContent = "Auto Play";
    autoPlayButton.classList.remove("playing");
}

// --- Visual Helper Functions ---
function escapeHtml(text) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return text.replace(/[&<>"']/g, (m) => map[m]);
}

function updateExpressionDisplay() {
    if (currentIndex >= expression.length) {
        expressionDisplay.textContent = expression;
        return;
    }

    const before = escapeHtml(expression.substring(0, currentIndex));
    const current = escapeHtml(expression.charAt(currentIndex));
    const after = escapeHtml(expression.substring(currentIndex + 1));

    expressionDisplay.innerHTML = `${before}<span class="highlight">${current}</span>${after}`;
}

function visualPush(char) {
    const item = document.createElement("div");
    item.className = "stack-item";
    item.textContent = char;

    if (char === "(") item.classList.add("paren");
    else if (char === "[") item.classList.add("bracket");
    else if (char === "{") item.classList.add("brace");

    stackVisual.appendChild(item);
    stackVisual.scrollTo({ top: 0, behavior: "smooth" });
}

function visualPop() {
    const item = stackVisual.lastElementChild;
    if (item) {
        item.classList.add("pop-animation");
        setTimeout(() => {
            if (item.parentNode === stackVisual) {
                stackVisual.removeChild(item);
            }
        }, 300);
    }
}

// --- Network Background Canvas ---
const canvas = document.getElementById("networkBackground");
const ctx = canvas.getContext("2d");

let width, height, particles;
const particleCount = 70;
const lineDistance = 120;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
}

function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 1,
            vy: (Math.random() - 0.5) * 1
        });
    }
}

function draw() {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "#58a6ff";
    particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.strokeStyle = "#58a6ff";
    ctx.lineWidth = 0.3;
    for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const distance = Math.hypot(p2.x - p1.x, p2.y - p1.y);

            if (distance < lineDistance) {
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.globalAlpha = 1 - distance / lineDistance;
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    }

    particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
    });

    requestAnimationFrame(draw);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(draw);