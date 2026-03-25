const Components = {
    Sidebar() {
        const hash = window.location.hash || '#dashboard';
        return `
            <aside class="sidebar" id="app-sidebar">
                <div class="sidebar-header">
                    <span class="material-symbols-rounded">school</span>
                    Smart AI
                </div>
                <nav class="nav-links">
                    <a href="#dashboard" class="nav-item ${hash === '#dashboard' ? 'active' : ''}">
                        <span class="material-symbols-rounded">dashboard</span>
                        Dashboard
                    </a>
                    <a href="#notes" class="nav-item ${hash === '#notes' ? 'active' : ''}">
                        <span class="material-symbols-rounded">description</span>
                        Notes Generator
                    </a>
                    <a href="#quiz" class="nav-item ${hash === '#quiz' ? 'active' : ''}">
                        <span class="material-symbols-rounded">quiz</span>
                        Quiz Generator
                    </a>
                    <a href="#progress" class="nav-item ${hash === '#progress' ? 'active' : ''}">
                        <span class="material-symbols-rounded">insights</span>
                        Progress Tracker
                    </a>
                    <a href="#saved" class="nav-item ${hash === '#saved' ? 'active' : ''}">
                        <span class="material-symbols-rounded">bookmark</span>
                        Saved Items
                    </a>
                </nav>
                <div style="padding: 24px 16px; border-top: 1px solid var(--border-color);">
                    <a href="#profile" class="nav-item ${hash === '#profile' ? 'active' : ''}">
                        <span class="material-symbols-rounded">person</span>
                        Profile
                    </a>
                </div>
            </aside>
        `;
    },

    Header() {
        return `
            <header class="top-header">
                <div style="display: flex; align-items: center; gap: 16px;">
                    <button class="hamburger" id="mobile-menu-toggle">
                        <span class="material-symbols-rounded">menu</span>
                    </button>
                    <!-- Potential search bar here -->
                </div>
                <div class="header-right">
                    <button class="theme-toggle-btn" id="theme-toggle" title="Toggle Theme">
                        <span class="material-symbols-rounded" id="theme-icon">dark_mode</span>
                    </button>
                    <div class="user-profile">
                        <div class="avatar" id="header-avatar">U</div>
                        <span style="font-weight: 500;" id="header-user-name">User</span>
                    </div>
                </div>
            </header>
        `;
    },

    AppShell() {
        return `
            <div class="app-container">
                ${this.Sidebar()}
                <div class="main-wrapper">
                    ${this.Header()}
                    <main class="main-content" id="main-content"></main>
                </div>
            </div>
        `;
    }
};
