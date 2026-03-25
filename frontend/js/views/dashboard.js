Views.Dashboard = () => {
    const user = App.user || { name: 'Student' };
    const progress = Store.getProgress();
    const notesCount = Store.getNotes().length;
    const quizzesCount = Store.getQuizzes().length;
    const history = progress.history.slice(0, 3); // Get latest 3

    let historyHtml = history.map(item => `
        <div style="padding: 16px; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; gap: 16px;">
            <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--bg-tertiary); display: flex; align-items: center; justify-content: center; color: var(--accent-primary);">
                <span class="material-symbols-rounded">${item.action.includes('note') ? 'description' : 'quiz'}</span>
            </div>
            <div style="flex: 1;">
                <h4 style="margin-bottom: 4px; font-weight: 500;">${item.action === 'note_generated' ? 'Generated Note' : 'Completed Quiz'}</h4>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">${item.topic}</p>
            </div>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">
                ${new Date(item.date).toLocaleDateString()}
            </div>
        </div>
    `).join('');

    if (history.length === 0) {
        historyHtml = `<div style="padding: 24px; text-align: center; color: var(--text-secondary);">No recent activity yet. Start generating!</div>`;
    }

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Welcome back, ${user.name}! 👋</h1>
                <p class="page-subtitle">Here is an overview of your learning journey today.</p>
            </div>
            <a href="#notes" class="btn-icon">
                <span class="material-symbols-rounded">add</span> New Study Material
            </a>
        </div>

        <div class="dashboard-grid">
            <div class="stat-card">
                <div class="stat-icon bg-blue"><span class="material-symbols-rounded">description</span></div>
                <div>
                    <div class="stat-value">${notesCount}</div>
                    <div class="stat-label">Notes Generated</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-green"><span class="material-symbols-rounded">quiz</span></div>
                <div>
                    <div class="stat-value">${quizzesCount}</div>
                    <div class="stat-label">Quizzes Completed</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-orange"><span class="material-symbols-rounded">trending_up</span></div>
                <div>
                    <div class="stat-value">${Math.round(progress.averageScore)}%</div>
                    <div class="stat-label">Average Score</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-purple"><span class="material-symbols-rounded">check_circle</span></div>
                <div>
                    <div class="stat-value">${progress.overallCompletion}%</div>
                    <div class="stat-label">Overall Progress</div>
                </div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px; margin-top: 32px;">
            <div class="card">
                <div class="card-title">
                    <span class="material-symbols-rounded" style="color: var(--accent-primary);">history</span>
                    Recent Activity
                </div>
                <div style="margin: -24px; margin-top: 0;">
                    ${historyHtml}
                </div>
                ${history.length > 0 ? `<div style="padding: 16px; text-align: center; border-top: 1px solid var(--border-color);"><a href="#progress" style="color: var(--accent-primary); font-weight: 500; font-size: 0.875rem;">View Full History</a></div>` : ''}
            </div>
            
            <div class="card">
                <div class="card-title">
                    <span class="material-symbols-rounded" style="color: #f59e0b;">lightbulb</span>
                    Did you know?
                </div>
                <p style="color: var(--text-secondary); line-height: 1.6;">
                    Active recall through quizzes is 50% more effective than passively re-reading notes. Make sure to generate a quiz after studying a topic!
                </p>
                <a href="#quiz" class="btn-secondary" style="display: block; text-align: center; margin-top: 24px;">Generate Quiz Now</a>
            </div>
        </div>
    `;
};

Views.initDashboard = () => {
    // Analytics/Charts can be added here
};
