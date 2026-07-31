// Application State
let state = {
    currentScreen: 'dash',
    stats: {
        solved: 0,
        correct: 0,
        wrong: 0,
        streak: 0,
        maxStreak: 0
    },
    quiz: {
        activeQuestions: [],
        currentIndex: 0,
        correctCount: 0,
        wrongCount: 0,
        emptyCount: 0,
        startTime: null,
        answered: false,
        timerInterval: null,
        timeLimit: 30,
        timeRemaining: 30,
        isTimed: false
    },
    flashcards: {
        activeCards: [],
        currentIndex: 0,
        isFlipped: false
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    loadStats();
    updateDashboardStats();
    initFlashcards();
    initCountdown();
});

// Load stats from localStorage
function loadStats() {
    const saved = localStorage.getItem('tarih_quiz_stats');
    if (saved) {
        try {
            state.stats = JSON.parse(saved);
        } catch (e) {
            console.error("Failed to parse saved stats, using default", e);
        }
    }
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('tarih_quiz_stats', JSON.stringify(state.stats));
}

// Update dashboard text elements
function updateDashboardStats() {
    document.getElementById('stat-solved').innerText = state.stats.solved;
    const accuracy = state.stats.solved > 0 
        ? Math.round((state.stats.correct / state.stats.solved) * 100) 
        : 0;
    document.getElementById('stat-accuracy').innerText = accuracy + '%';
    document.getElementById('stat-streak').innerText = state.stats.streak;
}

// Navigation screen switcher
function switchScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    // Show target screen
    const target = document.getElementById(`screen-${screenId}`);
    if (target) {
        target.classList.add('active');
        state.currentScreen = screenId;
    }

    // Toggle navigation tab active classes
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    if (screenId === 'dash') {
        document.getElementById('tab-dash').classList.add('active');
        updateDashboardStats();
    } else if (screenId === 'cards') {
        document.getElementById('tab-cards').classList.add('active');
        resetFlashcardState();
    }
}

// --- QUIZ LOGIC ---

// Start quiz using UI configurations
function startQuiz() {
    const category = document.getElementById('setup-category').value;
    const count = parseInt(document.getElementById('setup-count').value);
    const mode = document.getElementById('setup-mode').value;

    // Filter questions by category
    let pool = [...QUESTIONS];
    if (category !== 'all') {
        pool = pool.filter(q => q.category === category);
    }

    // Shuffle pool
    pool.sort(() => Math.random() - 0.5);

    // Slice pool to selected question count
    state.quiz.activeQuestions = pool.slice(0, Math.min(count, pool.length));
    state.quiz.currentIndex = 0;
    state.quiz.correctCount = 0;
    state.quiz.wrongCount = 0;
    state.quiz.emptyCount = 0;
    state.quiz.startTime = new Date();
    state.quiz.isTimed = (mode === 'timed');
    
    // Switch to quiz screen
    switchScreen('quiz');
    showQuestion();
}

// Quit active quiz session
function quitQuiz() {
    if (confirm("Mevcut sınav oturumunu sonlandırmak istediğinizden emin misiniz? İlerlemeniz kaydedilmeyecek.")) {
        clearInterval(state.quiz.timerInterval);
        switchScreen('dash');
    }
}

// Render active question and options
function showQuestion() {
    state.quiz.answered = false;
    
    // Hide next button and mnemonic box
    document.getElementById('btn-next').style.display = 'none';
    document.getElementById('quiz-mnemonic-box').classList.remove('active');

    const currentQuestion = state.quiz.activeQuestions[state.quiz.currentIndex];
    
    // Update progress bar
    const progressPercent = (state.quiz.currentIndex / state.quiz.activeQuestions.length) * 100;
    document.getElementById('quiz-progress-fill').style.width = `${progressPercent}%`;

    // Set texts
    document.getElementById('q-category').innerText = currentQuestion.category;
    document.getElementById('q-counter').innerText = `Soru: ${state.quiz.currentIndex + 1}/${state.quiz.activeQuestions.length}`;
    document.getElementById('q-text').innerText = currentQuestion.question;

    // Generate choices
    const choicesContainer = document.getElementById('q-choices');
    choicesContainer.innerHTML = '';

    const sortedKeys = ['A', 'B', 'C', 'D', 'E'];
    sortedKeys.forEach(key => {
        const optionText = currentQuestion.options[key];
        if (optionText) {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.innerHTML = `
                <div class="choice-prefix">${key}</div>
                <div class="choice-text">${optionText}</div>
            `;
            btn.onclick = () => selectChoice(key, btn);
            choicesContainer.appendChild(btn);
        }
    });

    // Handle timer
    const timerContainer = document.getElementById('quiz-timer');
    if (state.quiz.isTimed) {
        timerContainer.style.display = 'flex';
        state.quiz.timeRemaining = state.quiz.timeLimit;
        document.getElementById('timer-sec').innerText = state.quiz.timeRemaining;
        timerContainer.classList.remove('danger');
        
        clearInterval(state.quiz.timerInterval);
        state.quiz.timerInterval = setInterval(() => {
            state.quiz.timeRemaining--;
            document.getElementById('timer-sec').innerText = state.quiz.timeRemaining;

            if (state.quiz.timeRemaining <= 10) {
                timerContainer.classList.add('danger');
            }

            if (state.quiz.timeRemaining <= 0) {
                clearInterval(state.quiz.timerInterval);
                timeOutQuestion();
            }
        }, 1000);
    } else {
        timerContainer.style.display = 'none';
    }
}

