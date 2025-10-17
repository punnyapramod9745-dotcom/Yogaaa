// Mobile menu toggle and scroll effect
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const nav = document.querySelector('.yoga-nav');
    
    // --- Global Functionality ---
    
    // Mobile menu toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Add scroll effect to navigation
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
    
    // Key used to simulate a successful session
    const LOGIN_STATUS_KEY = 'isLoggedIn'; 
    // Key used to store the registered user details for simulation
    const REGISTERED_USER_KEY = 'breatheBloomUser'; 

    
    // =========================================================
    // Dynamic Login/Logout Button Handler
    // =========================================================
    const navCtaLink = document.querySelector('.nav-links .nav-cta');
    
    function handleLogout(e) {
        e.preventDefault();
        localStorage.removeItem(LOGIN_STATUS_KEY);
        // Redirect to home page after logout
        window.location.href = 'index.html'; 
    }
    
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem(LOGIN_STATUS_KEY);
        
        if (navCtaLink) {
            if (isLoggedIn === 'true') {
                // Change the button to Logout
                navCtaLink.textContent = 'Logout';
                navCtaLink.href = '#'; 
                navCtaLink.removeEventListener('click', handleLogout); 
                navCtaLink.addEventListener('click', handleLogout);
                navCtaLink.classList.add('logout-btn'); 
            } else {
                // Ensure it is Login or Sign Up
                navCtaLink.textContent = 'Login or Sign Up';
                navCtaLink.href = 'login.html';
                navCtaLink.removeEventListener('click', handleLogout);
                navCtaLink.classList.remove('logout-btn');
            }
        }
    }
    
    // Run the check immediately on load
    checkLoginStatus();
    // =========================================================

    // =========================================================
    // Join CTA Redirection to Login Gate
    // =========================================================
    document.querySelectorAll('a[href="join.html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const isLoggedIn = localStorage.getItem(LOGIN_STATUS_KEY);
            
            // If user is NOT logged in, prevent default navigation and redirect to login page
            if (isLoggedIn !== 'true') {
                e.preventDefault();
                window.location.href = 'login.html';
            }
            // If logged in, allow the click to proceed to join.html
        });
    });
    // =========================================================


    // --- Login Gate for Protected Pages (poses.html) ---
    
    // Check if the current page is 'poses.html' (the protected page)
    if (window.location.pathname.includes('poses.html')) {
        const isLoggedIn = localStorage.getItem(LOGIN_STATUS_KEY);
        
        // If not logged in, redirect to the login page
        if (!isLoggedIn) {
            window.location.href = 'login.html';
        }
    }
    
    // --- Login/Sign-up Switch Functionality (login.html) ---
    
    const loginContainer = document.getElementById('login-container');
    const signupContainer = document.getElementById('signup-container');
    const formSwitchLinks = document.querySelectorAll('[data-form-target]');
    const authCard = document.querySelector('.auth-card'); 

    if (formSwitchLinks.length > 0) {
        formSwitchLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('data-form-target');
                
                if (targetId === 'signup-container') {
                    loginContainer.classList.remove('active');
                    signupContainer.classList.add('active');
                    document.getElementById('errorBox').style.display = 'none';
                } else if (targetId === 'login-container') {
                    signupContainer.classList.remove('active');
                    loginContainer.classList.add('active');
                    document.getElementById('errorBox').style.display = 'none';
                }
                
                if (authCard) {
                    // Scroll to the top of the auth card for smooth transition
                    authCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
        
        if (loginContainer && signupContainer) {
            loginContainer.classList.add('active');
            signupContainer.classList.remove('active');
        }
    }

    
    // --- Form Handling Logic ---
    
    const loginForm = document.getElementById('loginForm');
    const registrationForm = document.getElementById('registrationForm');
    const errorBox = document.getElementById('errorBox');
    const joinRegistrationForm = document.querySelector('.join-section #registrationForm');


    // 1. Registration (Sign-up) form handling (login.html)
    if (registrationForm && window.location.pathname.includes('login.html')) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(registrationForm);
            const data = {};
            formData.forEach((value, key) => { data[key] = value; });
            
            if (data.password.length < 6) {
                errorBox.textContent = 'Password must be at least 6 characters long.';
                errorBox.style.display = 'block';
                return;
            }
            
            localStorage.setItem(REGISTERED_USER_KEY, JSON.stringify({
                email: data.email,
                password: data.password,
                name: data.firstName
            }));
            
            document.getElementById('registrationForm').style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';
            errorBox.style.display = 'none';
            console.log('User registered and saved to local storage:', data.email);
        });
    }

    // 2. Login form handling
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();
            
            errorBox.style.display = 'none';
            
            if (!email || !password) {
                errorBox.textContent = 'Please enter both email and password.';
                errorBox.style.display = 'block';
                return;
            }

            const registeredData = localStorage.getItem(REGISTERED_USER_KEY);
            
            if (!registeredData) {
                errorBox.textContent = 'No account found. Please sign up first.';
                errorBox.style.display = 'block';
                return;
            }
            
            const registeredUser = JSON.parse(registeredData);
            
            if (registeredUser.email === email && registeredUser.password === password) {
                localStorage.setItem(LOGIN_STATUS_KEY, 'true');
                console.log('Login Successful!');
                
                // Redirect to poses page after login
                window.location.href = 'poses.html'; 
            } else {
                errorBox.textContent = 'Invalid email or password.';
                errorBox.style.display = 'block';
            }
        });
    }

    // 3. Join registration form handling (join.html)
    if (joinRegistrationForm) {
        joinRegistrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            alert('Your registration and goal selection have been submitted! We will contact you soon.');
            
            joinRegistrationForm.style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';
        });
    }

    
    // --- Auxiliary Page Functionality ---
    
    // Tab functionality for yoga poses (poses.html)
    const poseTabButtons = document.querySelectorAll('.poses-section .tab-btn');
    const poseTabContents = document.querySelectorAll('.poses-section .tab-content');
    
    if (poseTabButtons.length > 0 && poseTabContents.length > 0) {
        poseTabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const age = this.getAttribute('data-age');
                
                // 1. Deactivate all buttons
                poseTabButtons.forEach(btn => btn.classList.remove('active'));
                
                // 2. Deactivate all content sections (MUST REMOVE 'active' FROM ALL!)
                poseTabContents.forEach(content => content.classList.remove('active'));
                
                // 3. Activate the clicked button
                this.classList.add('active');
                
                // 4. Activate the corresponding content section by ID
                document.getElementById(age).classList.add('active');
            });
        });
    }
    
    // Contact form handling (contact.html)
    const contactForm = document.getElementById('contactForm');
    const contactSuccessMessage = document.getElementById('contactSuccessMessage');
    const contactFormContent = document.getElementById('contactFormContent');
    
    if (contactForm && contactSuccessMessage && contactFormContent) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 1. Hide the form content
            contactFormContent.style.display = 'none';
            
            // 2. Show the professional success message
            contactSuccessMessage.style.display = 'block';
        });
    }
});