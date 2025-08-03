document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
 
    form.addEventListener('submit', function (e) {
        e.preventDefault();
 
        const fname = document.getElementById('fname').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const donation = document.getElementById('donation').value.trim();
        const password = document.getElementById('password').value;
        const termsChecked = document.getElementById('terms').checked;
 
        if (!fname || !email || !phone || !donation || !password) {
            alert("All fields must be filled.");
            return;
        }
 
        const namePattern = /^[A-Za-z]{3,}$/;
        if (!namePattern.test(fname)) {
            alert("First name must be at least 3 alphabetic characters.");
            return;
        }
 
 
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
 
      
        const phonePattern = /^\d{11}$/;
        if (!phonePattern.test(phone)) {
            alert("Phone number must be exactly 11 digits.");
            return;
        }
 
        // Validate donation amount: must be numeric and non-negative
        if (isNaN(donation) || Number(donation) < 0) {
            alert("Donation amount must be a valid positive number.");
            return;
        }
 
        // Validate password: at least 1 uppercase, 1 lowercase, 1 digit
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
        if (!passwordPattern.test(password)) {
            alert("Password must contain at least one uppercase letter, one lowercase letter, and one digit.");
            return;
        }
 
        // Validate terms and conditions checkbox
        if (!termsChecked) {
            alert("You must agree to the Terms & Conditions.");
            return;
        }
 
        // If all validations pass
        alert("Thank you! Your donation was submitted successfully.");
        form.submit(); // Submit the form (opens in new tab if target is set)
    });
});