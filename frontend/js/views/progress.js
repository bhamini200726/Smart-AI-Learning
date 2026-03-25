Views.Progress = () => {
    const progress = Store.getProgress();

    // Reverse history to show newest first, though it's already unshifted
    const historyHtml = progress.history.length > 0 ? progress.history.map(item => `
        <div style="padding: 16px; border-left: 2px solid var(--border-color); margin-left: 24px; position: relative;">
            <div style="position: absolute; left: -9px; top: 20px; width: 16px; height: 16px; border-radius: 50%; background-color: ${item.action.includes('note') ? 'var(--accent-primary)' : 'var(--success)'}; border: 3px solid var(--bg-primary);"></div>
            <div style="font-weight: 500;">${item.action === 'note_generated' ? 'Generated Study Note' : 'Completed Quiz'}</div>
            <div style="color: var(--text-secondary); font-size: 0.875rem;">Topic: ${item.topic}</div>
            <div style="color: var(--text-secondary); font-size: 0.75rem; margin-top: 4px;">${new Date(item.date).toLocaleString()}</div>
        </div>
    `).join('') : '<div style="padding: 24px; color: var(--text-secondary);">No activity recorded yet.</div>';

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Learning Progress</h1>
                <p class="page-subtitle">Track your consistency and mastery across all topics.</p>
            </div>
        </div>

        <div class="card" style="margin-bottom: 24px;">
            <h2 class="card-title">Overall Mastery Area</h2>
            <div style="display: flex; gap: 32px; align-items: center; margin-top: 24px;">
                <div style="position: relative; width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(var(--accent-primary) ${progress.overallCompletion}%, var(--bg-tertiary) 0); display: flex; align-items: center; justify-content: center;">
                    <div style="width: 120px; height: 120px; border-radius: 50%; background-color: var(--bg-secondary); display: flex; flex-direction: column; align-items: center; justify-content: center;">
                        <span style="font-size: 2rem; font-weight: 800; color: var(--text-primary);">${progress.overallCompletion}%</span>
                        <span style="font-size: 0.75rem; color: var(--text-secondary);">Mastery</span>
                    </div>
                </div>
                
                <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                    <div style="padding: 16px; background-color: var(--bg-tertiary); border-radius: 8px;">
                        <div style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 4px;">Materials Generated</div>
                        <div style="font-size: 1.5rem; font-weight: 700;">${progress.notesGenerated} <span style="font-size: 1rem; font-weight: normal; color: var(--text-secondary);">notes</span></div>
                    </div>
                    <div style="padding: 16px; background-color: var(--bg-tertiary); border-radius: 8px;">
                        <div style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 4px;">Assessments Taken</div>
                        <div style="font-size: 1.5rem; font-weight: 700;">${progress.quizzesTaken} <span style="font-size: 1rem; font-weight: normal; color: var(--text-secondary);">quizzes</span></div>
                    </div>
                    <div style="padding: 16px; background-color: var(--bg-tertiary); border-radius: 8px; grid-column: span 2;">
                        <div style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 4px;">Average Assessment Score</div>
                        <div class="progress-bar-container" style="margin-bottom: 8px;">
                            <div class="progress-bar-fill" style="width: ${progress.averageScore}%; background-color: ${progress.averageScore > 70 ? 'var(--success)' : 'var(--warning)'};" ></div>
                        </div>
                        <div style="font-weight: 600;">${Math.round(progress.averageScore)}%</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <h2 class="card-title">Activity Timeline</h2>
            <div style="margin-top: 16px;">
                ${historyHtml}
            </div>
        </div>
    `;
};

Views.initProgress = () => {
    // Analytics/Charts can be added here using chart.js or purely css
};
