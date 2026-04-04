/* ========================================
   GEN Z LOGIN PAGE — v2 MEGA SCRIPT
   Firebase Auth + Theme + Sparkles + Sound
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

const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const analytics = firebase.analytics();
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

document.addEventListener('DOMContentLoaded', () => {
    // =============================================
    //  DOM ELEMENTS
    // =============================================
    const html = document.documentElement;
    const loginCard = document.getElementById('loginCard');
    const glowRing = document.getElementById('glowRing');
    const logo = document.getElementById('logo');

    // Views
    const loginView = document.getElementById('loginView');
    const signupView = document.getElementById('signupView');
    const forgotView = document.getElementById('forgotView');
    const loggedInView = document.getElementById('loggedInView');

    // Login form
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

    // Password strength
    const strengthMeter = document.getElementById('strengthMeter');
    const strengthFill = document.getElementById('strengthFill');
    const strengthLabel = document.getElementById('strengthLabel');

    // Forgot form
    const forgotForm = document.getElementById('forgotForm');
    const forgotEmailInput = document.getElementById('forgotEmail');
    const forgotEmailGroup = document.getElementById('forgotEmailGroup');
    const forgotEmailError = document.getElementById('forgotEmailError');
    const forgotBtn = document.getElementById('forgotBtn');

    // Logged in
    const userEmailDisplay = document.getElementById('userEmail');
    const userUidDisplay = document.getElementById('userUid');
    const userAvatar = document.getElementById('userAvatar');
    const logoutBtn = document.getElementById('logoutBtn');

    // Nav links
    const signupLink = document.getElementById('signupLink');
    const backToLogin = document.getElementById('backToLogin');
    const forgotLink = document.getElementById('forgotLink');
    const backToLoginFromForgot = document.getElementById('backToLoginFromForgot');

    // Toast
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');

    // Toolbar
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themePickerToggle = document.getElementById('themePickerToggle');
    const themePicker = document.getElementById('themePicker');
    const soundToggle = document.getElementById('soundToggle');
    const soundIcon = document.getElementById('soundIcon');
    const sparkleToggle = document.getElementById('sparkleToggle');
    const sparkleIcon = document.getElementById('sparkleIcon');

    // =============================================
    //  STATE
    // =============================================
    let currentTheme = localStorage.getItem('genz-theme') || 'dark';
    let currentAccent = localStorage.getItem('genz-accent') || 'purple';
    let soundEnabled = localStorage.getItem('genz-sound') !== 'false';
    let sparkleEnabled = localStorage.getItem('genz-sparkle') !== 'false';

    // =============================================
    //  1. DARK / LIGHT MODE TOGGLE
    // =============================================
    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
        localStorage.setItem('genz-theme', theme);
        currentTheme = theme;
    }

    applyTheme(currentTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        playSound('click');

        // Animate icon
        themeIcon.style.transform = 'rotate(360deg) scale(1.3)';
        setTimeout(() => themeIcon.style.transform = '', 400);

        showToast(newTheme === 'dark' ? 'dark mode activated 🌙' : 'light mode vibes ☀️', 'special');
    });

    // =============================================
    //  2. THEME COLOR PICKER
    // =============================================
    function applyAccent(color) {
        html.setAttribute('data-accent', color);
        localStorage.setItem('genz-accent', color);
        currentAccent = color;

        // Update active dot
        document.querySelectorAll('.color-dot').forEach(dot => {
            dot.classList.toggle('active', dot.dataset.color === color);
        });
    }

    applyAccent(currentAccent);

    themePickerToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        themePickerToggle.classList.toggle('open');
        playSound('click');
    });

    document.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            applyAccent(dot.dataset.color);
            playSound('click');

            // Burst animation on selected dot
            dot.style.transform = 'scale(1.4)';
            setTimeout(() => dot.style.transform = '', 300);

            showToast(`${dot.dataset.color} vibes activated 🎨`, 'special');
        });
    });

    // Close picker when clicking outside
    document.addEventListener('click', () => {
        themePickerToggle.classList.remove('open');
    });

    // =============================================
    //  3. SOUND EFFECTS
    // =============================================
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playSound(type) {
        if (!soundEnabled) return;
        try {
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);

            switch (type) {
                case 'click':
                    oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.08);
                    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.1);
                    break;
                case 'success':
                    oscillator.frequency.setValueAtTime(523, audioCtx.currentTime);
                    oscillator.frequency.setValueAtTime(659, audioCtx.currentTime + 0.1);
                    oscillator.frequency.setValueAtTime(784, audioCtx.currentTime + 0.2);
                    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.4);
                    break;
                case 'error':
                    oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.15);
                    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.2);
                    break;
                case 'type':
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(1200 + Math.random() * 400, audioCtx.currentTime);
                    gainNode.gain.setValueAtTime(0.03, audioCtx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
                    oscillator.start(audioCtx.currentTime);
                    oscillator.stop(audioCtx.currentTime + 0.05);
                    break;
            }
        } catch (e) { /* Silently fail */ }
    }

    function updateSoundState() {
        soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
        soundToggle.classList.toggle('active', soundEnabled);
        localStorage.setItem('genz-sound', soundEnabled);
    }

    updateSoundState();

    soundToggle.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        updateSoundState();
        if (soundEnabled) {
            audioCtx.resume();
            playSound('click');
        }
        showToast(soundEnabled ? 'sound on 🔊' : 'sound off 🔇', 'special');
    });

    // Type sound on all inputs
    document.querySelectorAll('.input-field').forEach(input => {
        input.addEventListener('input', () => playSound('type'));
    });

    // =============================================
    //  4. SPARKLE CURSOR TRAIL
    // =============================================
    const canvas = document.getElementById('sparkleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0, mouseY = 0;
    let animationId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function updateSparkleState() {
        sparkleIcon.textContent = sparkleEnabled ? '✨' : '💫';
        sparkleToggle.classList.toggle('active', sparkleEnabled);
        localStorage.setItem('genz-sparkle', sparkleEnabled);
        if (sparkleEnabled) {
            startSparkleLoop();
        }
    }

    updateSparkleState();

    sparkleToggle.addEventListener('click', () => {
        sparkleEnabled = !sparkleEnabled;
        updateSparkleState();
        playSound('click');
        showToast(sparkleEnabled ? 'sparkle mode ✨' : 'sparkles off 💫', 'special');
    });

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (sparkleEnabled && Math.random() > 0.5) {
            spawnSparkle(mouseX, mouseY);
        }
    });

    function spawnSparkle(x, y) {
        const accentColors = {
            purple: ['#a855f7', '#d946ef', '#8b5cf6'],
            blue: ['#3b82f6', '#06b6d4', '#60a5fa'],
            pink: ['#ec4899', '#f43f5e', '#fb7185'],
            green: ['#10b981', '#06b6d4', '#34d399'],
            orange: ['#f97316', '#ef4444', '#fb923c'],
            cyan: ['#06b6d4', '#3b82f6', '#22d3ee']
        };
        const colors = accentColors[currentAccent] || accentColors.purple;
        const color = colors[Math.floor(Math.random() * colors.length)];

        particles.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            size: Math.random() * 4 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2 - 1,
            life: 1,
            decay: 0.015 + Math.random() * 0.02,
            color,
            rotation: Math.random() * Math.PI * 2,
            type: Math.random() > 0.7 ? 'star' : 'circle'
        });
    }

    function drawStar(x, y, size, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
            const method = i === 0 ? 'moveTo' : 'lineTo';
            ctx[method](Math.cos(angle) * size, Math.sin(angle) * size);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function sparkleLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles = particles.filter(p => p.life > 0);
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.life -= p.decay;
            p.rotation += 0.05;

            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;

            if (p.type === 'star') {
                drawStar(p.x, p.y, p.size, p.rotation);
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(sparkleLoop);
    }

    function startSparkleLoop() {
        if (!animationId) sparkleLoop();
    }

    startSparkleLoop();

    // =============================================
    //  5. TYPEWRITER EFFECT
    // =============================================
    const loginTitle = document.getElementById('loginTitle');
    const originalText = 'welcome back ';

    function typewriterEffect() {
        const waveSpan = loginTitle.querySelector('.wave-emoji');
        loginTitle.textContent = '';
        
        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        loginTitle.appendChild(cursor);

        let i = 0;
        function typeChar() {
            if (i < originalText.length) {
                cursor.before(originalText[i]);
                i++;
                playSound('type');
                setTimeout(typeChar, 60 + Math.random() * 40);
            } else {
                cursor.before(document.createTextNode(' '));
                if (waveSpan) loginTitle.appendChild(waveSpan.cloneNode(true));
                setTimeout(() => cursor.remove(), 1500);
            }
        }
        setTimeout(typeChar, 800);
    }

    typewriterEffect();

    // =============================================
    //  6. PASSWORD STRENGTH METER
    // =============================================
    const strengthMessages = {
        0: '',
        1: 'weak af 😬',
        2: 'getting there 🤔',
        3: 'pretty solid 💪',
        4: 'unbreakable 🔥'
    };

    const strengthColors = {
        0: 'var(--text-muted)',
        1: '#ef4444',
        2: '#f97316',
        3: '#eab308',
        4: '#10b981'
    };

    function calculateStrength(password) {
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        return Math.min(score, 4);
    }

    signupPasswordInput.addEventListener('input', () => {
        const val = signupPasswordInput.value;
        if (val.length > 0) {
            strengthMeter.classList.add('visible');
            const level = calculateStrength(val);
            strengthFill.setAttribute('data-level', level);
            strengthLabel.textContent = strengthMessages[level];
            strengthLabel.style.color = strengthColors[level];
        } else {
            strengthMeter.classList.remove('visible');
        }
    });

    // =============================================
    //  VIEW SWITCHING
    // =============================================
    function switchView(showView) {
        [loginView, signupView, forgotView, loggedInView].forEach(view => {
            if (view === showView) {
                view.classList.remove('hidden');
                view.style.animation = 'fadeSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards';
            } else {
                view.classList.add('hidden');
                view.style.animation = '';
            }
        });
        playSound('click');
    }

    signupLink.addEventListener('click', (e) => { e.preventDefault(); switchView(signupView); });
    backToLogin.addEventListener('click', (e) => { e.preventDefault(); switchView(loginView); });
    forgotLink.addEventListener('click', (e) => { e.preventDefault(); switchView(forgotView); });
    backToLoginFromForgot.addEventListener('click', (e) => { e.preventDefault(); switchView(loginView); });

    // =============================================
    //  FIREBASE AUTH STATE OBSERVER
    // =============================================
    auth.onAuthStateChanged((user) => {
        if (user) {
            userEmailDisplay.textContent = `logged in as ${user.email}`;
            userUidDisplay.textContent = `UID: ${user.uid.slice(0, 16)}...`;
            if (user.photoURL) {
                userAvatar.innerHTML = `<img src="${user.photoURL}" alt="avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
            } else {
                userAvatar.textContent = '🧑‍💻';
            }
            switchView(loggedInView);
        } else {
            switchView(loginView);
        }
    });

    // =============================================
    //  VALIDATION HELPERS
    // =============================================
    function validateEmail(email) {
        if (!email.trim()) return 'yo, we need your email 😤';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'that doesn\'t look right bestie 🤔';
        return '';
    }

    function validatePassword(password) {
        if (!password) return 'password can\'t be empty fam 😅';
        if (password.length < 6) return 'need at least 6 chars, no cap 📏';
        return '';
    }

    function validateConfirmPassword(pwd, confirm) {
        if (!confirm) return 'confirm your password bestie 🙏';
        if (pwd !== confirm) return 'passwords don\'t match fam 😬';
        return '';
    }

    function showFieldError(group, errEl, msg) {
        group.classList.add('error');
        errEl.textContent = msg;
    }

    function clearFieldError(group, errEl) {
        group.classList.remove('error');
        errEl.textContent = '';
    }

    function getFirebaseErrorMessage(code) {
        const m = {
            'auth/user-not-found': 'no account with that email bestie 😅',
            'auth/wrong-password': 'wrong password, try again 🔑',
            'auth/invalid-credential': 'wrong email or password bestie 🤔',
            'auth/email-already-in-use': 'that email\'s taken, be unique 💅',
            'auth/weak-password': 'password too weak, level up 💪',
            'auth/invalid-email': 'that email ain\'t valid 📧',
            'auth/too-many-requests': 'too many tries, chill for a sec ⏳',
            'auth/network-request-failed': 'no internet vibes rn 📶',
            'auth/popup-closed-by-user': 'you closed the popup bestie 😅',
            'auth/popup-blocked': 'your browser blocked the popup 🚫',
        };
        return m[code] || `something went wrong: ${code} 💀`;
    }

    // =============================================
    //  BUTTON HELPERS
    // =============================================
    function setButtonLoading(btn, loading) {
        btn.classList.toggle('loading', loading);
        btn.disabled = loading;
    }

    function setButtonSuccess(btn) {
        btn.classList.remove('loading');
        btn.classList.add('success');
        playSound('success');
        setTimeout(() => { btn.classList.remove('success'); btn.disabled = false; }, 2500);
    }

    function setButtonError(btn) {
        btn.classList.remove('loading');
        btn.disabled = false;
        btn.style.animation = 'shake 0.5s ease-in-out';
        playSound('error');
        setTimeout(() => btn.style.animation = '', 500);
    }

    // =============================================
    //  LOGIN
    // =============================================
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        const emailErr = validateEmail(email);
        const passErr = validatePassword(password);

        if (emailErr) showFieldError(emailGroup, emailError, emailErr);
        else clearFieldError(emailGroup, emailError);
        if (passErr) showFieldError(passwordGroup, passwordError, passErr);
        else clearFieldError(passwordGroup, passwordError);

        if (emailErr || passErr) { setButtonError(loginBtn); return; }

        setButtonLoading(loginBtn, true);
        try {
            await auth.signInWithEmailAndPassword(email, password);
            setButtonSuccess(loginBtn);
            createParticleBurst();
            showToast('you\'re in! slay 💅', 'success');
        } catch (error) {
            setButtonError(loginBtn);
            const msg = getFirebaseErrorMessage(error.code);
            showToast(msg, 'error');
            if (['auth/user-not-found', 'auth/invalid-email'].includes(error.code))
                showFieldError(emailGroup, emailError, msg);
            else
                showFieldError(passwordGroup, passwordError, msg);
        }
    });

    // =============================================
    //  SIGNUP
    // =============================================
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = signupEmailInput.value.trim();
        const password = signupPasswordInput.value;
        const confirm = signupConfirmInput.value;

        const emailErr = validateEmail(email);
        const passErr = validatePassword(password);
        const confirmErr = validateConfirmPassword(password, confirm);

        if (emailErr) showFieldError(signupEmailGroup, signupEmailError, emailErr);
        else clearFieldError(signupEmailGroup, signupEmailError);
        if (passErr) showFieldError(signupPasswordGroup, signupPasswordError, passErr);
        else clearFieldError(signupPasswordGroup, signupPasswordError);
        if (confirmErr) showFieldError(signupConfirmGroup, signupConfirmError, confirmErr);
        else clearFieldError(signupConfirmGroup, signupConfirmError);

        if (emailErr || passErr || confirmErr) { setButtonError(signupBtn); return; }

        setButtonLoading(signupBtn, true);
        try {
            await auth.createUserWithEmailAndPassword(email, password);
            setButtonSuccess(signupBtn);
            createParticleBurst();
            showToast('welcome to the squad! 🎉✨', 'success');
        } catch (error) {
            setButtonError(signupBtn);
            const msg = getFirebaseErrorMessage(error.code);
            showToast(msg, 'error');
            if (['auth/email-already-in-use', 'auth/invalid-email'].includes(error.code))
                showFieldError(signupEmailGroup, signupEmailError, msg);
            else if (error.code === 'auth/weak-password')
                showFieldError(signupPasswordGroup, signupPasswordError, msg);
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
            setTimeout(() => switchView(loginView), 2500);
        } catch (error) {
            setButtonError(forgotBtn);
            const msg = getFirebaseErrorMessage(error.code);
            showToast(msg, 'error');
            showFieldError(forgotEmailGroup, forgotEmailError, msg);
        }
    });

    // =============================================
    //  GOOGLE SIGN IN
    // =============================================
    document.getElementById('googleBtn').addEventListener('click', async () => {
        const provider = new firebase.auth.GoogleAuthProvider();
        try {
            const result = await auth.signInWithPopup(provider);
            createParticleBurst();
            playSound('success');
            showToast(`hey ${result.user.displayName || 'bestie'}! 🎉`, 'success');
        } catch (error) {
            showToast(getFirebaseErrorMessage(error.code), 'error');
        }
    });

    // =============================================
    //  LOGOUT
    // =============================================
    logoutBtn.addEventListener('click', async () => {
        try {
            await auth.signOut();
            showToast('logged out, see ya! 👋', 'success');
        } catch (error) {
            showToast('couldn\'t log out, weird 🤔', 'error');
        }
    });

    // =============================================
    //  UI INTERACTIONS
    // =============================================

    // Floating emojis
    const emojis = ['✨', '🔥', '💜', '🦋', '⚡', '🌈', '💫', '🎧', '🫧', '💅', '🪐', '🌙', '🍄', '🎨'];
    const emojiContainer = document.getElementById('floatingEmojis');
    emojis.forEach(emoji => {
        const el = document.createElement('span');
        el.className = 'floating-emoji';
        el.textContent = emoji;
        el.style.setProperty('--x', `${Math.random() * 100}%`);
        el.style.setProperty('--duration', `${12 + Math.random() * 14}s`);
        el.style.setProperty('--delay', `${Math.random() * 12}s`);
        el.style.fontSize = `${0.9 + Math.random() * 0.8}rem`;
        emojiContainer.appendChild(el);
    });

    // Glow ring + 3D tilt
    loginCard.addEventListener('mousemove', (e) => {
        const rect = loginCard.getBoundingClientRect();
        glowRing.style.left = `${e.clientX - rect.left}px`;
        glowRing.style.top = `${e.clientY - rect.top}px`;

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = ((e.clientY - centerY) / rect.height) * -4;
        const rotateY = ((e.clientX - centerX) / rect.width) * 4;
        loginCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    loginCard.addEventListener('mouseleave', () => {
        loginCard.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
    });

    // Logo easter egg
    let logoClickCount = 0;
    const logoEmojis = ['✦', '✶', '✸', '✹', '❋', '✿', '❀', '✻'];
    logo.addEventListener('click', () => {
        logoClickCount++;
        logo.textContent = logoEmojis[logoClickCount % logoEmojis.length];
        logo.style.animation = 'none';
        logo.offsetHeight;
        logo.style.animation = 'logoPulse 3s ease-in-out infinite, logoSpin 8s linear infinite';
        playSound('click');
        if (logoClickCount === 7) {
            showToast('you found the easter egg! 🥚✨', 'special');
            logoClickCount = 0;
        }
    });

    // Toggle password visibility
    let pwdVis = false;
    togglePassword.addEventListener('click', () => {
        pwdVis = !pwdVis;
        passwordInput.type = pwdVis ? 'text' : 'password';
        togglePassword.textContent = pwdVis ? '🙈' : '👁️';
        playSound('click');
    });

    let signupPwdVis = false;
    toggleSignupPassword.addEventListener('click', () => {
        signupPwdVis = !signupPwdVis;
        signupPasswordInput.type = signupPwdVis ? 'text' : 'password';
        toggleSignupPassword.textContent = signupPwdVis ? '🙈' : '👁️';
        playSound('click');
    });

    // Real-time validation
    emailInput.addEventListener('blur', () => {
        const err = validateEmail(emailInput.value);
        if (err) showFieldError(emailGroup, emailError, err);
        else clearFieldError(emailGroup, emailError);
    });
    emailInput.addEventListener('input', () => {
        if (emailGroup.classList.contains('error') && !validateEmail(emailInput.value))
            clearFieldError(emailGroup, emailError);
    });
    passwordInput.addEventListener('blur', () => {
        const err = validatePassword(passwordInput.value);
        if (err) showFieldError(passwordGroup, passwordError, err);
        else clearFieldError(passwordGroup, passwordError);
    });
    passwordInput.addEventListener('input', () => {
        if (passwordGroup.classList.contains('error') && !validatePassword(passwordInput.value))
            clearFieldError(passwordGroup, passwordError);
    });
    signupEmailInput.addEventListener('blur', () => {
        const err = validateEmail(signupEmailInput.value);
        if (err) showFieldError(signupEmailGroup, signupEmailError, err);
        else clearFieldError(signupEmailGroup, signupEmailError);
    });
    signupPasswordInput.addEventListener('blur', () => {
        const err = validatePassword(signupPasswordInput.value);
        if (err) showFieldError(signupPasswordGroup, signupPasswordError, err);
        else clearFieldError(signupPasswordGroup, signupPasswordError);
    });
    signupConfirmInput.addEventListener('blur', () => {
        const err = validateConfirmPassword(signupPasswordInput.value, signupConfirmInput.value);
        if (err) showFieldError(signupConfirmGroup, signupConfirmError, err);
        else clearFieldError(signupConfirmGroup, signupConfirmError);
    });

    // =============================================
    //  TOAST SYSTEM
    // =============================================
    function showToast(message, type = 'success') {
        toastText.textContent = message;
        const styles = {
            error: { bg: 'rgba(244, 63, 94, 0.15)', border: 'rgba(244, 63, 94, 0.3)', color: '#f43f5e' },
            special: { bg: 'var(--accent-subtle)', border: 'var(--accent-glow)', color: 'var(--accent)' },
            success: { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.3)', color: '#10b981' },
        };
        const s = styles[type] || styles.success;
        toast.style.background = s.bg;
        toast.style.borderColor = s.border;
        toast.style.color = s.color;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // =============================================
    //  SOCIAL BUTTON EFFECTS
    // =============================================
    [document.getElementById('appleBtn'), document.getElementById('discordBtn')].forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position:absolute;width:6px;height:6px;background:rgba(255,255,255,0.3);
                border-radius:50%;transform:scale(0);animation:ripple 0.6s ease-out;pointer-events:none;
            `;
            const rect = this.getBoundingClientRect();
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
            playSound('click');
            showToast(`${this.querySelector('span').textContent} login coming soon 👀`, 'success');
        });
    });

    // Dynamic keyframe injection
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple { to { transform: scale(40); opacity: 0; } }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    `;
    document.head.appendChild(style);

    // =============================================
    //  KEYBOARD SHORTCUTS
    // =============================================
    document.addEventListener('keydown', (e) => {
        // Only if not focused on an input
        if (document.activeElement.tagName === 'INPUT') return;

        switch (e.key.toLowerCase()) {
            case 'd':
                themeToggle.click();
                break;
            case 's':
                soundToggle.click();
                break;
            case 't':
                sparkleToggle.click();
                break;
        }
    });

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
                position:fixed;width:${size}px;height:${size}px;background:${colors[i % colors.length]};
                border-radius:50%;left:50%;top:50%;pointer-events:none;z-index:1000;
                animation:particleBurst 0.8s cubic-bezier(0.25,0,0.5,1) forwards;
                --tx:${Math.cos(angle) * velocity}px;--ty:${Math.sin(angle) * velocity}px;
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
