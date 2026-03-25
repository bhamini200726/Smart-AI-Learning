// Browser Local Storage Service

const Store = {
    // Keys
    NOTES_KEY: 'sa_saved_notes',
    QUIZZES_KEY: 'sa_saved_quizzes',
    PROGRESS_KEY: 'sa_progress_data',

    // UUID Generator for identifiers
    generateId() {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    },

    // --- Notes ---
    getNotes() {
        const notes = localStorage.getItem(this.NOTES_KEY);
        return notes ? JSON.parse(notes) : [];
    },

    saveNote(note) {
        const notes = this.getNotes();
        const newNote = {
            id: this.generateId(),
            createdAt: new Date().toISOString(),
            ...note
        };
        notes.unshift(newNote); // Add to beginning
        localStorage.setItem(this.NOTES_KEY, JSON.stringify(notes));
        this.addProgressHistory('note_generated', note.topic);
        return newNote;
    },

    deleteNote(id) {
        const notes = this.getNotes();
        const updated = notes.filter(n => n.id !== id);
        localStorage.setItem(this.NOTES_KEY, JSON.stringify(updated));
    },

    // --- Quizzes ---
    getQuizzes() {
        const quizzes = localStorage.getItem(this.QUIZZES_KEY);
        return quizzes ? JSON.parse(quizzes) : [];
    },

    saveQuizResult(quizData) {
        const quizzes = this.getQuizzes();
        const newQuiz = {
            id: this.generateId(),
            createdAt: new Date().toISOString(),
            ...quizData
        };
        quizzes.unshift(newQuiz);
        localStorage.setItem(this.QUIZZES_KEY, JSON.stringify(quizzes));

        // Update overall study progress based on score
        this.updateOverallProgress(quizData.score, quizData.total);
        this.addProgressHistory('quiz_completed', quizData.topic);

        return newQuiz;
    },

    // --- Progress Tracking ---
    getProgress() {
        const defaultProgress = {
            overallCompletion: 0,
            quizzesTaken: 0,
            notesGenerated: 0,
            averageScore: 0,
            history: [] // {date, action, topic}
        };
        const progress = localStorage.getItem(this.PROGRESS_KEY);
        return progress ? JSON.parse(progress) : defaultProgress;
    },

    updateOverallProgress(score, total) {
        let progress = this.getProgress();

        // Calculate logic
        const oldQuizzes = progress.quizzesTaken;
        const oldAvg = progress.averageScore;
        const currentPercentage = (score / total) * 100;

        const newAvg = ((oldAvg * oldQuizzes) + currentPercentage) / (oldQuizzes + 1);

        progress.quizzesTaken += 1;
        progress.averageScore = newAvg;
        progress.overallCompletion = Math.min(100, progress.overallCompletion + 5); // Just a mock progress increment

        localStorage.setItem(this.PROGRESS_KEY, JSON.stringify(progress));
    },

    addProgressHistory(action, topic) {
        let progress = this.getProgress();
        if (action === 'note_generated') progress.notesGenerated += 1;

        progress.history.unshift({
            date: new Date().toISOString(),
            action,
            topic
        });

        // Keep only last 20
        if (progress.history.length > 20) {
            progress.history = progress.history.slice(0, 20);
        }

        localStorage.setItem(this.PROGRESS_KEY, JSON.stringify(progress));
    }
};
