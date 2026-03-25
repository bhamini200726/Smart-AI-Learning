Views.Saved = () => {
    const notes = Store.getNotes();
    const quizzes = Store.getQuizzes();

    // Notes Grid
    let notesHtml = notes.map(note => `
        <div class="card" style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                <span style="padding: 4px 8px; background-color: rgba(99, 102, 241, 0.1); color: var(--accent-primary); border-radius: 4px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">
                    ${note.type === 'short' ? 'Brief Note' : 'Detailed Note'}
                </span>
                <span style="color: var(--text-secondary); font-size: 0.75rem;">${new Date(note.createdAt).toLocaleDateString()}</span>
            </div>
            <h3 style="margin-bottom: 12px; font-size: 1.125rem;">${note.topic}</h3>
            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 20px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                ${note.content.substring(0, 50).replace(/<[^>]+>/g, '')}...
            </p>
            <div style="display: flex; gap: 8px;">
                <button class="btn-secondary" style="flex:1; padding: 8px;" onclick="alert('Viewing full note: ${note.topic.replace(/'/g, "\\'")}')">Read</button>
                <button class="btn-secondary toggle-del" style="color: var(--danger); padding: 8px;" onclick="deleteItem('${note.id}', 'note')"><span class="material-symbols-rounded" style="font-size:18px;">delete</span></button>
            </div>
        </div>
    `).join('');

    if (notes.length === 0) notesHtml = '<div style="grid-column: 1/-1; padding: 24px; text-align: center; color: var(--text-secondary); background: var(--bg-tertiary); border-radius: 8px;">No saved notes yet.</div>';

    // Quizzes Grid
    let quizzesHtml = quizzes.map(quiz => `
        <div class="card" style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                <span style="padding: 4px 8px; background-color: rgba(16, 185, 129, 0.1); color: var(--success); border-radius: 4px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">
                    Quiz Result
                </span>
                <span style="color: var(--text-secondary); font-size: 0.75rem;">${new Date(quiz.createdAt).toLocaleDateString()}</span>
            </div>
            <h3 style="margin-bottom: 12px; font-size: 1.125rem;">${quiz.topic}</h3>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding: 12px; background: var(--bg-tertiary); border-radius: 8px;">
                <div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">Score</div>
                    <div style="font-weight: 700; font-size: 1.25rem;">${quiz.score}/${quiz.total}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">Accuracy</div>
                    <div style="font-weight: 600; color: ${(quiz.score / quiz.total) > 0.7 ? 'var(--success)' : 'var(--warning)'};">${Math.round((quiz.score / quiz.total) * 100)}%</div>
                </div>
            </div>
            <button class="btn-secondary toggle-del" style="width: 100%; color: var(--danger); padding: 8px;" onclick="deleteItem('${quiz.id}', 'quiz')">Remove Entry</button>
        </div>
    `).join('');

    if (quizzes.length === 0) quizzesHtml = '<div style="grid-column: 1/-1; padding: 24px; text-align: center; color: var(--text-secondary); background: var(--bg-tertiary); border-radius: 8px;">No completed quizzes yet.</div>';

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Saved Items</h1>
                <p class="page-subtitle">Your personal library of generated notes and past quizzes.</p>
            </div>
        </div>

        <h2 style="font-size: 1.25rem; margin-bottom: 16px; margin-top: 32px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">Study Notes</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px;">
            ${notesHtml}
        </div>

        <h2 style="font-size: 1.25rem; margin-bottom: 16px; margin-top: 48px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">Quiz Results</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; padding-bottom: 48px;">
            ${quizzesHtml}
        </div>
    `;
};

// Global attached function for deletion handling
window.deleteItem = (id, type) => {
    if (confirm('Are you sure you want to delete this item?')) {
        if (type === 'note') {
            const notes = Store.getNotes();
            const filtered = notes.filter(n => n.id !== id);
            localStorage.setItem(Store.NOTES_KEY, JSON.stringify(filtered));
        } else {
            const quizzes = Store.getQuizzes();
            const filtered = quizzes.filter(q => q.id !== id);
            localStorage.setItem(Store.QUIZZES_KEY, JSON.stringify(filtered));
        }
        App.showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted.`);
        App.handleRoute(); // re-render
    }
};

Views.initSaved = () => { };
