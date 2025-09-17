document.addEventListener('DOMContentLoaded', () => {
    const themeToggleButton = document.getElementById('theme-toggle');
    if (themeToggleButton) {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'dark') {
            document.body.classList.add('dark-mode');
        }

        themeToggleButton.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            let theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
        });
    }
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form-container');
    const registerForm = document.getElementById('register-form-container');

    if (showRegisterLink && registerForm) {
        showRegisterLink.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.display = 'block';
        });
    }
    
    if (showLoginLink && registerForm) {
        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.display = 'none';
        });
    }
    const showResolvedBtn = document.getElementById('show-resolved-btn');
    const resolvedContainer = document.getElementById('resolved-complaints-container');
    
    if (showResolvedBtn && resolvedContainer) {
        showResolvedBtn.addEventListener('click', async () => {
            try {
                const response = await fetch('/admin/complaints/resolved');
                if (!response.ok) throw new Error('Network response was not ok');
                const complaints = await response.json();
                
                const list = document.getElementById('resolved-list');
                list.innerHTML = '';
                
                if(complaints.length > 0) {
                    complaints.forEach(c => {
                        list.innerHTML += `
                            <div class="complaint-card status-resolved">
                                <h4>${c.complaintName} (ID: ${c.complaintNumber})</h4>
                                <p><strong>Citizen:</strong> ${c.citizenName} (${c.citizenPhone})</p>
                                <p><strong>Resolved On:</strong> ${new Date(c.date).toLocaleDateString()}</p>
                            </div>
                        `;
                    });
                } else {
                    list.innerHTML = '<p>No resolved complaints found.</p>';
                }

                resolvedContainer.style.display = 'block';
                showResolvedBtn.style.display = 'none'; 

            } catch (error) {
                console.error('Failed to fetch resolved complaints:', error);
                document.getElementById('resolved-list').innerHTML = '<p>Error loading complaints.</p>';
            }
        });
    }
});