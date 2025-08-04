// Load users array from localStorage, or initialize as empty array
let users = JSON.parse(localStorage.getItem('users')) || [];

// Function to register a new user
function registerUser(fullName, email, password) {
    // Check if the email is already registered
    const userAlreadyExists = users.some(user => user.email === email);

    if (userAlreadyExists) {
        alert('This email is already registered. Please login.');
    } else {
        // Add new user to users array
        const newUser = {
            fullName: fullName,
            email: email,
            password: password
        };
        users.push(newUser);

        // Save updated users array to localStorage
        localStorage.setItem('users', JSON.stringify(users));

        alert('Registration successful! You can now login.');
        // Redirect to Login Page
        window.location.href = "index.html";
    }
}

// Function to log in a user
function loginUser(email, password) {
    // Find user matching the email and password
    const existingUser = users.find(user => user.email === email && user.password === password);

    if (existingUser) {
        // Save the logged-in user info to localStorage
        localStorage.setItem('loggedInUser', JSON.stringify(existingUser));

        // Redirect to Home Page
        window.location.href = "home.html";
    } else {
        alert('Incorrect email or password. Please try again.');
    }
}

// Function to log out a user
function logoutUser() {
    // Remove logged-in user info from localStorage
    localStorage.removeItem('loggedInUser');

    // Redirect to Login Page
    window.location.href = "index.html";
}

// Function to display logged-in user's name on Home Page
function displayUser() {
    // Get the logged-in user from localStorage
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

    if (loggedInUser) {
        // Show user's full name in Navbar
        document.getElementById('navbarUser').innerText = `Welcome, ${loggedInUser.fullName}`;
    } else {
        // If no user is logged in, redirect to Login Page
        window.location.href = "index.html";
    }
}

// Function called when user submits the Register form
function register(event) {
    event.preventDefault(); // Prevent form from refreshing the page

    // Get form values
    const fullName = document.getElementById('registerFullName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    // Call the function to register user
    registerUser(fullName, email, password);
}

// Function called when user submits the Login form
function login(event) {
    event.preventDefault(); // Prevent form from refreshing the page

    // Get form values
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Call the function to login user
    loginUser(email, password);

}
