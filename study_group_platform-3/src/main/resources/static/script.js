const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const signupForm = document.getElementById('signupForm');

// --- PANEL SLIDING LOGIC ---
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// --- PASSWORD VALIDATION LOGIC ---
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const strengthText = document.getElementById("strengthText");

password.addEventListener("input", function () {
    const value = password.value;
    const isLongEnough = value.length >= 8;

    if (!isLongEnough) {
        passwordError.innerText = "Password must be at least 8 characters.";
        passwordError.style.display = "block";
        password.classList.add("input-error");
    } else {
        passwordError.style.display = "none";
        password.classList.remove("input-error");
        password.classList.add("input-success");
    }

    if (value.length < 8) {
        strengthText.innerText = "Strength: Weak";
        strengthText.style.color = "red";
    } else if (value.length < 12) {
        strengthText.innerText = "Strength: Medium";
        strengthText.style.color = "orange";
    } else {
        strengthText.innerText = "Strength: Strong";
        strengthText.style.color = "green";
    }
});

confirmPassword.addEventListener("input", function () {
    if (confirmPassword.value !== password.value) {
        confirmError.innerText = "Passwords do not match.";
        confirmError.style.display = "block";
        confirmPassword.classList.add("input-error");
    } else {
        confirmError.style.display = "none";
        confirmPassword.classList.remove("input-error");
        confirmPassword.classList.add("input-success");
    }
});

// --- BACKEND INTEGRATION ---

// 1. Handle Sign Up
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Final check before sending
    if (password.value !== confirmPassword.value || password.value.length < 8) {
        Swal.fire({
            icon: 'warning',
            title: 'Wait...',
            text: 'Please fix the errors in the form before submitting.',
            confirmButtonColor: '#FF4B2B'
        });
        return;
    }

    const formData = {
        name: document.getElementById('signupName').value,
        email: document.getElementById('signupEmail').value,
        password: password.value,
        university: document.getElementById('university').value,
        passingYear: parseInt(document.getElementById('passingYear').value)
    };

    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();

        if (response.ok) {
            // SUCCESS ALERT
            Swal.fire({
                title: 'Registration Successful!',
                text: 'Welcome to the platform, ' + formData.name,
                icon: 'success',
                confirmButtonColor: '#ff4b2b',
                heightAuto: false
            }).then(() => {
                // UI Cleanup
                container.classList.remove("right-panel-active");
                signupForm.reset();
                password.classList.remove("input-success", "input-error");
                confirmPassword.classList.remove("input-success", "input-error");
                strengthText.innerText = "";
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Registration Failed',
                text: result.message || 'Something went wrong.',
                confirmButtonColor: '#FF4B2B'
            });
        }
    } catch (err) {
        // Shown when backend is not written/running
        Swal.fire({
            icon: 'error',
            title: 'Server Error',
            text: 'Could not connect to the server. Make sure your backend is running!',
            confirmButtonColor: '#FF4B2B'
        });
    }
});

// HANDLE SIGN IN (WITH REDIRECTION)
document.querySelector('.sign-in-container form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    const passwordVal = e.target.querySelector('input[type="password"]').value;

    try {
        const response = await fetch('/api/auth/signin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password: passwordVal })
        });
        
        const result = await response.json();

		if (response.ok) {
		    localStorage.setItem("userEmail", email);

		    Swal.fire({
		        title: 'Welcome Back!',
		        text: result.message || 'Login successful!',
		        icon: 'success',
		        confirmButtonColor: '#ff4b2b',
		        confirmButtonText: 'Go to Dashboard', // Clearer text
		        showConfirmButton: true,
		        timer: 3000,
		        timerProgressBar: true,
		        allowOutsideClick: false
		    }).then(() => {
		        // This will fire when the timer ends OR the button is clicked
		        window.location.href = "dashboard.html"; 
		    });
		} else {
            Swal.fire({ 
                icon: 'error', 
                title: 'Login Failed', 
                text: result.message || 'Invalid email or password.', 
                confirmButtonColor: '#FF4B2B' 
            });
        }
    } catch (err) {
        console.error("Login Error:", err);
        Swal.fire({ 
            icon: 'error', 
            title: 'Server Error', 
            text: 'Backend not running! Check your console (F12).', 
            confirmButtonColor: '#FF4B2B' 
        });
    }
});