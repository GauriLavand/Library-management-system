// Simple hardcoded login credentials
const validCredentials = {
    username: 'gauri', // Change this to whatever username you want
    password: 'gauri@123' // Change this to whatever password you want
};

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting the traditional way

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === validCredentials.username && password === validCredentials.password) {
        
        window.location.href = "stu_erp.html";  bank page
    } else {
        alert("Invalid credentials. Please try again.");
    }
});

