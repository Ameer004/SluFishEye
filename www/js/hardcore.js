function handleLogin() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const error = document.getElementById("login-error");
  if (user === "admin" && pass === "fcit") {
    // Set a session flag in localStorage
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    // Display error message for incorrect credentials
    error.innerText = translations[currentLang].error;
  }
}