// Authentication state
let currentUser = null;
let isLoginMode = true;

// Authentication functions
function showAuthPage() {
    if (currentUser) {
        // If user is already logged in, log them out
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateNavForUser();
        showHomePage();
        alert('You have been logged out.');
    } else {
        document.getElementById('auth-page').classList.remove('hidden');
        document.getElementById('home-page').classList.add('hidden');
        document.getElementById('course-detail-page').classList.add('hidden');
    }
}

function toggleAuthMode(e) {
    e.preventDefault();
    isLoginMode = !isLoginMode;

    if (isLoginMode) {
        document.getElementById('auth-title').textContent = 'Login to Your Account';
        document.getElementById('auth-submit').textContent = 'Login';
        document.getElementById('auth-switch-text').textContent = "Don't have an account? ";
        document.getElementById('auth-switch-link').textContent = 'Sign up';
        document.getElementById('confirm-password-group').classList.add('hidden');
        document.getElementById('confirm-password').required = false;
    } else {
        document.getElementById('auth-title').textContent = 'Create Your Account';
        document.getElementById('auth-submit').textContent = 'Sign Up';
        document.getElementById('auth-switch-text').textContent = 'Already have an account? ';
        document.getElementById('auth-switch-link').textContent = 'Login';
        document.getElementById('confirm-password-group').classList.remove('hidden');
        document.getElementById('confirm-password').required = true;
    }
}

function handleAuthSubmit(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (isLoginMode) {
        // Login logic
        // For demo purposes, we'll accept any non-empty credentials
        if (email && password) {
            currentUser = { email, name: email.split('@')[0] };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateNavForUser();
            showHomePage();
            alert(`Welcome back, ${currentUser.name}!`);
        } else {
            alert('Please enter both email and password.');
        }
    } else {
        // Signup logic
        const confirmPassword = document.getElementById('confirm-password').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        if (email && password) {
            currentUser = { email, name: email.split('@')[0] };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateNavForUser();
            showHomePage();
            alert(`Account created successfully! Welcome, ${currentUser.name}!`);
        } else {
            alert('Please fill in all fields.');
        }
    }
}

function updateNavForUser() {
    const navLogin = document.getElementById('nav-login');
    if (currentUser) {
        navLogin.textContent = 'Logout';
    } else {
        navLogin.textContent = 'Login';
    }
}

// Check if user is logged in from localStorage
function checkAuthStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateNavForUser();
    }
}