// User selects a choice
function selectChoice(selectedKey, selectedBtn) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;
    clearInterval(state.quiz.timerInterval);

    const currentQuestion = state.quiz.activeQuestions[state.quiz.currentIndex];
    const isCorrect = (selectedKey === currentQuestion.answer);

    // Disable all options
    const buttons = document.querySelectorAll('#q-choices .choice-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        const prefix = btn.querySelector('.choice-prefix').innerText;
        // Highlight correct one
        if (prefix === currentQuestion.answer) {
            btn.classList.add('correct');
        }
    });

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        state.quiz.correctCount++;
        state.stats.correct++;
        state.stats.streak++;
        if (state.stats.streak > state.stats.maxStreak) {
            state.stats.maxStreak = state.stats.streak;
        }
    } else {
        selectedBtn.classList.add('wrong');
        state.quiz.wrongCount++;
        state.stats.wrong++;
        state.stats.streak = 0;
    }

    state.stats.solved++;
    saveStats();

    // Show mnemonic aid
    showMnemonic(currentQuestion.mnemonic);

    // Show next button
    document.getElementById('btn-next').style.display = 'block';
}

// Handle question timeout when timed mode is on
function timeOutQuestion() {
    state.quiz.answered = true;
    state.quiz.emptyCount++;
    state.stats.solved++;
    state.stats.streak = 0;
    saveStats();

    const currentQuestion = state.quiz.activeQuestions[state.quiz.currentIndex];

    // Highlight correct option and disable all options
    const buttons = document.querySelectorAll('#q-choices .choice-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        const prefix = btn.querySelector('.choice-prefix').innerText;
        if (prefix === currentQuestion.answer) {
            btn.classList.add('correct');
        }
    });

    // Show mnemonic aid
    showMnemonic("Süre doldu! " + currentQuestion.mnemonic);

    // Show next button
    document.getElementById('btn-next').style.display = 'block';
}

// Reveal mnemonic/memory tip box
function showMnemonic(text) {
    const box = document.getElementById('quiz-mnemonic-box');
    const textEl = document.getElementById('quiz-mnemonic-text');
    textEl.innerText = text;
    box.classList.add('active');
}

