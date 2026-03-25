// Core Application Router and State Management

const App = {
    // Current route details
    currentRoute: '',
    user: null,

    // Initialize the app
    init() {
        this.checkAuth();
        this.setupRouter();
        this.setupTheme();
        
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Initial route handling
        this.handleRoute();
    },

    checkAuth() {
        // Mock token check
        const storedUser = localStorage.getItem('sa_user');
        if (storedUser) {
            this.user = JSON.parse(storedUser);
        } else {
            this.user = null;
        }
    },

    login(userData) {
        this.user = userData;
        localStorage.setItem('sa_user', JSON.stringify(userData));
        window.location.hash = '#dashboard';
    },

    logout() {
        this.user = null;
        localStorage.removeItem('sa_user');
        window.location.hash = '#login';
    },

    setupTheme() {
        const theme = localStorage.getItem('sa_theme') || 'light';
        document.body.className = theme;
    },

    toggleTheme() {
        const isDark = document.body.classList.contains('dark');
        const newTheme = isDark ? 'light' : 'dark';
        document.body.className = newTheme;
        localStorage.setItem('sa_theme', newTheme);
        
        // Update the icon if header is present
        const icon = document.querySelector('#theme-icon');
        if (icon) {
            icon.textContent = newTheme === 'dark' ? 'light_mode' : 'dark_mode';
        }
    },

    setupRouter() {
        // Base structure generator function
        this.render = (html, requiresShell = true) => {
            const appDiv = document.getElementById('app');
            if (requiresShell) {
                // If the shell isn't already there, inject it
                if (!document.getElementById('main-content')) {
                    appDiv.innerHTML = Components.AppShell();
                }
                document.getElementById('main-content').innerHTML = html;
                this.updateSidebarActive();
                
                // Set Header info
                const userNameEl = document.getElementById('header-user-name');
                const avatarEl = document.getElementById('header-avatar');
                if (userNameEl && this.user) userNameEl.textContent = this.user.name;
                if (avatarEl && this.user) avatarEl.textContent = this.user.name.charAt(0).toUpperCase();

                // Setup toggle theme button listener
                const themeBtn = document.getElementById('theme-toggle');
                if(themeBtn) {
                    themeBtn.onclick = () => this.toggleTheme();
                    document.getElementById('theme-icon').textContent = document.body.classList.contains('dark') ? 'light_mode' : 'dark_mode';
                }

                // Setup logout button listener
                const logoutBtn = document.getElementById('logout-btn');
                if(logoutBtn) {
                    logoutBtn.onclick = () => this.logout();
                }

                // Setup Mobile sidebar toggle
                const menuToggle = document.getElementById('mobile-menu-toggle');
                const sidebar = document.getElementById('app-sidebar');
                if (menuToggle && sidebar) {
                    menuToggle.onclick = () => sidebar.classList.toggle('open');
                }
            } else {
                // For Auth and Home pages
                appDiv.innerHTML = html;
            }
        };
    },

    updateSidebarActive() {
        const hash = window.location.hash || '#';
        document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.remove('active');
            if (el.getAttribute('href') === hash) {
                el.classList.add('active');
            }
        });
    },

    showToast(message, type = 'success') {
        const oldToast = document.querySelector('.toast');
        if (oldToast) oldToast.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span class="material-symbols-rounded">${type === 'success' ? 'check_circle' : 'error'}</span> ${message}`;
        document.body.appendChild(toast);

        // Show
        setTimeout(() => toast.classList.add('show'), 10);

        // Hide
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    handleRoute() {
        const hash = window.location.hash || '#';
        this.currentRoute = hash;

        // Protected Routes Guard
        const publicRoutes = ['#', '#login', '#signup'];
        if (!this.user && !publicRoutes.includes(hash)) {
            window.location.hash = '#login';
            return;
        }

        // Routing Logic
        switch (hash) {
            case '#':
                this.render(Views.Home(), false);
                Views.initHome();
                break;
            case '#login':
                if(this.user) { window.location.hash = '#dashboard'; return; }
                this.render(Views.Login(), false);
                Views.initLogin();
                break;
            case '#signup':
                if(this.user) { window.location.hash = '#dashboard'; return; }
                this.render(Views.Signup(), false);
                Views.initSignup();
                break;
            case '#dashboard':
                this.render(Views.Dashboard(), true);
                Views.initDashboard();
                break;
            case '#notes':
                this.render(Views.Notes(), true);
                Views.initNotes();
                break;
            case '#quiz':
                this.render(Views.Quiz(), true);
                Views.initQuiz();
                break;
            case '#progress':
                this.render(Views.Progress(), true);
                Views.initProgress();
                break;
            case '#saved':
                this.render(Views.Saved(), true);
                Views.initSaved();
                break;
            case '#profile':
                this.render(Views.Profile(), true);
                Views.initProfile();
                break;
            default:
                this.render(Views.Dashboard(), true);
                Views.initDashboard();
        }
    }
};

// Initialize app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
