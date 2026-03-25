Views.Login = () => {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <span class="material-symbols-rounded" style="font-size: 32px;">school</span>
                </div>
                <h1>Welcome Back</h1>
                <p>Log in to access your study materials</p>
                
                <form id="login-form">
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" id="login-email" class="form-control" placeholder="you@example.com" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="login-password" class="form-control" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn-primary">Log In</button>
                </form>
                
                <div class="auth-links">
                    Don't have an account? <a href="#signup">Sign up</a>
                </div>
            </div>
        </div>
    `;
};

Views.initLogin = () => {
    const form = document.getElementById('login-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            // Mock authentication
            App.login({ email: email, name: email.split('@')[0] });
        });
    }
};

Views.Signup = () => {
    return `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <span class="material-symbols-rounded" style="font-size: 32px;">school</span>
                </div>
                <h1>Create Account</h1>
                <p>Start your AI learning journey today</p>
                
                <form id="signup-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="signup-name" class="form-control" placeholder="John Doe" required>
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" id="signup-email" class="form-control" placeholder="you@example.com" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="signup-password" class="form-control" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn-primary">Sign Up</button>
                </form>
                
                <div class="auth-links">
                    Already have an account? <a href="#login">Log in</a>
                </div>
            </div>
        </div>
    `;
};

Views.initSignup = () => {
    const form = document.getElementById('signup-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            App.login({ email: email, name: name });
        });
    }
};
