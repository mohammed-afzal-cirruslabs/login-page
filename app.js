// Login Application JavaScript
// Features: Theme toggle, form validation, login flow, SSO integration

// ============================================
// Theme Management
// ============================================

class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = document.querySelector('.theme-icon');
        this.init();
    }

    init() {
        // Load saved theme or default to light
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);

        // Add event listener
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateIcon(theme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    updateIcon(theme) {
        this.themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// ============================================
// Form Validation
// ============================================

class FormValidator {
    constructor() {
        this.emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    }

    validateEmail(email) {
        if (!email) {
            return { valid: false, message: 'Email is required' };
        }
        if (!this.emailRegex.test(email)) {
            return { valid: false, message: 'Please enter a valid email address' };
        }
        return { valid: true, message: '' };
    }

    validatePassword(password) {
        if (!password) {
            return { valid: false, message: 'Password is required' };
        }
        if (password.length < 6) {
            return { valid: false, message: 'Password must be at least 6 characters' };
        }
        return { valid: true, message: '' };
    }

    validateRequired(value, fieldName) {
        if (!value || value.trim() === '') {
            return { valid: false, message: `${fieldName} is required` };
        }
        return { valid: true, message: '' };
    }

    showError(inputElement, errorElement, message) {
        inputElement.classList.add('error');
        errorElement.textContent = message;
        inputElement.setAttribute('aria-invalid', 'true');
    }

    clearError(inputElement, errorElement) {
        inputElement.classList.remove('error');
        errorElement.textContent = '';
        inputElement.setAttribute('aria-invalid', 'false');
    }
}

// ============================================
// Alert Manager
// ============================================

class AlertManager {
    constructor() {
        this.container = document.getElementById('alertContainer');
    }

    show(message, type = 'error') {
        // Clear existing alerts
        this.clear();

        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.setAttribute('role', 'alert');
        
        const icon = type === 'error' ? '⚠️' : '✓';
        alert.innerHTML = `<span>${icon}</span><span>${message}</span>`;
        
        this.container.appendChild(alert);

        // Auto-dismiss after 5 seconds
        setTimeout(() => this.clear(), 5000);
    }

    clear() {
        this.container.innerHTML = '';
    }
}

// ============================================
// Login Manager
// ============================================

class LoginManager {
    constructor() {
        this.form = document.getElementById('loginForm');
        this.emailInput = document.getElementById('email');
        this.passwordInput = document.getElementById('password');
        this.loginButton = document.getElementById('loginButton');
        this.btnText = this.loginButton.querySelector('.btn-text');
        this.btnLoader = this.loginButton.querySelector('.btn-loader');
        
        this.validator = new FormValidator();
        this.alertManager = new AlertManager();
        
        // Test credentials
        this.validCredentials = [
            { email: 'user@example.com', password: 'password123' },
            { email: 'admin@test.com', password: 'admin123' },
            { email: 'test@demo.com', password: 'test123' }
        ];

        this.init();
    }

    init() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Real-time validation
        this.emailInput.addEventListener('blur', () => this.validateEmailField());
        this.passwordInput.addEventListener('blur', () => this.validatePasswordField());

        // Clear errors on input
        this.emailInput.addEventListener('input', () => {
            this.validator.clearError(this.emailInput, document.getElementById('emailError'));
        });
        this.passwordInput.addEventListener('input', () => {
            this.validator.clearError(this.passwordInput, document.getElementById('passwordError'));
        });
    }

    validateEmailField() {
        const result = this.validator.validateEmail(this.emailInput.value);
        const errorElement = document.getElementById('emailError');
        
        if (!result.valid) {
            this.validator.showError(this.emailInput, errorElement, result.message);
            return false;
        } else {
            this.validator.clearError(this.emailInput, errorElement);
            return true;
        }
    }

    validatePasswordField() {
        const result = this.validator.validatePassword(this.passwordInput.value);
        const errorElement = document.getElementById('passwordError');
        
        if (!result.valid) {
            this.validator.showError(this.passwordInput, errorElement, result.message);
            return false;
        } else {
            this.validator.clearError(this.passwordInput, errorElement);
            return true;
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        // Clear previous alerts
        this.alertManager.clear();

        // Validate all fields
        const emailValid = this.validateEmailField();
        const passwordValid = this.validatePasswordField();

        if (!emailValid || !passwordValid) {
            this.alertManager.show('Please fix the errors before submitting', 'error');
            return;
        }

        // Show loading state
        this.setLoading(true);

        // Simulate API call
        await this.simulateLogin();
    }

    async simulateLogin() {
        const email = this.emailInput.value;
        const password = this.passwordInput.value;

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Check credentials
        const isValid = this.validCredentials.some(
            cred => cred.email === email && cred.password === password
        );

        this.setLoading(false);

        if (isValid) {
            this.alertManager.show('Login successful! Redirecting...', 'success');
            
            // Store session
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('userEmail', email);

            // Redirect after 1.5 seconds
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            this.alertManager.show('Invalid email or password. Please try again.', 'error');
            this.passwordInput.value = '';
            this.passwordInput.focus();
        }
    }

    setLoading(loading) {
        this.loginButton.disabled = loading;
        this.btnText.style.display = loading ? 'none' : 'inline';
        this.btnLoader.style.display = loading ? 'flex' : 'none';
    }
}

// ============================================
// SSO Manager
// ============================================

class SSOManager {
    constructor() {
        this.googleButton = document.getElementById('googleSSO');
        this.microsoftButton = document.getElementById('microsoftSSO');
        this.alertManager = new AlertManager();
        this.init();
    }

    init() {
        this.googleButton.addEventListener('click', () => this.handleGoogleSSO());
        this.microsoftButton.addEventListener('click', () => this.handleMicrosoftSSO());
    }

    handleGoogleSSO() {
        console.log('Google SSO initiated');
        this.alertManager.show('Google SSO: This would redirect to Google OAuth in production', 'error');
        
        // In production, this would redirect to:
        // window.location.href = 'https://accounts.google.com/o/oauth2/v2/auth?...';
    }

    handleMicrosoftSSO() {
        console.log('Microsoft SSO initiated');
        this.alertManager.show('Microsoft SSO: This would redirect to Microsoft OAuth in production', 'error');
        
        // In production, this would redirect to:
        // window.location.href = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize?...';
    }
}

// ============================================
// Contact Form Manager
// ============================================

class ContactFormManager {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.nameInput = document.getElementById('contactName');
        this.emailInput = document.getElementById('contactEmail');
        this.messageInput = document.getElementById('message');
        this.backButton = document.getElementById('backToLogin');
        
        this.validator = new FormValidator();
        this.alertManager = new AlertManager();
        
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.backButton.addEventListener('click', () => this.showLoginForm());

        // Real-time validation
        this.nameInput.addEventListener('blur', () => this.validateNameField());
        this.emailInput.addEventListener('blur', () => this.validateEmailField());
        this.messageInput.addEventListener('blur', () => this.validateMessageField());
    }

    validateNameField() {
        const result = this.validator.validateRequired(this.nameInput.value, 'Name');
        const errorElement = document.getElementById('nameError');
        
        if (!result.valid) {
            this.validator.showError(this.nameInput, errorElement, result.message);
            return false;
        } else {
            this.validator.clearError(this.nameInput, errorElement);
            return true;
        }
    }

    validateEmailField() {
        const result = this.validator.validateEmail(this.emailInput.value);
        const errorElement = document.getElementById('contactEmailError');
        
        if (!result.valid) {
            this.validator.showError(this.emailInput, errorElement, result.message);
            return false;
        } else {
            this.validator.clearError(this.emailInput, errorElement);
            return true;
        }
    }

    validateMessageField() {
        const result = this.validator.validateRequired(this.messageInput.value, 'Message');
        const errorElement = document.getElementById('messageError');
        
        if (!result.valid) {
            this.validator.showError(this.messageInput, errorElement, result.message);
            return false;
        } else {
            this.validator.clearError(this.messageInput, errorElement);
            return true;
        }
    }

    async handleSubmit(e) {
        e.preventDefault();

        const nameValid = this.validateNameField();
        const emailValid = this.validateEmailField();
        const messageValid = this.validateMessageField();

        if (!nameValid || !emailValid || !messageValid) {
            this.alertManager.show('Please fix the errors before submitting', 'error');
            return;
        }

        // Simulate sending message
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        this.alertManager.show('Message sent successfully! We\'ll get back to you soon.', 'success');
        this.form.reset();
    }

    showLoginForm() {
        document.querySelector('.login-card').style.display = 'block';
        document.getElementById('contactSection').style.display = 'none';
    }
}

// ============================================
// Navigation Manager
// ============================================

class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        // Handle "Forgot password" link
        const forgotLink = document.querySelector('.forgot-link');
        if (forgotLink) {
            forgotLink.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Password reset functionality would be implemented here');
            });
        }

        // Handle "Sign up" link
        const signupLink = document.querySelector('.signup-link a');
        if (signupLink) {
            signupLink.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Sign up page would be shown here');
            });
        }
    }
}

