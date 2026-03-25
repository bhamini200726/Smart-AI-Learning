Views.Quiz = () => {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">AI Quiz Generator</h1>
                <p class="page-subtitle">Test your knowledge with auto-generated multiple-choice questions.</p>
            </div>
        </div>

        <div class="card ai-generator-form" id="quiz-setup">
            <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px;">What topic should we test?</h2>
            
            <form id="quiz-form">
                <div class="input-group">
                    <input type="text" id="quiz-topic" class="form-control" placeholder="E.g., Python Basics, Solar System..." required autocomplete="off">
                </div>
                
                <div style="display: flex; gap: 24px; margin-bottom: 32px;">
                    <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 500; font-size: 0.875rem;">Number of Questions</label>
                        <select id="quiz-count" class="form-control">
                            <option value="5">5 Questions</option>
                            <option value="10">10 Questions</option>
                            <option value="15">15 Questions</option>
                        </select>
                    </div>
                </div>
                
                <button type="submit" class="btn-primary btn-generate">
                    <span class="material-symbols-rounded" style="vertical-align: middle; margin-right: 8px;">quiz</span> 
                    Generate Quiz
                </button>
            </form>
        </div>

        <div id="quiz-loading" class="generating-view" style="display: none;">
            <div class="loader"></div>
            <h3>Formulating challenging questions...</h3>
            <p>Analyzing key concepts securely.</p>
        </div>

        <div id="quiz-active-view" class="card" style="display: none; max-width: 800px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color);">
                <div style="font-weight: 600; color: var(--text-secondary);" id="quiz-progress-text">Question 1 of 5</div>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <span class="material-symbols-rounded" style="color: var(--accent-primary);">timer</span>
                    <span id="quiz-timer" style="font-family: monospace; font-size: 1.125rem; font-weight: 600;">00:00</span>
                </div>
            </div>
            
            <div class="progress-bar-container" style="margin-top: -16px; margin-bottom: 24px;">
                <div class="progress-bar-fill" id="quiz-progress-bar" style="width: 20%;"></div>
            </div>

            <div id="question-container">
                <!-- Question injected here -->
            </div>

            <div style="margin-top: 32px; display: flex; justify-content: space-between;">
                <button id="next-question-btn" class="btn-primary" style="opacity: 0.5; pointer-events: none; width: auto; padding: 12px 32px; margin-left: auto;">
                    Next <span class="material-symbols-rounded" style="vertical-align: middle; font-size: 18px;">arrow_forward</span>
                </button>
            </div>
        </div>

        <div id="quiz-results-view" class="card" style="display: none; max-width: 600px; margin: 0 auto; text-align: center; padding: 48px 24px;">
            <div style="width: 80px; height: 80px; border-radius: 50%; background-color: rgba(16, 185, 129, 0.1); color: var(--success); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 24px;">
                <span class="material-symbols-rounded" style="font-size: 40px;">emoji_events</span>
            </div>
            <h2 style="font-size: 2rem; margin-bottom: 8px;">Quiz Completed!</h2>
            <p style="color: var(--text-secondary); margin-bottom: 24px;">You successfully completed the <span id="results-topic" style="font-weight: 600;"></span> quiz.</p>
            
            <div style="font-size: 3rem; font-weight: 800; color: var(--accent-primary); margin-bottom: 32px;">
                <span id="results-score">0</span> / <span id="results-total">0</span>
            </div>

            <div style="display: flex; justify-content: center; gap: 16px;">
                <a href="#dashboard" class="btn-secondary">Back to Dashboard</a>
                <button id="save-quiz-btn" class="btn-primary" style="width: auto;">Save Progress</button>
            </div>
        </div>
    `;
};

Views.initQuiz = () => {
    const form = document.getElementById('quiz-form');
    const setupView = document.getElementById('quiz-setup');
    const loadingView = document.getElementById('quiz-loading');
    const activeView = document.getElementById('quiz-active-view');
    const resultsView = document.getElementById('quiz-results-view');

    let currentQuiz = null;
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;
    let timerInterval = null;
    let secondsElapsed = 0;

    const formatTime = (totalSeconds) => {
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const topic = document.getElementById('quiz-topic').value;
            const count = parseInt(document.getElementById('quiz-count').value);

            setupView.style.display = 'none';
            loadingView.style.display = 'flex';

            try {
                currentQuiz = await AI.generateQuiz(topic, count);
                currentQuestionIndex = 0;
                score = 0;
                secondsElapsed = 0;

                loadingView.style.display = 'none';
                activeView.style.display = 'block';

                renderQuestion();

                timerInterval = setInterval(() => {
                    secondsElapsed++;
                    document.getElementById('quiz-timer').textContent = formatTime(secondsElapsed);
                }, 1000);
            } catch (error) {
                loadingView.style.display = 'none';
                setupView.style.display = 'block';
                App.showToast('Error generating quiz', 'error');
            }
        });
    }

    const renderQuestion = () => {
        const q = currentQuiz.questions[currentQuestionIndex];
        const container = document.getElementById('question-container');
        document.getElementById('quiz-progress-text').textContent = `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;
        document.getElementById('quiz-progress-bar').style.width = `${((currentQuestionIndex) / currentQuiz.questions.length) * 100}%`;

        selectedOption = null;

        let optionsHtml = q.options.map((opt, index) => `
            <div class="quiz-option" data-index="${index}">
                <div style="width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600;" class="option-indicator">${String.fromCharCode(65 + index)}</div>
                <div style="flex: 1;">${opt}</div>
            </div>
        `).join('');

        container.innerHTML = `
            <div class="quiz-question">
                <h3 style="font-size: 1.25rem; font-weight: 500; line-height: 1.5;">${q.question}</h3>
            </div>
            <div class="quiz-options">
                ${optionsHtml}
            </div>
            <div id="explanation-container" style="display: none; padding: 16px; background-color: var(--bg-tertiary); border-radius: 8px; margin-top: 16px; border-left: 4px solid var(--accent-primary); color: var(--text-secondary);">
                <strong>Explanation:</strong> ${q.explanation}
            </div>
        `;

        const nextBtn = document.getElementById('next-question-btn');
        nextBtn.style.opacity = '0.5';
        nextBtn.style.pointerEvents = 'none';
        nextBtn.textContent = currentQuestionIndex === currentQuiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question';

        document.querySelectorAll('.quiz-option').forEach(el => {
            el.addEventListener('click', function () {
                if (selectedOption !== null) return; // Prevent changing answer

                selectedOption = parseInt(this.getAttribute('data-index'));
                const isCorrect = selectedOption === q.correctAnswerIndex;

                if (isCorrect) {
                    score++;
                    this.classList.add('correct');
                    this.querySelector('.option-indicator').innerHTML = '<span class="material-symbols-rounded" style="font-size: 16px;">check</span>';
                } else {
                    this.classList.add('incorrect');
                    this.querySelector('.option-indicator').innerHTML = '<span class="material-symbols-rounded" style="font-size: 16px;">close</span>';
                    // Highlight correct answer
                    document.querySelector(`.quiz-option[data-index="${q.correctAnswerIndex}"]`).classList.add('correct');
                }

                document.getElementById('explanation-container').style.display = 'block';

                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
            });
        });
    };

    document.getElementById('next-question-btn')?.addEventListener('click', () => {
        if (currentQuestionIndex < currentQuiz.questions.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            // Finish Quiz
            clearInterval(timerInterval);
            activeView.style.display = 'none';
            resultsView.style.display = 'block';

            document.getElementById('results-topic').textContent = currentQuiz.topic;
            document.getElementById('results-score').textContent = score;
            document.getElementById('results-total').textContent = currentQuiz.questions.length;
        }
    });

    const saveBtn = document.getElementById('save-quiz-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            Store.saveQuizResult({
                topic: currentQuiz.topic,
                score: score,
                total: currentQuiz.questions.length,
                timeSpent: secondsElapsed
            });
            App.showToast('Quiz results saved & progress updated!');
            saveBtn.disabled = true;
            saveBtn.innerHTML = '<span class="material-symbols-rounded">check</span> Saved';

            setTimeout(() => {
                window.location.hash = '#progress';
            }, 1000);
        });
    }
};
