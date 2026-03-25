Views.Profile = () => {
    const user = App.user || { name: 'Student', email: 'student@example.com' };

    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Profile & Settings</h1>
                <p class="page-subtitle">Manage your account and preferences.</p>
            </div>
            <button id="logout-btn-page" class="btn-secondary" style="color: var(--danger); border-color: rgba(239, 68, 68, 0.3);">
                <span class="material-symbols-rounded">logout</span>
                Log Out
            </button>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 32px; align-items: start;">
            <div class="card" style="text-align: center; padding: 48px 24px;">
                <div style="width: 120px; height: 120px; border-radius: 50%; background-color: var(--accent-primary); color: white; display: inline-flex; align-items: center; justify-content: center; font-size: 3rem; font-weight: 700; margin-bottom: 24px;">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <h2 style="font-size: 1.5rem; margin-bottom: 8px;">${user.name}</h2>
                <p style="color: var(--text-secondary); margin-bottom: 24px;">${user.email || 'No email provided'}</p>
                <div style="display: flex; justify-content: center;">
                    <span style="background-color: rgba(99, 102, 241, 0.1); color: var(--accent-primary); padding: 6px 16px; border-radius: 20px; font-weight: 500; font-size: 0.875rem;">Premium Member</span>
                </div>
            </div>

            <div class="card" style="padding: 32px;">
                <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color);">Personal Information</h3>
                
                <form id="profile-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" class="form-control" value="${user.name}">
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" class="form-control" value="${user.email || ''}">
                    </div>
                    <div class="form-group">
                        <label>Profile Photo (File Upload HTML)</label>
                        <input type="file" id="profile-photo-input" class="form-control" accept="image/*">
                        <small id="profile-photo-name" style="display:block; margin-top:8px; color: var(--text-secondary);">No file chosen</small>
                    </div>
                    <div class="form-group">
                        <label>Study Goal (Hours/Week)</label>
                        <input type="number" class="form-control" value="10">
                    </div>
                    
                    <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 24px; margin-top: 48px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color);">Preferences</h3>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <div>
                            <div style="font-weight: 500;">Study Reminders</div>
                            <div style="font-size: 0.875rem; color: var(--text-secondary);">Receive notifications when it's time to study.</div>
                        </div>
                        <label style="position: relative; display: inline-block; width: 50px; height: 26px;">
                            <input type="checkbox" checked style="opacity: 0; width: 0; height: 0;">
                            <span style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: var(--success); transition: .4s; border-radius: 34px;">
                                <span style="position: absolute; height: 20px; width: 20px; left: 26px; bottom: 3px; background-color: white; border-radius: 50%; transition: .4s;"></span>
                            </span>
                        </label>
                    </div>

                    <button type="submit" class="btn-primary" style="max-width: 200px; margin-top: 24px;">Save Changes</button>
                </form>
            </div>
        </div>
    `;
};

Views.initProfile = () => {
    const profileForm = document.getElementById('profile-form');
    const photoInput = document.getElementById('profile-photo-input');
    const photoName = document.getElementById('profile-photo-name');

    if (photoInput) {
        photoInput.addEventListener('change', (event) => {
            const file = event.target.files && event.target.files[0];
            photoName.innerText = file ? file.name : 'No file chosen';
        });
    }

    if (profileForm) {
        profileForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const file = photoInput && photoInput.files && photoInput.files[0];
            if (file) {
                App.showToast(`Profile saved with file: ${file.name}`);
            } else {
                App.showToast('Profile saved (no file selected)');
            }
            // Here we can save the file metadata or upload data as needed.
        });
    }
    const logoutBtn = document.getElementById('logout-btn-page');
    if (logoutBtn) {
        logoutBtn.onclick = () => App.logout();
    }
};
