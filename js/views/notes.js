Views.Notes = () => {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">AI Notes Generator</h1>
                <p class="page-subtitle">Transform any topic into structured, comprehensive study notes instantly.</p>
            </div>
        </div>

        <div class="card ai-generator-form" id="notes-setup">
            <h2 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px;">What do you want to learn?</h2>
            
            <form id="notes-form">
                <div class="input-group">
                    <input type="text" id="topic-input" class="form-control" placeholder="E.g., Quantum Computing, Cell Division, World War II..." required autocomplete="off">
                    <button type="button" id="voice-btn" class="btn-secondary" title="Use Voice Input" style="padding: 0 16px;">
                        <span class="material-symbols-rounded">mic</span>
                    </button>
                </div>
                
                <div style="display: flex; gap: 24px; margin-bottom: 32px;">
                    <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 500; font-size: 0.875rem;">Detail Level</label>
                        <select id="detail-input" class="form-control">
                            <option value="short">Brief Overview</option>
                            <option value="detailed">Comprehensive Deep Dive</option>
                        </select>
                    </div>
                </div>
                
                <button type="submit" class="btn-primary btn-generate">
                    <span class="material-symbols-rounded" style="vertical-align: middle; margin-right: 8px;">auto_awesome</span> 
                    Generate Notes
                </button>
            </form>
        </div>

        <div id="loading-view" class="generating-view" style="display: none;">
            <div class="loader"></div>
            <h3>AI is synthesizing your notes...</h3>
            <p>Analyzing extensive knowledge bases securely.</p>
        </div>

        <div id="results-view" style="display: none;">
            <div style="display: flex; justify-content: flex-end; gap: 12px; margin-bottom: 16px;">
                <button id="save-note-btn" class="btn-icon">
                    <span class="material-symbols-rounded">bookmark</span> Save Note
                </button>
                <button id="download-note-btn" class="btn-secondary">
                    <span class="material-symbols-rounded" style="vertical-align: middle; font-size: 20px;">download</span> Download PDF
                </button>
            </div>
            
            <div class="generated-content" id="notes-content">
                <!-- Content injected here -->
            </div>
        </div>
    `;
};

Views.initNotes = () => {
    const form = document.getElementById('notes-form');
    const setupView = document.getElementById('notes-setup');
    const loadingView = document.getElementById('loading-view');
    const resultsView = document.getElementById('results-view');
    const contentEl = document.getElementById('notes-content');

    // Voice Input Setup
    const voiceBtn = document.getElementById('voice-btn');
    const topicInput = document.getElementById('topic-input');

    if (voiceBtn && 'webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            voiceBtn.style.color = 'var(--danger)';
            voiceBtn.classList.add('pulse');
        };

        recognition.onresult = (event) => {
            const result = event.results[0][0].transcript;
            topicInput.value = result;
            voiceBtn.style.color = '';
        };

        recognition.onend = () => {
            voiceBtn.style.color = '';
        };

        voiceBtn.onclick = () => {
            recognition.start();
        };
    } else if (voiceBtn) {
        voiceBtn.style.display = 'none'; // hide if unsupported
    }

    let currentGeneratedNote = null;

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const topic = topicInput.value;
            const detail = document.getElementById('detail-input').value;

            setupView.style.display = 'none';
            loadingView.style.display = 'flex';

            try {
                currentGeneratedNote = await AI.generateNotes(topic, detail);

                // Parse Fake Markdown (simple replace)
                let htmlContent = currentGeneratedNote.content
                    .replace(/# (.*)/g, '<h1>$1</h1>')
                    .replace(/## (.*)/g, '<h2>$1</h2>')
                    .replace(/### (.*)/g, '<h3>$1</h3>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em>$1</em>')
                    .replace(/- (.*)/g, '<li>$1</li>');

                // Group LIs into UL
                htmlContent = htmlContent.replace(/(<li>.*<\/li>(\n|))/g, '<ul>$1</ul>').replace(/<\/ul>\n<ul>/g, '\n');

                // Wrap paragraphs
                const paragraphs = htmlContent.split('\n\n');
                htmlContent = paragraphs.map(p => {
                    if (!p.startsWith('<h') && !p.startsWith('<ul') && p.trim() !== '') {
                        return `<p>${p}</p>`;
                    }
                    return p;
                }).join('');

                contentEl.innerHTML = htmlContent;

                loadingView.style.display = 'none';
                resultsView.style.display = 'block';
            } catch (error) {
                loadingView.style.display = 'none';
                setupView.style.display = 'block';
                App.showToast('Error generating notes', 'error');
            }
        });
    }

    const saveBtn = document.getElementById('save-note-btn');
    if (saveBtn) {
        saveBtn.onclick = () => {
            if (currentGeneratedNote) {
                Store.saveNote(currentGeneratedNote);
                App.showToast('Note saved successfully!');
                saveBtn.disabled = true;
                saveBtn.innerHTML = `<span class="material-symbols-rounded">check</span> Saved`;
            }
        };
    }

    const downloadBtn = document.getElementById('download-note-btn');
    if (downloadBtn) {
        downloadBtn.onclick = () => {
            window.print(); // Simple PDF download mechanism using browser print dialog
        };
    }
};
