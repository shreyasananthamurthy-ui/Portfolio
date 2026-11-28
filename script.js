/**
 * Portfolio Interactive Scripts
 * Features:
 * 1. Vertical left navigation sidebar & mobile drawer controller
 * 2. Active section tracking with IntersectionObserver & aria-current
 * 3. Pixel art Day/Night mode toggle with system media query detection & multi-button sync
 * 4. Interactive NPC Terminal dialogue engine & preset prompt branches
 * 5. Web Audio API synthesized 8-bit retro sound effects (toggleable)
 * 6. Contact form validation and feedback
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Dynamic Year in Footer
    // -------------------------------------------------------------------------
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // -------------------------------------------------------------------------
    // 2. Retro 8-Bit Web Audio API Sound Synthesizer (Optional & Toggleable)
    // -------------------------------------------------------------------------
    let sfxEnabled = localStorage.getItem('shreyas-sfx-enabled') !== 'false';
    const sfxToggleBtn = document.getElementById('sfx-toggle');
    const sfxIcon = document.getElementById('sfx-icon');
    const sfxText = document.getElementById('sfx-text');

    function updateSfxUi() {
        if (sfxIcon) sfxIcon.textContent = sfxEnabled ? '🔊' : '🔇';
        if (sfxText) sfxText.textContent = sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
        if (sfxToggleBtn) {
            sfxToggleBtn.setAttribute('aria-label', `Turn 8-bit sound effects ${sfxEnabled ? 'off' : 'on'}`);
        }
    }
    updateSfxUi();

    if (sfxToggleBtn) {
        sfxToggleBtn.addEventListener('click', () => {
            sfxEnabled = !sfxEnabled;
            localStorage.setItem('shreyas-sfx-enabled', sfxEnabled ? 'true' : 'false');
            updateSfxUi();
            if (sfxEnabled) playRetroBlip(520, 'triangle', 0.04);
        });
    }

    let audioCtx = null;
    function playRetroBlip(freq = 440, type = 'square', duration = 0.035, gainVal = 0.04) {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.3, audioCtx.currentTime + duration);

            gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch {
            // Audio context not allowed or unsupported; fail silently
        }
    }

    // Minecraft Stone/Wood Button Click Sound
    function playMinecraftClick() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const t = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(320, t);
            osc.frequency.exponentialRampToValueAtTime(140, t + 0.035);

            gain.gain.setValueAtTime(0.14, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(t);
            osc.stop(t + 0.035);
        } catch {
            // fail silently
        }
    }

    // Minecraft XP Orb Pickup Chime (Ascending Pentatonic)
    function playMinecraftOrb() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const pitches = [587.33, 739.99, 880.00]; // D5, F#5, A5 chime
            pitches.forEach((freq, idx) => {
                const t = audioCtx.currentTime + idx * 0.055;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, t);

                gain.gain.setValueAtTime(0.09, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start(t);
                osc.stop(t + 0.12);
            });
        } catch {
            // fail silently
        }
    }

    // Minecraft Level-Up Fanfare Sound
    function playMinecraftLevelUp() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const chord = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 triumphant chord
            chord.forEach((freq, idx) => {
                const t = audioCtx.currentTime + idx * 0.04;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();

                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, t);

                gain.gain.setValueAtTime(0.12, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start(t);
                osc.stop(t + 0.35);
            });
        } catch {}
    }

    // Minecraft Heavy Anvil Sound (For Resume Downloads)
    function playMinecraftAnvil() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const t = audioCtx.currentTime;
            // High metallic impact clang
            const osc1 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(840, t);
            osc1.frequency.exponentialRampToValueAtTime(320, t + 0.4);
            gain1.gain.setValueAtTime(0.2, t);
            gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc1.start(t);
            osc1.stop(t + 0.4);

            // Deep iron resonance body
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.type = 'triangle';
            osc2.frequency.setValueAtTime(210, t);
            osc2.frequency.exponentialRampToValueAtTime(90, t + 0.5);
            gain2.gain.setValueAtTime(0.25, t);
            gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);
            osc2.start(t);
            osc2.stop(t + 0.5);
        } catch {}
    }

    // Minecraft Crafting Workbench Pop Sound
    function playMinecraftCraft() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const t = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, t);
            osc.frequency.exponentialRampToValueAtTime(820, t + 0.08);
            gain.gain.setValueAtTime(0.18, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(t);
            osc.stop(t + 0.08);
        } catch {}
    }

    // Minecraft Wooden Chest Opening Creak
    function playMinecraftChest() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const t = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, t);
            osc.frequency.linearRampToValueAtTime(280, t + 0.12);
            gain.gain.setValueAtTime(0.06, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(t);
            osc.stop(t + 0.14);
        } catch {}
    }

    // Minecraft Java Edition Advancement Fanfare
    function playMinecraftToast() {
        if (!sfxEnabled) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const notes = [440.00, 554.37, 659.25, 880.00, 1108.73]; // A4, C#5, E5, A5, C#6
            notes.forEach((freq, idx) => {
                const t = audioCtx.currentTime + idx * 0.065;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, t);
                gain.gain.setValueAtTime(0.1, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(t);
                osc.stop(t + 0.28);
            });
        } catch {}
    }

    // -------------------------------------------------------------------------
    // 3. Vertical Navigation & Mobile Drawer Handling
    // -------------------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebarNav = document.getElementById('sidebar-nav');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
    const allNavLinks = document.querySelectorAll('.sidebar-nav-link, .nav-link');

    function openMobileDrawer() {
        if (!sidebarNav) return;
        sidebarNav.classList.add('open');
        if (sidebarBackdrop) sidebarBackdrop.classList.add('active');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Prevent background scroll on mobile
        playRetroBlip(380, 'square', 0.05);
    }

    function closeMobileDrawer() {
        if (!sidebarNav) return;
        sidebarNav.classList.remove('open');
        if (sidebarBackdrop) sidebarBackdrop.classList.remove('active');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = sidebarNav && sidebarNav.classList.contains('open');
            if (isOpen) {
                closeMobileDrawer();
            } else {
                openMobileDrawer();
            }
        });
    }

    if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener('click', closeMobileDrawer);
    }

    if (sidebarBackdrop) {
        sidebarBackdrop.addEventListener('click', closeMobileDrawer);
    }

    // Close drawer on Escape key for keyboard accessibility
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebarNav && sidebarNav.classList.contains('open')) {
            closeMobileDrawer();
            if (mobileToggle) mobileToggle.focus();
        }
    });

    // Close drawer & trigger Minecraft chunk loading when a nav link is clicked
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            playRetroBlip(620, 'square', 0.04);
            const href = link.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                const targetId = href.substring(1);
                const targetElem = document.getElementById(targetId);
                if (targetElem) {
                    e.preventDefault();
                    if (window.innerWidth <= 1024 && sidebarNav && sidebarNav.classList.contains('open')) {
                        closeMobileDrawer();
                    }
                    playRetroBlip(540, 'triangle', 0.03);
                    targetElem.scrollIntoView({ behavior: 'smooth' });
                }
            } else if (window.innerWidth <= 1024 && sidebarNav && sidebarNav.classList.contains('open')) {
                closeMobileDrawer();
            }
        });

        link.addEventListener('mouseenter', () => {
            playRetroBlip(320, 'triangle', 0.02, 0.015);
        });
    });

    // -------------------------------------------------------------------------
    // 4. Active Nav Link on Scroll (Intersection Observer)
    // -------------------------------------------------------------------------
    const sectionIds = ['hero', 'about', 'skills', 'timeline', 'projects', 'video-highlight', 'testimonials', 'chat', 'contact'];
    const sections = sectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);

    function setActiveLink(sectionId) {
        allNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            } else {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window && sections.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -55% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute('id');
                    setActiveLink(currentId);
                }
            });
        }, observerOptions);

        sections.forEach(sec => observer.observe(sec));
    }

    // -------------------------------------------------------------------------
    // 5. Night Mode / Theme Toggle with Media Query & Dual Button Sync
    // -------------------------------------------------------------------------
    const themeButtons = [
        document.getElementById('theme-toggle'),
        document.getElementById('sidebar-theme-toggle')
    ].filter(Boolean);

    const toggleIcons = [
        document.getElementById('toggle-icon'),
        document.getElementById('sidebar-toggle-icon')
    ].filter(Boolean);

    const toggleTexts = [
        document.getElementById('toggle-text'),
        document.getElementById('sidebar-toggle-text')
    ].filter(Boolean);

    const hudThemeLabel = document.getElementById('hud-theme-label');
    const mediaQueryDark = window.matchMedia('(prefers-color-scheme: dark)');

    function resolveCurrentTheme() {
        const storedTheme = localStorage.getItem('shreyas-portfolio-theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
            return { theme: storedTheme, source: 'manual' };
        }
        return {
            theme: mediaQueryDark.matches ? 'dark' : 'light',
            source: 'system'
        };
    }

    function applyThemeState({ theme, source }) {
        if (source === 'manual') {
            document.documentElement.setAttribute('data-theme', theme);
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        const isDark = theme === 'dark';
        toggleIcons.forEach(icon => {
            icon.textContent = isDark ? '🌙' : '☀️';
        });
        toggleTexts.forEach(txt => {
            txt.textContent = isDark ? 'NIGHT' : 'DAY';
        });

        themeButtons.forEach(btn => {
            btn.setAttribute('title', `Current Theme: ${isDark ? 'Minecraft Night (Deepslate)' : 'Overworld Day (Sun)'}`);
            btn.setAttribute('aria-label', `Switch to ${isDark ? 'Overworld Day' : 'Minecraft Night'} Mode`);
        });

        if (hudThemeLabel) {
            hudThemeLabel.textContent = isDark ? 'MINECRAFT (NIGHT)' : 'OVERWORLD (DAY)';
        }
    }

    // Initialize theme state
    applyThemeState(resolveCurrentTheme());

    // Listen for OS/Browser theme changes
    if (mediaQueryDark && mediaQueryDark.addEventListener) {
        mediaQueryDark.addEventListener('change', (e) => {
            const storedTheme = localStorage.getItem('shreyas-portfolio-theme');
            if (!storedTheme) {
                applyThemeState({
                    theme: e.matches ? 'dark' : 'light',
                    source: 'system'
                });
            }
        });
    }

    // Bind click events on all theme buttons with Minecraft loading transition
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const current = resolveCurrentTheme();
            const nextTheme = current.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('shreyas-portfolio-theme', nextTheme);
            applyThemeState({ theme: nextTheme, source: 'manual' });
            playRetroBlip(nextTheme === 'dark' ? 380 : 580, 'sine', 0.05);
        });
    });

    // -------------------------------------------------------------------------
    // 6. Interactive NPC Dialogue Terminal Chat (Section 08)
    // -------------------------------------------------------------------------
    const chatWindow = document.getElementById('chat-dialogue-window');
    const chatForm = document.getElementById('pixel-chat-form');
    const chatInput = document.getElementById('pixel-chat-input');
    const typingIndicator = document.getElementById('chat-typing-indicator');
    const promptButtons = document.querySelectorAll('.pixel-prompt-btn');

    // Rich knowledge base for AI Shreyas replica
    const npcResponses = {
        projects: "My major engineering projects include: 1) AI Mine Safety Rover (autonomous hazard detection with LoRa & multi-gas sensors), 2) ReGenCity (automated IoT dustbin with ultrasonic telemetry), and 3) LumiSense (automated street lighting with IR sensors & adaptive PWM dimming). Explore Section 05 'Projects' for complete technical blueprints!",
        skills: "Core technical competencies: Programming in Python 3, Java, C/C++, Embedded C, HTML5, CSS3, JavaScript; Embedded IoT with Arduino Uno/Mega & ESP32; AI & Machine Learning with Scikit-learn, Pandas, NumPy; and foundational Data Structures & Algorithms.",
        education: "I am an undergraduate student in Artificial Intelligence and Machine Learning (AIML) at Adichunchanagiri Institute of Technology (VTU). 1st Sem SGPA: 8.45, 2nd Sem SGPA: 7.25. Prior to engineering: 86.0% Distinction in PUC (Science) and 86.4% Distinction in SSLC!",
        hackathon: "I participated in the Smart India Hackathon (SIH) at the internal university selection level, where our team designed, prototyped, and pitched an end-to-end hardware-software IoT solution under rapid hackathon sprint deadlines.",
        stack: "My technical foundation includes Python, Java, C/C++, HTML5/CSS3, JavaScript, Data Structures & Algorithms, AI & Machine Learning fundamentals, and SQL. I love building practical applications and exploring new technologies.",
        availability: "I am actively seeking technical internships, hackathon teams, and hands-on project collaborations! You can download my complete resume or transmit a message in Section 09 below.",
        philosophy: "I focus on strong fundamentals—writing clean, maintainable code, deeply understanding core data structures and algorithms, and learning rapidly through practical project experimentation.",
        contact: "You can reach out through the Contact form in Section 09, email me directly at shreyasananthamurthy@gmail.com, or connect via LinkedIn and GitHub. I respond promptly!",
        resume: "You can download my full resume in PDF format using the 'Download CV' buttons on the left sidebar or in the contact section!"
    };

    function showChatTyping() {
        if (typingIndicator) {
            typingIndicator.classList.remove('hidden');
            if (chatWindow) chatWindow.scrollTop = chatWindow.scrollHeight;
        }
    }

    function hideChatTyping() {
        if (typingIndicator) {
            typingIndicator.classList.add('hidden');
        }
    }

    function appendMessage(sender, text, isNpc = true) {
        if (!chatWindow) return;
        const row = document.createElement('div');
        row.className = `chat-message-row ${isNpc ? 'npc-row' : 'user-row'}`;

        const avatar = document.createElement('div');
        avatar.className = 'msg-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.textContent = isNpc ? '👾' : '🧑‍💻';

        const bubble = document.createElement('div');
        bubble.className = `msg-bubble pixel-bubble ${isNpc ? 'npc-bubble' : 'user-bubble'}`;

        const senderEl = document.createElement('div');
        senderEl.className = 'msg-sender';
        senderEl.textContent = sender;

        const textEl = document.createElement('p');
        textEl.className = 'msg-text';
        textEl.textContent = `${isNpc ? '> ' : ''}${text}`;

        const time = document.createElement('span');
        time.className = 'msg-timestamp';
        const now = new Date();
        time.textContent = `REC ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

        bubble.appendChild(senderEl);
        bubble.appendChild(textEl);
        bubble.appendChild(time);

        row.appendChild(avatar);
        row.appendChild(bubble);

        chatWindow.appendChild(row);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    // =========================================================================
    // [CODE COMMENT: REAL-TIME AI API INTEGRATION HOOK (e.g. OpenAI or Gemini)]
    // =========================================================================
    // To connect this chat interface to an external LLM provider such as OpenAI
    // (GPT-4o / GPT-4o-mini) or Google Gemini API, uncomment and configure:
    //
    // async function fetchLiveAiReply(userPrompt) {
    //     // Example using OpenAI Chat Completions API:
    //     // const response = await fetch('https://api.openai.com/v1/chat/completions', {
    //     //     method: 'POST',
    //     //     headers: {
    //     //         'Content-Type': 'application/json',
    //     //         'Authorization': `Bearer ${YOUR_OPENAI_API_KEY}`
    //     //     },
    //     //     body: JSON.stringify({
    //     //         model: 'gpt-4o-mini',
    //     //         messages: [
    //     //             { role: 'system', content: 'You are AI Shreyas, a friendly software engineer representing Shreyas A.' },
    //     //             { role: 'user', content: userPrompt }
    //     //         ]
    //     //     })
    //     // });
    //     // const data = await response.json();
    //     // return data.choices[0].message.content;
    // }
    // =========================================================================

    // Quick Inquiry Preset Chips
    promptButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            const buttonText = btn.querySelector('span:last-child')?.textContent || query;
            playRetroBlip(550, 'square', 0.04);

            appendMessage('You', buttonText, false);
            showChatTyping();

            setTimeout(() => {
                hideChatTyping();
                const reply = npcResponses[query] || "Transmission received! Let me know what else you'd like to explore.";
                playRetroBlip(820, 'square', 0.05);
                appendMessage('AI Shreyas', reply, true);
            }, 600);
        });
    });

    // Chat Form Submission
    if (chatForm && chatInput) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = chatInput.value.trim();
            if (!message) return;

            playRetroBlip(480, 'square', 0.04);
            appendMessage('You', message, false);
            chatInput.value = '';
            showChatTyping();

            const lower = message.toLowerCase();
            setTimeout(() => {
                hideChatTyping();
                let reply = '';
                if (lower.includes('project') || lower.includes('portfolio') || lower.includes('rover') || lower.includes('dustbin') || lower.includes('light')) {
                    reply = npcResponses.projects;
                } else if (lower.includes('skill') || lower.includes('stack') || lower.includes('tech') || lower.includes('language') || lower.includes('python') || lower.includes('java')) {
                    reply = npcResponses.skills;
                } else if (lower.includes('education') || lower.includes('college') || lower.includes('grade') || lower.includes('gpa') || lower.includes('sgpa') || lower.includes('school')) {
                    reply = npcResponses.education;
                } else if (lower.includes('hackathon') || lower.includes('sih') || lower.includes('smart india')) {
                    reply = npcResponses.hackathon;
                } else if (lower.includes('job') || lower.includes('hire') || lower.includes('work') || lower.includes('role') || lower.includes('intern') || lower.includes('available')) {
                    reply = npcResponses.availability;
                } else if (lower.includes('philosophy') || lower.includes('design') || lower.includes('principles')) {
                    reply = npcResponses.philosophy;
                } else if (lower.includes('email') || lower.includes('contact') || lower.includes('reach') || lower.includes('message')) {
                    reply = npcResponses.contact;
                } else if (lower.includes('resume') || lower.includes('cv')) {
                    reply = npcResponses.resume;
                } else {
                    reply = `Transmission acknowledged regarding "${message}". I specialize in IoT systems (ReGenCity, LumiSense, Mine Rover), AIML algorithms, and full-stack software. Check out the Projects section or reach out in the Contact form!`;
                }

                playRetroBlip(780, 'square', 0.05);
                appendMessage('AI Shreyas', reply, true);
            }, 650);
        });
    }

    // -------------------------------------------------------------------------
    // 7. Contact Form Submission (Validation, UX Feedback & Resend API Hook)
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById('portfolio-contact-form');
    const formAlert = document.getElementById('form-alert');

    // =========================================================================
    // [CODE COMMENT: EMAIL-SENDING SERVICE INTEGRATION (e.g., RESEND API)]
    // =========================================================================
    // To send contact form submissions directly to your email address using
    // Resend (https://resend.com), integrate the following backend fetch call:
    //
    // async function sendEmailViaResend({ name, email, subject, message }) {
    //     const resendResponse = await fetch('https://api.resend.com/emails', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authorization': 'Bearer YOUR_RESEND_API_KEY' // Recommended: route through serverless function
    //         },
    //         body: JSON.stringify({
    //             from: 'portfolio@yourdomain.com',
    //             to: 'shreyasananthamurthy@gmail.com',
    //             reply_to: email,
    //             subject: `[Portfolio Contact] ${subject || 'General Inquiry'} from ${name}`,
    //             html: `
    //                 <h3>New Message from Portfolio Visitor</h3>
    //                 <p><strong>Name:</strong> ${name}</p>
    //                 <p><strong>Email:</strong> ${email}</p>
    //                 <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
    //                 <p><strong>Message:</strong></p>
    //                 <p>${message.replace(/\n/g, '<br>')}</p>
    //             `
    //         })
    //     });
    //     return await resendResponse.json();
    // }
    // =========================================================================

    if (contactForm && formAlert) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name')?.value.trim();
            const email = document.getElementById('contact-email')?.value.trim();
            const message = document.getElementById('contact-message')?.value.trim();

            if (!name || !email || !message) {
                showAlert('Please fill in all required fields (Name, Email, Message).', 'error');
                playRetroBlip(280, 'sawtooth', 0.08);
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showAlert('Please provide a valid email address.', 'error');
                playRetroBlip(280, 'sawtooth', 0.08);
                return;
            }

            const submitBtn = document.getElementById('contact-submit-btn');
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Message';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>TRANSMITTING...</span>';
            }

            setTimeout(() => {
                showAlert('Transmission Confirmed! Your message was received successfully. I will get back to you shortly.', 'success');
                contactForm.reset();
                playRetroBlip(920, 'square', 0.08);
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                }
            }, 800);
        });

        function showAlert(message, type) {
            formAlert.textContent = message;
            formAlert.className = `form-alert ${type}`;
            formAlert.classList.remove('hidden');

            if (type === 'success') {
                setTimeout(() => {
                    formAlert.classList.add('hidden');
                }, 6000);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 8. Timeline Category Filter & Sort Controls (Chronicle & Quest Log)
    // -------------------------------------------------------------------------
    const timelineFilterBtns = document.querySelectorAll('.timeline-filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const sortButtons = document.querySelectorAll('.timeline-sort-btn');
    const timelineContainer = document.querySelector('.timeline-container');

    // Category Filtering Tabs
    if (timelineFilterBtns.length > 0 && timelineItems.length > 0) {
        timelineFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetFilter = btn.getAttribute('data-filter');

                timelineFilterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                playRetroBlip(620, 'square', 0.04);

                timelineItems.forEach(item => {
                    const itemCat = item.getAttribute('data-category');
                    if (targetFilter === 'all' || itemCat === targetFilter) {
                        item.classList.remove('hidden');
                        item.style.animation = 'none';
                        void item.offsetHeight;
                        item.style.animation = 'pixelCardEntrance 0.28s ease forwards';
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });

            btn.addEventListener('mouseenter', () => {
                playRetroBlip(360, 'triangle', 0.02, 0.015);
            });
        });
    }

    // Chronological Sort Switcher
    if (timelineContainer && sortButtons.length > 0) {
        const originalItems = Array.from(timelineContainer.querySelectorAll('.timeline-item'));
        sortButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const order = btn.getAttribute('data-order');
                sortButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                playRetroBlip(600, 'triangle', 0.04);
                if (order === 'recent') {
                    [...originalItems].reverse().forEach(item => timelineContainer.appendChild(item));
                } else {
                    originalItems.forEach(item => timelineContainer.appendChild(item));
                }
            });
        });
    }

    // -------------------------------------------------------------------------
    // 9. About Me Avatar View Switcher (The Professor Avatar <-> Photographic Portrait)
    // -------------------------------------------------------------------------
    const aboutAvatarToggle = document.getElementById('about-avatar-toggle');
    const aboutAvatarImg = document.getElementById('about-avatar-img');
    const aboutAvatarCaption = document.getElementById('about-avatar-caption');
    const avatarToggleText = document.getElementById('avatar-toggle-text');

    if (aboutAvatarToggle && aboutAvatarImg) {
        let isProfessor = true;
        aboutAvatarToggle.addEventListener('click', () => {
            isProfessor = !isProfessor;
            playRetroBlip(isProfessor ? 800 : 600, 'sine', 0.05);
            if (isProfessor) {
                aboutAvatarImg.src = 'avatar-professor.png';
                aboutAvatarImg.alt = 'Shreyas A. - The Professor Mastermind Portrait';
                aboutAvatarImg.classList.remove('pixelated-img');
                if (aboutAvatarCaption) aboutAvatarCaption.textContent = 'THE PROFESSOR';
                if (avatarToggleText) avatarToggleText.textContent = 'View Real Photo';
                aboutAvatarToggle.setAttribute('title', 'Switch to photographic portrait');
                const icon = aboutAvatarToggle.querySelector('.toggle-icon');
                if (icon) icon.textContent = '📷';
            } else {
                aboutAvatarImg.src = 'Profile.jpeg';
                aboutAvatarImg.alt = 'Shreyas A. - Software Engineer Photographic Portrait';
                aboutAvatarImg.classList.remove('pixelated-img');
                if (aboutAvatarCaption) aboutAvatarCaption.textContent = 'REAL PORTRAIT';
                if (avatarToggleText) avatarToggleText.textContent = 'View Professor Avatar';
                aboutAvatarToggle.setAttribute('title', 'Switch to The Professor avatar');
                const icon = aboutAvatarToggle.querySelector('.toggle-icon');
                if (icon) icon.textContent = '👓';
            }
        });
    }

    // -------------------------------------------------------------------------
    // 10. Skills Category Filter Navigation (Pixel Arcade Tab Switcher)
    // -------------------------------------------------------------------------
    const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillCategoryCards = document.querySelectorAll('.skill-category-card');

    if (skillFilterBtns.length > 0 && skillCategoryCards.length > 0) {
        skillFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetFilter = btn.getAttribute('data-filter');

                // Update active button state
                skillFilterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                // Play retro 8-bit sound blip
                playRetroBlip(680, 'square', 0.04);

                // Filter cards with smooth entrance animation
                skillCategoryCards.forEach(card => {
                    const cardCat = card.getAttribute('data-category');
                    if (targetFilter === 'all' || cardCat === targetFilter) {
                        card.classList.remove('hidden');
                        card.style.animation = 'none';
                        // Trigger reflow to restart entrance animation
                        void card.offsetHeight;
                        card.style.animation = 'pixelCardEntrance 0.3s ease forwards';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });

            btn.addEventListener('mouseenter', () => {
                playRetroBlip(340, 'triangle', 0.02, 0.015);
            });
        });

        // Add subtle hover sound to individual skill meter items
        const skillMeterItems = document.querySelectorAll('.skill-meter-item');
        skillMeterItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                playRetroBlip(480, 'triangle', 0.02, 0.01);
            });
        });
    }

    // -------------------------------------------------------------------------
    // 11. Projects Showcase & Detail Modal Controller
    // =========================================================================
    // [EXPLANATION OF HOW EACH THUMBNAIL CONNECTS TO ITS DETAILED PROJECT VIEW]
    // -------------------------------------------------------------------------
    // 1. In index.html, each project card thumbnail (.project-preview-box) and
    //    action button (.project-modal-trigger) is decorated with a unique
    //    `data-open-modal="PROJECT_ID"` attribute matching keys in `projectCatalog`:
    //    - 'mine-rover'   -> AI-Powered Underground Mine Safety Rover
    //    - 'regencity'    -> ReGenCity Smart Automated IoT Dustbin
    //    - 'lumisense'    -> LumiSense Automated Smart Street Lighting
    //    - 'aiml-engine'  -> Algorithmic Predictive Analytics & ML Suite
    //
    // 2. This module maintains `projectCatalog`, an exhaustive database of
    //    architectural specifications, hardware components, sensor pinouts,
    //    firmware logic, and GitHub repositories for every featured project.
    //
    // 3. When a visitor clicks any thumbnail or "Explore Blueprint" button:
    //    a) We read `data-open-modal` to retrieve the project ID.
    //    b) We look up the blueprint specs from `projectCatalog`.
    //    c) We dynamically populate the accessible HTML5 `<dialog id="project-modal">`
    //       (Title, Category Tag, Badges, Overview, Hardware, Software, Tech Pills, Link).
    //    d) We invoke `projectModal.showModal()`, trapping focus and blurring background.
    //
    // 4. Keyboard & Click Dismissal:
    //    - Clicking `#modal-close-btn` or `#modal-action-close` calls `projectModal.close()`.
    //    - Clicking the backdrop outside `.modal-inner` closes the dialog.
    //    - Pressing the hardware 'Escape' key closes the dialog naturally.
    // =========================================================================
    const projectCatalog = {
        'mine-rover': {
            category: 'HARDWARE & IOT // AUTONOMOUS ROBOTICS',
            title: 'AI-Powered Underground Mine Safety, Monitoring & Rescue Rover',
            badges: ['ACTIVE PROTOTYPE', 'LORA LONG-RANGE RF', 'HAZARDOUS GAS DETECTION'],
            description: 'Engineered an autonomous subterranean exploration rover tailored for high-risk mining environments. The vehicle navigates through hazardous mine tunnels ahead of human personnel, continuously sampling ambient atmosphere for poisonous gases, detecting thermal anomalies, and transmitting safety telemetry in real time.',
            hardware: 'Microcontrollers: Arduino Mega 2560 (main controller) and ESP32 (wireless sub-system). Sensors: MQ-4 (Methane / Natural Gas), MQ-7 (Carbon Monoxide), DHT22 (Thermal & Relative Humidity), HC-SR04 ultrasonic rangefinders. Transceiver: LoRa SX1278 (433MHz) with high-gain whip antenna for penetrating rock strata. Motor Drivers: Dual L298N H-bridge driving high-torque DC metal gearmotors.',
            software: 'Firmware: Embedded C with real-time multi-sensor polling loop and threshold alerts. Obstacle Avoidance: Differential steering kinematics with ultrasonic proximity heuristics. Telemetry Protocol: Custom binary serialization streaming sensor telemetry packets above ground via LoRa RF.',
            tech: ['Arduino Mega 2560', 'ESP32', 'LoRa SX1278 (433MHz)', 'MQ-4 Gas Sensor', 'MQ-7 CO Sensor', 'Embedded C', 'L298N Motor Driver', 'VS Code'],
            github: 'https://github.com'
        },
        'regencity': {
            category: 'CLEANTECH IOT // MUNICIPAL AUTOMATION',
            title: 'ReGenCity — Automated Smart IoT Dustbin',
            badges: ['TESTED PROTOTYPE', 'ULTRASONIC TELEMETRY', 'SMART CITY CLEAN-TECH'],
            description: 'A clean-technology municipal waste management solution addressing urban sanitation and overflowing public receptacles. The system continuously measures internal waste fill levels using ultrasonic ping reflection times, displaying real-time capacity and broadcasting overflow warnings to municipal sanitation crews.',
            hardware: 'Microcontroller: Arduino Uno R3. Sensor: HC-SR04 ultrasonic sensor mounted under lid. Actuation: TowerPro SG90 micro-servo motor for automated touch-free lid operation. Display: 16x2 I2C LCD character screen with tricolor status LEDs (Green = Empty, Yellow = Half, Red = Full). Power: 9V regulated DC supply.',
            software: 'Firmware: Arduino C/C++ implementing non-blocking distance sampling. Fill-Level Algorithm: Percentage capacity computed dynamically based on container interior depth. Alert Threshold: Triggers audio buzzer and critical warning alert when capacity exceeds 85% volume.',
            tech: ['Arduino Uno', 'HC-SR04 Ultrasonic', 'Embedded C', 'I2C LCD Display', 'SG90 Servo', 'Threshold Heuristics', 'Arduino IDE'],
            github: 'https://github.com'
        },
        'lumisense': {
            category: 'ENERGY EFFICIENCY // EMBEDDED AUTOMATION',
            title: 'LumiSense — Automated Smart Street Lighting System',
            badges: ['TESTED PROTOTYPE', 'ENERGY CONSERVATION', 'ADAPTIVE PWM DIMMING'],
            description: 'An intelligent municipal lighting grid prototype designed to eliminate wasteful nocturnal electricity consumption. Rather than operating lights at constant 100% wattage through empty streets, LumiSense maintains a baseline dimming state and dynamically ramps to maximum brightness when oncoming pedestrians or vehicles are detected.',
            hardware: 'Microcontroller: Arduino Uno R3. Detection: TCRT5000 / LM393 infrared proximity sensor modules arranged sequentially along thoroughfare. Lighting: High-output LED array switched through N-channel power MOSFETs (IRFZ44N). Ambient Light Sensing: LDR photoresistor circuit for automatic sunset activation.',
            software: 'Firmware: Embedded C utilizing hardware Pulse Width Modulation (PWM). Logic Flow: Maintains 20% PWM duty cycle during idle nocturnal hours; ramps instantaneously to 100% duty cycle when an IR sensor triggers, transitioning smoothly back to baseline after a calibrated delay.',
            tech: ['Arduino Uno', 'IR Sensor Array', 'PWM Duty Modulation', 'MOSFET Switching', 'LDR Photoresistor', 'Embedded C', 'Circuit Schematics'],
            github: 'https://github.com'
        },
        'aiml-engine': {
            category: 'AI & MACHINE LEARNING // STATISTICAL HEURISTICS',
            title: 'Algorithmic Predictive Analytics & Machine Learning Suite',
            badges: ['CORE FRAMEWORK', 'PYTHON 3 / SCIKIT-LEARN', 'SUPERVISED CLASSIFIERS'],
            description: 'A modular Python machine learning toolkit designed for rapid data exploration, feature extraction, and supervised classification. Provides standardized preprocessing workflows, automated exploratory data analysis, and benchmark metric evaluations across diverse tabular datasets.',
            hardware: 'Development Environment: Local workstation running Python 3.11 with Jupyter Lab and VS Code. GPU Acceleration: NVIDIA CUDA framework support for matrix operations.',
            software: 'Core Libraries: Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn. Modules: Automated null imputation, MinMax/StandardScaler feature scaling, K-Fold cross validation, Decision Trees, Random Forests, Logistic Regression, and confusion matrix visualization.',
            tech: ['Python 3', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Lab', 'K-Fold Validation'],
            github: 'https://github.com'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalActionClose = document.getElementById('modal-action-close');
    const modalCategory = document.getElementById('modal-project-category');
    const modalTitle = document.getElementById('modal-project-title');
    const modalBadgeRow = document.getElementById('modal-badge-row');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalHardware = document.getElementById('modal-project-hardware');
    const modalSoftware = document.getElementById('modal-project-software');
    const modalTechPills = document.getElementById('modal-tech-pills');
    const modalGithubLink = document.getElementById('modal-github-link');

    function openProjectModal(projectId) {
        const data = projectCatalog[projectId];
        if (!data || !projectModal) return;

        // Populate modal data fields
        if (modalCategory) modalCategory.textContent = data.category;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalDesc) modalDesc.textContent = data.description;
        if (modalHardware) modalHardware.textContent = data.hardware;
        if (modalSoftware) modalSoftware.textContent = data.software;
        if (modalGithubLink) modalGithubLink.href = data.github;

        // Badges
        if (modalBadgeRow) {
            modalBadgeRow.innerHTML = '';
            data.badges.forEach(b => {
                const span = document.createElement('span');
                span.className = 'modal-badge';
                span.textContent = b;
                modalBadgeRow.appendChild(span);
            });
        }

        // Tech pills
        if (modalTechPills) {
            modalTechPills.innerHTML = '';
            data.tech.forEach(t => {
                const pill = document.createElement('span');
                pill.className = 'modal-tech-pill';
                pill.textContent = t;
                modalTechPills.appendChild(pill);
            });
        }

        // Open modal directly with crisp audio feedback
        playRetroBlip(720, 'square', 0.05);
        if (typeof projectModal.showModal === 'function') {
            projectModal.showModal();
        } else {
            projectModal.setAttribute('open', '');
        }
    }

    function closeProjectModal() {
        if (!projectModal) return;
        playRetroBlip(440, 'triangle', 0.04);
        if (typeof projectModal.close === 'function') {
            projectModal.close();
        } else {
            projectModal.removeAttribute('open');
        }
    }

    // Connect all thumbnail containers and trigger buttons
    const modalTriggers = document.querySelectorAll('[data-open-modal]');
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = trigger.getAttribute('data-open-modal');
            openProjectModal(projectId);
        });

        // Keyboard accessibility for thumbnails with role="button"
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const projectId = trigger.getAttribute('data-open-modal');
                openProjectModal(projectId);
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    if (modalActionClose) {
        modalActionClose.addEventListener('click', closeProjectModal);
    }

    // Close on click outside modal content (backdrop click)
    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            const rect = projectModal.getBoundingClientRect();
            const isInDialog = (
                rect.top <= e.clientY &&
                e.clientY <= rect.top + rect.height &&
                rect.left <= e.clientX &&
                e.clientX <= rect.left + rect.width
            );
            if (!isInDialog) {
                closeProjectModal();
            }
        });
    }

    // -------------------------------------------------------------------------
    // 13. Anvil Audio for Resume Downloads
    // -------------------------------------------------------------------------
    const resumeButtons = document.querySelectorAll('a[download], #header-resume-btn, #hero-resume-btn, #sidebar-resume-btn');
    resumeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            playMinecraftAnvil();
        });
    });

    // -------------------------------------------------------------------------
    // 14. Minecraft Java Edition Advancement Notification Toast
    // -------------------------------------------------------------------------
    const toastElem = document.getElementById('minecraft-advancement-toast');
    const toastIcon = document.getElementById('advancement-icon');
    const toastHeader = document.getElementById('advancement-header');
    const toastTitle = document.getElementById('advancement-title');
    let toastTimeout = null;

    function showAdvancement(icon = '🏆', header = 'PLAN A SYNTHESIZED!', title = 'Taking Inventory') {
        if (!toastElem) return;
        if (toastIcon) toastIcon.textContent = icon;
        if (toastHeader) toastHeader.textContent = header;
        if (toastTitle) toastTitle.textContent = title;

        toastElem.classList.add('show');
        toastElem.setAttribute('aria-hidden', 'false');
        playMinecraftToast();

        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toastElem.classList.remove('show');
            toastElem.setAttribute('aria-hidden', 'true');
        }, 4500);
    }

    // Trigger initial welcoming advancement after 2 seconds
    setTimeout(() => {
        showAdvancement('🧭', 'PLAN A SYNTHESIZED!', 'Taking Inventory: Met Shreyas A.');
    }, 2200);

    // Trigger projects advancement once when scrolled into view
    let projectAdvancementTriggered = false;
    const projectsSection = document.getElementById('projects');
    if (projectsSection && 'IntersectionObserver' in window) {
        const projObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !projectAdvancementTriggered) {
                    projectAdvancementTriggered = true;
                    showAdvancement('💎', 'PLAN A SYNTHESIZED!', 'Diamonds!: Explored Deployed Builds');
                }
            });
        }, { threshold: 0.25 });
        projObserver.observe(projectsSection);
    }

    // -------------------------------------------------------------------------
    // 15. Minecraft Interactive 9-Slot Hotbar HUD Controller (Mouse + Keys 1-9)
    // -------------------------------------------------------------------------
    const hotbarSlots = document.querySelectorAll('.hotbar-slot:not(#hotbar-sfx-slot)');
    const hotbarSfxSlot = document.getElementById('hotbar-sfx-slot');
    const hotbarSfxIcon = document.getElementById('hotbar-sfx-icon');

    function syncHotbarSfxIcon() {
        if (hotbarSfxIcon) {
            hotbarSfxIcon.textContent = sfxEnabled ? '🎵' : '🔇';
        }
    }
    syncHotbarSfxIcon();

    if (hotbarSfxSlot) {
        hotbarSfxSlot.addEventListener('click', (e) => {
            e.preventDefault();
            sfxEnabled = !sfxEnabled;
            localStorage.setItem('shreyas-sfx-enabled', sfxEnabled ? 'true' : 'false');
            updateSfxUi();
            syncHotbarSfxIcon();
            if (sfxEnabled) playMinecraftOrb();
        });
    }

    hotbarSlots.forEach(slot => {
        slot.addEventListener('click', (e) => {
            const targetId = slot.getAttribute('data-target');
            const targetElem = document.getElementById(targetId);
            if (targetElem) {
                e.preventDefault();
                hotbarSlots.forEach(s => s.classList.remove('active'));
                slot.classList.add('active');
                playRetroBlip(600, 'triangle', 0.03);
                    targetElem.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Keyboard Hotbar Quick Selection (Keys 1 to 9)
    window.addEventListener('keydown', (e) => {
        // Do not intercept when typing in form inputs or textareas
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

        const key = e.key;
        if (key >= '1' && key <= '8') {
            const slot = document.querySelector(`.hotbar-slot[data-slot="${key}"]`);
            if (slot) {
                const targetId = slot.getAttribute('data-target');
                const targetElem = document.getElementById(targetId);
                if (targetElem) {
                    e.preventDefault();
                    hotbarSlots.forEach(s => s.classList.remove('active'));
                    slot.classList.add('active');
                    playRetroBlip(600, 'triangle', 0.03);
                    targetElem.scrollIntoView({ behavior: 'smooth' });
                }
            }
        } else if (key === '9') {
            // Key 9 toggles SFX jukebox
            e.preventDefault();
            sfxEnabled = !sfxEnabled;
            localStorage.setItem('shreyas-sfx-enabled', sfxEnabled ? 'true' : 'false');
            updateSfxUi();
            syncHotbarSfxIcon();
            if (sfxEnabled) playMinecraftOrb();
        }
    });

    // Sync hotbar active slot on scroll
    const hotbarSectionIds = ['hero', 'about', 'skills', 'timeline', 'projects', 'testimonials', 'chat', 'contact'];
    if ('IntersectionObserver' in window) {
        const hotbarObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    const matchedSlot = document.querySelector(`.hotbar-slot[data-target="${id}"]`);
                    if (matchedSlot) {
                        hotbarSlots.forEach(s => s.classList.remove('active'));
                        matchedSlot.classList.add('active');
                    }
                }
            });
        }, { threshold: 0.3 });

        hotbarSectionIds.forEach(id => {
            const sec = document.getElementById(id);
            if (sec) hotbarObserver.observe(sec);
        });
    }

    // -------------------------------------------------------------------------
    // 16. Clickable Minecraft Bouncing Splash Text Randomizer
    // -------------------------------------------------------------------------
    const splashTextElem = document.getElementById('minecraft-splash-text');
    const splashPool = [
        "\"Time is greater than money. Precision is non-negotiable.\"",
        "\"In this heist, we only engineer clean, scalable algorithms.\"",
        "\"Plan A is executed. Plan B is ready. Plan C is calculated.\"",
        "\"Printing clean code like the Royal Mint of Spain.\"",
        "\"Precision engineering: zero margin for runtime error.\"",
        "\"The game begins when they think they've won.\"",
        "\"Bella Ciao to bugs, memory leaks, and latency!\"",
        "\"Every detail matters in the master architecture.\"",
        "\"A true mastermind calculates every single variable.\"",
        "\"4096-bit RSA secured. Intelligence operational.\"",
        "\"Adichunchanagiri Institute of Technology // AIML Core.\"",
        "\"Subterranean safety rover: zero-failure telemetry active.\"",
        "\"Adjusting spectacles... Master plan execution: 100%.\""
    ];

    if (splashTextElem) {
        splashTextElem.addEventListener('click', () => {
            const nextSplash = splashPool[Math.floor(Math.random() * splashPool.length)];
            splashTextElem.textContent = nextSplash;
            splashTextElem.style.animation = 'none';
            void splashTextElem.offsetWidth; // Reflow
            splashTextElem.style.animation = 'splashPulse 1.4s ease-in-out infinite alternate';
            playMinecraftOrb();
        });
        splashTextElem.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                splashTextElem.click();
            }
        });
    }

    // -------------------------------------------------------------------------
    // 17. Interactive HUD: Health Hearts & XP Bar Click Handlers
    // -------------------------------------------------------------------------
    const heartsBox = document.getElementById('hud-hearts-box');
    const heartsRow = document.getElementById('mc-hearts-row');
    const hpVal = document.getElementById('hud-hp-val');
    if (heartsBox && heartsRow) {
        heartsBox.addEventListener('click', () => {
            heartsRow.classList.add('mc-hearts-hurt');
            if (hpVal) hpVal.textContent = '16/20';
            playMinecraftClick();
            setTimeout(() => {
                heartsRow.classList.remove('mc-hearts-hurt');
                if (hpVal) hpVal.textContent = '20/20';
                playMinecraftOrb();
            }, 600);
        });
    }

    const xpBox = document.getElementById('hud-xp-box');
    const xpLevelText = document.getElementById('hud-xp-level');
    let currentXpLvl = 99;
    if (xpBox && xpLevelText) {
        xpBox.addEventListener('click', () => {
            currentXpLvl += 1;
            xpLevelText.textContent = `LVL ${currentXpLvl}`;
            playMinecraftLevelUp();
        });
    }

    // -------------------------------------------------------------------------
    // 18. Interactive Minecraft Crafting Table Workbench Handlers
    // -------------------------------------------------------------------------
    const craftResultBox = document.getElementById('crafting-result-box');
    const craftSlots = document.querySelectorAll('.craft-slot');

    craftSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            playMinecraftClick();
            slot.style.transform = 'scale(0.92)';
            setTimeout(() => { slot.style.transform = ''; }, 100);
        });
    });

    if (craftResultBox) {
        craftResultBox.addEventListener('click', () => {
            playMinecraftCraft();
            showAdvancement('⚔️', 'PLAN A SYNTHESIZED!', 'Synthesized Mastermind AIML Protocol v2.6');
            craftResultBox.style.transform = 'scale(1.15)';
            setTimeout(() => { craftResultBox.style.transform = ''; }, 200);
        });
    }

    // -------------------------------------------------------------------------
    // 19. Money Heist Vault Embers & Tactical Telemetry Sparks Field
    // -------------------------------------------------------------------------
    const canvas = document.getElementById('minecraft-particles-canvas');
    if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const sparkColors = ['#e50914', '#ffd700', '#ffffff', '#00f5d4', '#ff4d4d'];
        const particles = [];
        const maxParticles = Math.min(36, Math.floor(window.innerWidth / 40));

        class MastermindEmber {
            constructor() {
                this.reset(true);
            }
            reset(initial = false) {
                this.x = Math.random() * width;
                this.y = initial ? Math.random() * height : height + 15;
                this.color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
                this.speedY = 0.35 + Math.random() * 0.85;
                this.speedX = (Math.random() - 0.5) * 0.45;
                this.opacity = 0.2 + Math.random() * 0.6;
                this.size = 1.5 + Math.random() * 3.2;
                this.pulse = Math.random() * Math.PI;
            }
            update() {
                this.y -= this.speedY;
                this.x += this.speedX;
                this.pulse += 0.035;
                if (this.y < -15 || this.x < -15 || this.x > width + 15) {
                    this.reset(false);
                }
            }
            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity * (0.8 + Math.sin(this.pulse) * 0.2);
                ctx.fillStyle = this.color;
                ctx.shadowColor = this.color;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < maxParticles; i++) {
            particles.push(new MastermindEmber());
        }

        function renderParticles() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(renderParticles);
        }
        renderParticles();
    }

    // -------------------------------------------------------------------------
    // 20. Tactical Mastermind Protocol Initializer
    // -------------------------------------------------------------------------
    setTimeout(() => {
        showAdvancement('🏛️', 'OPERATION ACTIVE', 'Royal Mint AIML Mastermind Protocol Engaged');
    }, 450);

    // -------------------------------------------------------------------------
    // 22. Global Touch & Click Mining Reactions (Block-Break Pixel Particle Debris)
    // -------------------------------------------------------------------------
    const mcParticleColors = [
        '#e50914', // Royal Mint Crimson
        '#ffd700', // Gold Bullion
        '#ffffff', // Pure White Spark
        '#00f5d4', // Blueprint Cyan
        '#ff4d4d'  // Flame Amber
    ];

    function spawnBlockBreakDebris(x, y) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const particleCount = 7;
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('span');
            particle.className = 'mc-block-break-particle';
            const size = 5 + Math.floor(Math.random() * 4);
            const color = mcParticleColors[Math.floor(Math.random() * mcParticleColors.length)];
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
            const distance = 25 + Math.random() * 45;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance + (15 + Math.random() * 20); // gravity fall

            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = color;
            particle.style.setProperty('--dx', `${dx}px`);
            particle.style.setProperty('--dy', `${dy}px`);

            fragment.appendChild(particle);
            setTimeout(() => {
                particle.remove();
            }, 600);
        }

        document.body.appendChild(fragment);
    }

    document.addEventListener('pointerdown', (e) => {
        // Spawn tactical spark debris at touch/click coordinates
        spawnBlockBreakDebris(e.clientX, e.clientY);
    }, { passive: true });
});
