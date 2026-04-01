// www/js/auth.js

// This is the entry point for a Cordova app.
// It waits until the device APIs are ready before executing any code.
document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    // When the device is ready, check if the user is already logged in.
    checkLoginState();
    // Re-apply language settings on page load
    if (typeof toggleLanguage === 'function') {
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
             // This ensures the UI matches the stored language preference
             toggleLanguage();
             toggleLanguage(); // Call twice to cycle back and apply
        }
    }
}

/**
 * Checks if the user is logged in by looking at localStorage.
 * If they are, it redirects them to the dashboard.
 * This prevents users from having to log in every time they open the app.
 */
function checkLoginState() {
    // We only perform this check if we are on the login page (index.html).
    // This prevents a redirect loop on the dashboard page.
    if (window.location.pathname.endsWith('index.html')) {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (isLoggedIn === 'true') {
            console.log('User is already logged in. Redirecting to dashboard.');
            window.location.href = 'dashboard.html';
        }
    }
}

/**
 * Handles the login process when the user clicks the "Login" button.
 */
function handleLogin() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const errorDiv = document.getElementById("login-error");

    // Simple hardcoded credentials check
    if (user === "admin" && pass === "fcit") {
        console.log('Login successful.');
        // If credentials are correct, set the isLoggedIn flag in localStorage.
        localStorage.setItem('isLoggedIn', 'true');
        // Redirect to the main dashboard.
        window.location.href = "dashboard.html";
    } else {
        console.log('Login failed.');
        // If credentials are wrong, display an error message.
        // The message is retrieved from the translations object in lang.js
        if (errorDiv && window.translations && window.currentLang) {
            errorDiv.innerHTML = translations[currentLang].error;
        }
    }
}

/**
 * Handles the logout process.
 */
function logout() {
    console.log('Logging out.');
    // Remove the isLoggedIn flag from localStorage.
    localStorage.removeItem('isLoggedIn');
    // Redirect the user back to the login screen.
    window.location.href = "index.html";
}