// Next question trigger
function nextQuestion() {
    state.quiz.currentIndex++;
    if (state.quiz.currentIndex < state.quiz.activeQuestions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

// End quiz and compile results
function finishQuiz() {
    clearInterval(state.quiz.timerInterval);
    
    // Calculate elapsed time
    const endTime = new Date();
    const timeDiff = Math.round((endTime - state.quiz.startTime) / 1000);
    const mins = Math.floor(timeDiff / 60);
    const secs = timeDiff % 60;
    const timeString = `${mins}d ${secs}s`;

    // Fill results screen
    document.getElementById('results-score').innerText = `${state.quiz.correctCount}/${state.quiz.activeQuestions.length}`;
    document.getElementById('res-correct').innerText = state.quiz.correctCount;
    document.getElementById('res-wrong').innerText = state.quiz.wrongCount;
    document.getElementById('res-empty').innerText = state.quiz.emptyCount;
    document.getElementById('res-time').innerText = timeString;

    // Set circle progress gradient
    const successRate = (state.quiz.correctCount / state.quiz.activeQuestions.length) * 100;
    document.getElementById('score-circle').style.setProperty('--score-percent', `${successRate}%`);

    // Switch screen to results
    switchScreen('results');
}

// Restart quiz session with same configuration
function restartQuiz() {
    // Shuffle same subset of active questions or just restart
    state.quiz.activeQuestions.sort(() => Math.random() - 0.5);
    state.quiz.currentIndex = 0;
    state.quiz.correctCount = 0;
    state.quiz.wrongCount = 0;
    state.quiz.emptyCount = 0;
    state.quiz.startTime = new Date();
    switchScreen('quiz');
    showQuestion();
}

// --- FLASHCARDS LOGIC ---

// Initialize flashcard lists
function initFlashcards() {
    const category = document.getElementById('cards-category').value;
    let pool = [...QUESTIONS];
    if (category !== 'all') {
        pool = pool.filter(q => q.category === category);
    }
    state.flashcards.activeCards = pool;
    state.flashcards.currentIndex = 0;
    renderFlashcard();
}

// Reset flipped state and render active card
function resetFlashcardState() {
    const card = document.getElementById('study-card');
    card.classList.remove('is-flipped');
    state.flashcards.isFlipped = false;
    renderFlashcard();
}

// Render current flashcard contents
function renderFlashcard() {
    if (state.flashcards.activeCards.length === 0) {
        document.getElementById('card-front-text').innerText = "Bu kategoride soru bulunmamaktadır.";
        document.getElementById('card-back-ans').innerText = "-";
        document.getElementById('card-back-mnemonic').innerText = "-";
        document.getElementById('card-counter').innerText = "0/0";
        return;
    }

    const currentCard = state.flashcards.activeCards[state.flashcards.currentIndex];
    
    // Front side
    document.getElementById('card-front-cat').innerText = currentCard.category;
    document.getElementById('card-front-text').innerText = currentCard.question;
    
    // Back side
    document.getElementById('card-back-cat').innerText = currentCard.category;
    const correctOptionText = currentCard.options[currentCard.answer];
    document.getElementById('card-back-ans').innerText = correctOptionText;
    document.getElementById('card-back-mnemonic').innerText = currentCard.mnemonic;

    // Counter
    document.getElementById('card-counter').innerText = `${state.flashcards.currentIndex + 1}/${state.flashcards.activeCards.length}`;
}

// Flip card action
function flipCard() {
    const card = document.getElementById('study-card');
    card.classList.toggle('is-flipped');
    state.flashcards.isFlipped = !state.flashcards.isFlipped;
}

// Go to next card
function nextCard(event) {
    if (event) event.stopPropagation(); // Stop click from bubbling and flipping the card
    
    if (state.flashcards.activeCards.length === 0) return;
    
    const card = document.getElementById('study-card');
    if (state.flashcards.isFlipped) {
        card.classList.remove('is-flipped');
        state.flashcards.isFlipped = false;
        // Delay changing content slightly to let the card turn back first
        setTimeout(() => {
            state.flashcards.currentIndex = (state.flashcards.currentIndex + 1) % state.flashcards.activeCards.length;
            renderFlashcard();
        }, 150);
    } else {
        state.flashcards.currentIndex = (state.flashcards.currentIndex + 1) % state.flashcards.activeCards.length;
        renderFlashcard();
    }
}

// Go to previous card
function prevCard(event) {
    if (event) event.stopPropagation(); // Stop click from bubbling and flipping the card
    
    if (state.flashcards.activeCards.length === 0) return;
    
    const card = document.getElementById('study-card');
    if (state.flashcards.isFlipped) {
        card.classList.remove('is-flipped');
        state.flashcards.isFlipped = false;
        setTimeout(() => {
            state.flashcards.currentIndex = (state.flashcards.currentIndex - 1 + state.flashcards.activeCards.length) % state.flashcards.activeCards.length;
            renderFlashcard();
        }, 150);
    } else {
        state.flashcards.currentIndex = (state.flashcards.currentIndex - 1 + state.flashcards.activeCards.length) % state.flashcards.activeCards.length;
        renderFlashcard();
    }
}

// Filter flashcards list
function filterFlashcards() {
    initFlashcards();
    resetFlashcardState();
}

// Shuffle flashcards list
function shuffleFlashcards() {
    state.flashcards.activeCards.sort(() => Math.random() - 0.5);
    state.flashcards.currentIndex = 0;
    resetFlashcardState();
}

// --- COUNTDOWN LOGIC ---
function initCountdown() {
    const gyGkDate = new Date("2026-09-06T00:00:00");
    const alanDate = new Date("2026-09-12T00:00:00");
    
    function getRemainingDays(targetDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        targetDate.setHours(0, 0, 0, 0);
        
        const diffTime = targetDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    const gygkDays = getRemainingDays(gyGkDate);
    const alanDays = getRemainingDays(alanDate);

    document.getElementById("count-gygk").innerText = gygkDays >= 0 ? `${gygkDays} Gün` : "Sınav Yapıldı";
    document.getElementById("count-alan").innerText = alanDays >= 0 ? `${alanDays} Gün` : "Sınav Yapıldı";

    // Load initial show/hide state (default to true)
    const savedState = localStorage.getItem("kpss_countdown_visible");
    const isVisible = savedState === null ? true : savedState === "true";
    
    const panel = document.getElementById("countdown-panel");
    const icon = document.getElementById("countdown-toggle-icon");
    if (isVisible) {
        panel.style.display = "block";
        icon.innerText = "Gizle ▴";
    } else {
        panel.style.display = "none";
        icon.innerText = "Göster ▾";
    }
}

function toggleCountdown() {
    const panel = document.getElementById("countdown-panel");
    const icon = document.getElementById("countdown-toggle-icon");
    const isHidden = panel.style.display === "none";
    
    if (isHidden) {
        panel.style.display = "block";
        icon.innerText = "Gizle ▴";
        localStorage.setItem("kpss_countdown_visible", "true");
    } else {
        panel.style.display = "none";
        icon.innerText = "Göster ▾";
        localStorage.setItem("kpss_countdown_visible", "false");
    }
}