// ============================================
// Dashboard Page (for successful login redirect)
// ============================================

function createDashboardPage() {
    const dashboardHTML = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Welcome</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        .dashboard-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }
        .dashboard-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: var(--bg-card);
            border-radius: 12px;
            box-shadow: var(--shadow);
        }
        .dashboard-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }
        .dashboard-card {
            padding: 2rem;
            background: var(--bg-card);
            border-radius: 12px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
        }
        .dashboard-card h3 {
            margin-bottom: 1rem;
            color: var(--text-primary);
        }
        .dashboard-card p {
            color: var(--text-secondary);
        }
        .logout-btn {
            padding: 0.5rem 1.5rem;
            background: var(--btn-primary-bg);
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
        }
        .logout-btn:hover {
            background: var(--btn-primary-hover);
        }
    </style>
</head>
<body>
    <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
        <span class="theme-icon">🌙</span>
    </button>

    <div class="dashboard-container">
        <div class="dashboard-header">
            <div>
                <h1>Welcome to Dashboard</h1>
                <p id="userEmail"></p>
            </div>
            <button class="logout-btn" onclick="logout()">Logout</button>
        </div>

        <div class="dashboard-content">
            <div class="dashboard-card">
                <h3>✓ Login Successful</h3>
                <p>You have successfully logged in to the application.</p>
            </div>
            <div class="dashboard-card">
                <h3>🎨 Theme Toggle</h3>
                <p>Try the theme toggle button to switch between light and dark modes.</p>
            </div>
            <div class="dashboard-card">
                <h3>🔒 Secure Session</h3>
                <p>Your session is securely managed and will persist across page reloads.</p>
            </div>
        </div>
    </div>

    <script>
        // Check if user is logged in
        if (!sessionStorage.getItem('isLoggedIn')) {
            window.location.href = 'index.html';
        }

        // Display user email
        const userEmail = sessionStorage.getItem('userEmail');
        document.getElementById('userEmail').textContent = userEmail;

        // Logout function
        function logout() {
            sessionStorage.clear();
            window.location.href = 'index.html';
        }

        // Theme management
        class ThemeManager {
            constructor() {
                this.themeToggle = document.getElementById('themeToggle');
                this.themeIcon = document.querySelector('.theme-icon');
                this.init();
            }

            init() {
                const savedTheme = localStorage.getItem('theme') || 'light';
                this.setTheme(savedTheme);
                this.themeToggle.addEventListener('click', () => this.toggleTheme());
            }

            setTheme(theme) {
                document.documentElement.setAttribute('data-theme', theme);
                localStorage.setItem('theme', theme);
                this.updateIcon(theme);
            }

            toggleTheme() {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                this.setTheme(newTheme);
            }

            updateIcon(theme) {
                this.themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
            }
        }

        new ThemeManager();
    </script>
</body>
</html>`;

    return dashboardHTML;
}

// ============================================
// Initialize Application
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    new ThemeManager();
    new LoginManager();
    new SSOManager();
    new ContactFormManager();
    new NavigationManager();

    console.log('Login application initialized successfully');
    console.log('Test credentials:');
    console.log('  - user@example.com / password123');
    console.log('  - admin@test.com / admin123');
    console.log('  - test@demo.com / test123');
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ThemeManager,
        FormValidator,
        LoginManager,
        SSOManager,
        ContactFormManager
    };
}
