const Views = window.Views || {};

Views.Home = () => {
    return `
        <div style="min-height: 100vh; display: flex; flex-direction: column; background-color: var(--bg-primary);">
            <header style="padding: 24px 48px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 1.5rem; color: var(--accent-primary);">
                    <span class="material-symbols-rounded" style="font-size: 32px;">school</span>
                    Smart AI Learning
                </div>
                <div style="display: flex; gap: 16px;">
                    <a href="#login" class="btn-secondary">Log In</a>
                    <a href="#signup" class="btn-icon">Get Started <span class="material-symbols-rounded" style="font-size: 18px;">arrow_forward</span></a>
                </div>
            </header>
            
            <main style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 48px 24px;">
                <h1 style="font-size: 4rem; font-weight: 800; margin-bottom: 24px; line-height: 1.2; max-width: 800px; color: var(--text-primary);">
                    Supercharge your learning with <span style="color: var(--accent-primary);">AI</span>
                </h1>
                <p style="font-size: 1.25rem; color: var(--text-secondary); max-width: 600px; margin-bottom: 48px; line-height: 1.6;">
                    Generate comprehensive notes, interactive quizzes, and track your progress automatically. Your ultimate AI study companion.
                </p>
                <a href="#signup" class="btn-icon" style="font-size: 1.25rem; padding: 16px 32px; border-radius: 12px; box-shadow: 0 10px 25px rgba(99,102,241,0.3);">
                    Start Learning Now <span class="material-symbols-rounded">rocket_launch</span>
                </a>

                <div style="display: flex; gap: 32px; margin-top: 80px; flex-wrap: wrap; justify-content: center;">
                    <div class="card" style="width: 280px; text-align: left;">
                        <span class="material-symbols-rounded" style="font-size: 40px; color: var(--accent-primary); margin-bottom: 16px;">description</span>
                        <h3 style="font-size: 1.25rem; margin-bottom: 8px;">AI Notes Generator</h3>
                        <p style="color: var(--text-secondary);">Turn any topic into detailed, structured study material in seconds.</p>
                    </div>
                    <div class="card" style="width: 280px; text-align: left;">
                        <span class="material-symbols-rounded" style="font-size: 40px; color: #10b981; margin-bottom: 16px;">quiz</span>
                        <h3 style="font-size: 1.25rem; margin-bottom: 8px;">Smart Quizzes</h3>
                        <p style="color: var(--text-secondary);">Test your knowledge with auto-generated multiple choice questions.</p>
                    </div>
                    <div class="card" style="width: 280px; text-align: left;">
                        <span class="material-symbols-rounded" style="font-size: 40px; color: #f59e0b; margin-bottom: 16px;">insights</span>
                        <h3 style="font-size: 1.25rem; margin-bottom: 8px;">Progress Tracking</h3>
                        <p style="color: var(--text-secondary);">Visualize your learning journey and mastery of topics over time.</p>
                    </div>
                </div>
            </main>
        </div>
    `;
};

Views.initHome = () => {
    // Nothing specific to init for home except maybe animations
};
