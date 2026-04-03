/* ========================================
   GEN Z LOGIN PAGE — FIREBASE AUTH + UI
   ======================================== */

// --- Firebase Configuration ---
const firebaseConfig = {
    apiKey: "AIzaSyAQn5vG1Wdh4jNQuT0vm7KE1eCVe6RLeeU",
    authDomain: "genzlogin.firebaseapp.com",
    projectId: "genzlogin",
    storageBucket: "genzlogin.firebasestorage.app",
    messagingSenderId: "255903384463",
    appId: "1:255903384463:web:b7055428460a0a6c6b41fa",
    measurementId: "G-V1YXKBSXJ8"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const analytics = firebase.analytics();

// --- Auth State Persistence ---
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

document.addEventListener('DOMContentLoaded', () => {
    // =============================================
    //  DOM ELEMENTS
    // =============================================

    // Views
    const loginView = document.getElementById('loginView');
    const signupView = document.getElementById('signupView');
    const forgotView = document.getElementById('forgotView');
    const loggedInView = document.getElementById('loggedInView');

    // Login form
    const loginCard = document.getElementById('loginCard');
    const glowRing = document.getElementById('glowRing');
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailGroup = document.getElementById('emailGroup');
    const passwordGroup = document.getElementById('passwordGroup');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const togglePassword = document.getElementById('togglePassword');
    const loginBtn = document.getElementById('loginBtn');

    // Signup form
    const signupForm = document.getElementById('signupForm');
    const signupEmailInput = document.getElementById('signupEmail');
    const signupPasswordInput = document.getElementById('signupPassword');
    const signupConfirmInput = document.getElementById('signupConfirm');
    const signupEmailGroup = document.getElementById('signupEmailGroup');
    const signupPasswordGroup = document.getElementById('signupPasswordGroup');
    const signupConfirmGroup = document.getElementById('signupConfirmGroup');
    const signupEmailError = document.getElementById('signupEmailError');
    const signupPasswordError = document.getElementById('signupPasswordError');
    const signupConfirmError = document.getElementById('signupConfirmError');
    const signupBtn = document.getElementById('signupBtn');
    const toggleSignupPassword = document.getElementById('toggleSignupPassword');

    // Forgot form
    const forgotForm = document.getElementById('forgotForm');
    const forgotEmailInput = document.getElementById('forgotEmail');
    const forgotEmailGroup = document.getElementById('forgotEmailGroup');
    const forgotEmailError = document.getElementById('forgotEmailError');
    const forgotBtn = document.getElementById('forgotBtn');

    // Logged in view
    const userEmailDisplay = document.getElementById('userEmail');
    const userUidDisplay = document.getElementById('userUid');
    const userAvatar = document.getElementById('userAvatar');
    const logoutBtn = document.getElementById('logoutBtn');

    // Navigation links
    const signupLink = document.getElementById('signupLink');
    const backToLogin = document.getElementById('backToLogin');
    const forgotLink = document.getElementById('forgotLink');
    const backToLoginFromForgot = document.getElementById('backToLoginFromForgot');

    // Toast
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');

    // Logo
    const logo = document.getElementById('logo');

    // =============================================
    //  VIEW SWITCHING (with animation)
    // =============================================
    function switchView(showView) {
        const views = [loginView, signupView, forgotView, loggedInView];
        views.forEach(view => {
            if (view === showView) {
                view.classList.remove('hidden');
                view.style.animation = 'fadeSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards';
            } else {
                view.classList.add('hidden');
                view.style.animation = '';
            }
        });
    }

    // Navigation event listeners
    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(signupView);
    });

    backToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(loginView);
    });

    forgotLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(forgotView);
    });

    backToLoginFromForgot.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(loginView);
    });

    // =============================================
    //  FIREBASE AUTH STATE OBSERVER
    // =============================================
    auth.onAuthStateChanged((user) => {
        if (user) {
            // User is signed in
            userEmailDisplay.textContent = `logged in as ${user.email}`;
            userUidDisplay.textContent = `UID: ${user.uid.slice(0, 16)}...`;

            // Set avatar based on provider
            if (user.photoURL) {
                userAvatar.innerHTML = `<img src="${user.photoURL}" alt="avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
            } else {
                userAvatar.textContent = '🧑‍💻';
            }

            switchView(loggedInView);
            console.log('✅ User signed in:', user.email);
        } else {
            // User is signed out
            switchView(loginView);
            console.log('👋 User signed out');
        }
    });

    // =============================================
    //  VALIDATION HELPERS
    // =============================================
    function validateEmail(email) {
        if (!email.trim()) return 'yo, we need your email 😤';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return 'that doesn\'t look right bestie 🤔';
        return '';
    }

    function validatePassword(password) {
        if (!password) return 'password can\'t be empty fam 😅';
        if (password.length < 6) return 'need at least 6 chars, no cap 📏';
        return '';
    }

    function validateConfirmPassword(password, confirm) {
        if (!confirm) return 'confirm your password bestie 🙏';
        if (password !== confirm) return 'passwords don\'t match fam 😬';
        return '';
    }

    function showFieldError(group, errorEl, msg) {
        group.classList.add('error');
        errorEl.textContent = msg;
    }

    function clearFieldError(group, errorEl) {
        group.classList.remove('error');
        errorEl.textContent = '';
    }

    // Map Firebase error codes to Gen Z messages
    function getFirebaseErrorMessage(code) {
        const messages = {
            'auth/user-not-found': 'no account with that email bestie 😅',
            'auth/wrong-password': 'wrong password, try again 🔑',
            'auth/invalid-credential': 'wrong email or password bestie 🤔',
            'auth/email-already-in-use': 'that email\'s taken, be unique 💅',
            'auth/weak-password': 'password too weak, level up 💪',
            'auth/invalid-email': 'that email ain\'t valid 📧',
            'auth/too-many-requests': 'too many tries, chill for a sec ⏳',
            'auth/network-request-failed': 'no internet vibes rn 📶',
            'auth/popup-closed-by-user': 'you closed the popup bestie 😅',
            'auth/cancelled-popup-request': 'popup was cancelled 🤷',
            'auth/popup-blocked': 'your browser blocked the popup 🚫',
            'auth/account-exists-with-different-credential': 'account exists with different sign-in 🔄',
        };
        return messages[code] || `something went wrong: ${code} 💀`;
    }

    // =============================================
    //  BUTTON STATE HELPERS
    // =============================================
    function setButtonLoading(btn, loading) {
        if (loading) {
            btn.classList.add('loading');
            btn.disabled = true;
        } else {
            btn.classList.remove('loading');
            btn.disabled = false;
        }
    }

    function setButtonSuccess(btn) {
        btn.classList.remove('loading');
        btn.classList.add('success');
        setTimeout(() => {
            btn.classList.remove('success');
            btn.disabled = false;
        }, 2500);
    }

    function setButtonError(btn) {
        btn.classList.remove('loading');
        btn.disabled = false;
        btn.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => btn.style.animation = '', 500);
    }

    // =============================================
    //  LOGIN WITH EMAIL/PASSWORD
    // =============================================
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Validate
        const emailErr = validateEmail(email);
        const passErr = validatePassword(password);

        if (emailErr) showFieldError(emailGroup, emailError, emailErr);
        else clearFieldError(emailGroup, emailError);

        if (passErr) showFieldError(passwordGroup, passwordError, passErr);
        else clearFieldError(passwordGroup, passwordError);

        if (emailErr || passErr) {
            setButtonError(loginBtn);
            return;
        }

        // Firebase sign in
        setButtonLoading(loginBtn, true);

        try {
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            setButtonSuccess(loginBtn);
            createParticleBurst();
            showToast('you\'re in! slay 💅', 'success');
            console.log('✅ Logged in:', userCredential.user.email);
        } catch (error) {
            console.error('❌ Login error:', error.code, error.message);
            setButtonError(loginBtn);
            const errMsg = getFirebaseErrorMessage(error.code);
            showToast(errMsg, 'error');
            
            // Show inline error based on error type
            if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-email') {
                showFieldError(emailGroup, emailError, errMsg);
            } else if (error.code === 'auth/wrong-password') {
                showFieldError(passwordGroup, passwordError, errMsg);
            } else if (error.code === 'auth/invalid-credential') {
                showFieldError(passwordGroup, passwordError, errMsg);
            }
        }
    });

    // =============================================
    //  SIGNUP WITH EMAIL/PASSWORD
    // =============================================
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = signupEmailInput.value.trim();
        const password = signupPasswordInput.value;
        const confirm = signupConfirmInput.value;

        // Validate
        const emailErr = validateEmail(email);
        const passErr = validatePassword(password);
        const confirmErr = validateConfirmPassword(password, confirm);

        if (emailErr) showFieldError(signupEmailGroup, signupEmailError, emailErr);
        else clearFieldError(signupEmailGroup, signupEmailError);

        if (passErr) showFieldError(signupPasswordGroup, signupPasswordError, passErr);
        else clearFieldError(signupPasswordGroup, signupPasswordError);

        if (confirmErr) showFieldError(signupConfirmGroup, signupConfirmError, confirmErr);
        else clearFieldError(signupConfirmGroup, signupConfirmError);

        if (emailErr || passErr || confirmErr) {
            setButtonError(signupBtn);
            return;
        }

        // Firebase create user
        setButtonLoading(signupBtn, true);

        try {
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            setButtonSuccess(signupBtn);
            createParticleBurst();
            showToast('welcome to the squad! 🎉✨', 'success');
            console.log('✅ Account created:', userCredential.user.email);
        } catch (error) {
            console.error('❌ Signup error:', error.code, error.message);
            setButtonError(signupBtn);
            const errMsg = getFirebaseErrorMessage(error.code);
            showToast(errMsg, 'error');

            if (error.code === 'auth/email-already-in-use' || error.code === 'auth/invalid-email') {
                showFieldError(signupEmailGroup, signupEmailError, errMsg);
            } else if (error.code === 'auth/weak-password') {
                showFieldError(signupPasswordGroup, signupPasswordError, errMsg);
            }
        }
    });

    // =============================================
    //  FORGOT PASSWORD
    // =============================================
    forgotForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = forgotEmailInput.value.trim();
        const emailErr = validateEmail(email);

        if (emailErr) {
            showFieldError(forgotEmailGroup, forgotEmailError, emailErr);
            setButtonError(forgotBtn);
            return;
        }
        clearFieldError(forgotEmailGroup, forgotEmailError);

        setButtonLoading(forgotBtn, true);

        try {
            await auth.sendPasswordResetEmail(email);
            setButtonSuccess(forgotBtn);
            showToast('reset link sent! check your inbox 📬', 'success');
            console.log('✅ Password reset email sent to:', email);

            // Switch back to login after delay
            setTimeout(() => switchView(loginView), 2500);
        } catch (error) {
            console.error('❌ Reset error:', error.code, error.message);
            setButtonError(forgotBtn);
            const errMsg = getFirebaseErrorMessage(error.code);
            showToast(errMsg, 'error');
            showFieldError(forgotEmailGroup, forgotEmailError, errMsg);
        }
    });

    // =============================================
    //  GOOGLE SIGN IN
    // =============================================
    const googleBtn = document.getElementById('googleBtn');
    googleBtn.addEventListener('click', async () => {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.addScope('email');
        provider.addScope('profile');

        try {
            const result = await auth.signInWithPopup(provider);
            createParticleBurst();
            showToast(`hey ${result.user.displayName || 'bestie'}! 🎉`, 'success');
            console.log('✅ Google sign in:', result.user.email);
        } catch (error) {
            console.error('❌ Google error:', error.code, error.message);
            const errMsg = getFirebaseErrorMessage(error.code);
            showToast(errMsg, 'error');
        }
    });

    // =============================================
    //  LOGOUT
    // =============================================
    logoutBtn.addEventListener('click', async () => {
        try {
            await auth.signOut();
            showToast('logged out, see ya! 👋', 'success');
            console.log('✅ Signed out');
        } catch (error) {
            console.error('❌ Logout error:', error);
            showToast('couldn\'t log out, weird 🤔', 'error');
        }
    });

    // =============================================
    //  UI INTERACTIONS (kept from original)
    // =============================================

    // --- Floating Emojis ---
    const emojis = ['✨', '🔥', '💜', '🦋', '⚡', '🌈', '💫', '🎧', '🫧', '💅', '🪐', '🌙', '🍄', '🎨'];
    const emojiContainer = document.getElementById('floatingEmojis');

    function spawnEmojis() {
        emojis.forEach((emoji) => {
            const el = document.createElement('span');
            el.className = 'floating-emoji';
            el.textContent = emoji;
            el.style.setProperty('--x', `${Math.random() * 100}%`);
            el.style.setProperty('--duration', `${12 + Math.random() * 14}s`);
            el.style.setProperty('--delay', `${Math.random() * 12}s`);
            el.style.fontSize = `${0.9 + Math.random() * 0.8}rem`;
            emojiContainer.appendChild(el);
        });
    }
    spawnEmojis();

    // --- Glow Ring (follows cursor on card) ---
    loginCard.addEventListener('mousemove', (e) => {
        const rect = loginCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glowRing.style.left = `${x}px`;
        glowRing.style.top = `${y}px`;
    });

    // --- Subtle 3D tilt on card ---
    loginCard.addEventListener('mousemove', (e) => {
        const rect = loginCard.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = ((e.clientY - centerY) / rect.height) * -4;
        const rotateY = ((e.clientX - centerX) / rect.width) * 4;
        loginCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    loginCard.addEventListener('mouseleave', () => {
        loginCard.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    });

    // --- Logo click easter egg ---
    let logoClickCount = 0;
    const logoEmojis = ['✦', '✶', '✸', '✹', '❋', '✿', '❀', '✻'];
    logo.addEventListener('click', () => {
        logoClickCount++;
        logo.textContent = logoEmojis[logoClickCount % logoEmojis.length];
        logo.style.animation = 'none';
        logo.offsetHeight;
        logo.style.animation = 'logoPulse 3s ease-in-out infinite, logoSpin 8s linear infinite';
        if (logoClickCount === 7) {
            showToast('you found the easter egg! 🥚✨', 'special');
            logoClickCount = 0;
        }
    });

    // --- Toggle Password Visibility ---
    let passwordVisible = false;
    togglePassword.addEventListener('click', () => {
        passwordVisible = !passwordVisible;
        passwordInput.type = passwordVisible ? 'text' : 'password';
        togglePassword.textContent = passwordVisible ? '🙈' : '👁️';
        togglePassword.style.transform = 'scale(1.3)';
        setTimeout(() => togglePassword.style.transform = 'scale(1)', 200);
    });

    let signupPasswordVisible = false;
    toggleSignupPassword.addEventListener('click', () => {
        signupPasswordVisible = !signupPasswordVisible;
        signupPasswordInput.type = signupPasswordVisible ? 'text' : 'password';
        toggleSignupPassword.textContent = signupPasswordVisible ? '🙈' : '👁️';
        toggleSignupPassword.style.transform = 'scale(1.3)';
        setTimeout(() => toggleSignupPassword.style.transform = 'scale(1)', 200);
    });

    // --- Real-time validation on blur (login) ---
    emailInput.addEventListener('blur', () => {
        const error = validateEmail(emailInput.value);
        if (error) showFieldError(emailGroup, emailError, error);
        else clearFieldError(emailGroup, emailError);
    });

    emailInput.addEventListener('input', () => {
        if (emailGroup.classList.contains('error') && !validateEmail(emailInput.value)) {
            clearFieldError(emailGroup, emailError);
        }
    });

    passwordInput.addEventListener('blur', () => {
        const error = validatePassword(passwordInput.value);
        if (error) showFieldError(passwordGroup, passwordError, error);
        else clearFieldError(passwordGroup, passwordError);
    });

    passwordInput.addEventListener('input', () => {
        if (passwordGroup.classList.contains('error') && !validatePassword(passwordInput.value)) {
            clearFieldError(passwordGroup, passwordError);
        }
    });

    // --- Real-time validation on blur (signup) ---
    signupEmailInput.addEventListener('blur', () => {
        const error = validateEmail(signupEmailInput.value);
        if (error) showFieldError(signupEmailGroup, signupEmailError, error);
        else clearFieldError(signupEmailGroup, signupEmailError);
    });

    signupPasswordInput.addEventListener('blur', () => {
        const error = validatePassword(signupPasswordInput.value);
        if (error) showFieldError(signupPasswordGroup, signupPasswordError, error);
        else clearFieldError(signupPasswordGroup, signupPasswordError);
    });

    signupConfirmInput.addEventListener('blur', () => {
        const error = validateConfirmPassword(signupPasswordInput.value, signupConfirmInput.value);
        if (error) showFieldError(signupConfirmGroup, signupConfirmError, error);
        else clearFieldError(signupConfirmGroup, signupConfirmError);
    });

    // =============================================
    //  TOAST SYSTEM
    // =============================================
    function showToast(message, type = 'success') {
        toastText.textContent = message;
        if (type === 'error') {
            toast.style.background = 'rgba(244, 63, 94, 0.15)';
            toast.style.borderColor = 'rgba(244, 63, 94, 0.3)';
            toast.style.color = '#f43f5e';
        } else if (type === 'special') {
            toast.style.background = 'rgba(168, 85, 247, 0.15)';
            toast.style.borderColor = 'rgba(168, 85, 247, 0.3)';
            toast.style.color = '#a855f7';
        } else {
            toast.style.background = 'rgba(16, 185, 129, 0.15)';
            toast.style.borderColor = 'rgba(16, 185, 129, 0.3)';
            toast.style.color = '#10b981';
        }
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // =============================================
    //  SOCIAL BUTTON EFFECTS (Apple & Discord placeholder)
    // =============================================
    const appleBtn = document.getElementById('appleBtn');
    const discordBtn = document.getElementById('discordBtn');

    [appleBtn, discordBtn].forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute; width: 6px; height: 6px;
                background: rgba(255,255,255,0.3); border-radius: 50%;
                transform: scale(0); animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            const rect = this.getBoundingClientRect();
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
            showToast(`${this.querySelector('span').textContent} login coming soon 👀`, 'success');
        });
    });

    // Add ripple keyframe
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to { transform: scale(40); opacity: 0; }
        }
        @keyframes fadeSlideIn {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // =============================================
    //  PARTICLE BURST
    // =============================================
    function createParticleBurst() {
        const colors = ['#a855f7', '#ec4899', '#3b82f6', '#06b6d4', '#f97316', '#10b981'];
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            const angle = (Math.PI * 2 * i) / 30;
            const velocity = 80 + Math.random() * 120;
            const size = 4 + Math.random() * 6;
            particle.style.cssText = `
                position: fixed; width: ${size}px; height: ${size}px;
                background: ${colors[i % colors.length]}; border-radius: 50%;
                left: 50%; top: 50%; pointer-events: none; z-index: 1000;
                animation: particleBurst 0.8s cubic-bezier(0.25, 0, 0.5, 1) forwards;
                --tx: ${Math.cos(angle) * velocity}px; --ty: ${Math.sin(angle) * velocity}px;
            `;
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 800);
        }
        if (!document.getElementById('particleStyle')) {
            const ps = document.createElement('style');
            ps.id = 'particleStyle';
            ps.textContent = `
                @keyframes particleBurst {
                    0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                    100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0); opacity: 0; }
                }
            `;
            document.head.appendChild(ps);
        }
    }
});
