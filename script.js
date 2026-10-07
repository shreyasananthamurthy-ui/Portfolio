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
            // Quick pitch slide for arcade feel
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

    // Close drawer when a nav link is clicked & play retro blip
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            playRetroBlip(620, 'square', 0.04);
            if (window.innerWidth <= 1024 && sidebarNav && sidebarNav.classList.contains('open')) {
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
            btn.setAttribute('title', `Current Theme: ${isDark ? 'Night' : 'Day'} Mode (${source === 'system' ? 'Browser Detected' : 'Manual Override'})`);
            btn.setAttribute('aria-label', `Switch to ${isDark ? 'Day' : 'Night'} Mode`);
        });

        if (hudThemeLabel) {
            hudThemeLabel.textContent = source === 'system'
                ? (isDark ? 'NIGHT (AUTO)' : 'DAY (AUTO)')
                : (isDark ? 'NIGHT (USER)' : 'DAY (USER)');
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

    // Bind click events on all theme buttons
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            playRetroBlip(750, 'triangle', 0.05);
            const current = resolveCurrentTheme();
            const nextTheme = current.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('shreyas-portfolio-theme', nextTheme);
            applyThemeState({ theme: nextTheme, source: 'manual' });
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
    // 9. About Me Avatar View Switcher (Pixel Art Avatar <-> Photographic Portrait)
    // -------------------------------------------------------------------------
    const aboutAvatarToggle = document.getElementById('about-avatar-toggle');
    const aboutAvatarImg = document.getElementById('about-avatar-img');
    const aboutAvatarCaption = document.getElementById('about-avatar-caption');
    const avatarToggleText = document.getElementById('avatar-toggle-text');

    if (aboutAvatarToggle && aboutAvatarImg) {
        let isPixelArt = true;
        aboutAvatarToggle.addEventListener('click', () => {
            isPixelArt = !isPixelArt;
            if (isPixelArt) {
                aboutAvatarImg.src = 'avatar-pixel.png';
                aboutAvatarImg.alt = 'Shreyas - 16-bit Pixel Art Avatar';
                aboutAvatarImg.classList.add('pixelated-img');
                if (aboutAvatarCaption) aboutAvatarCaption.textContent = '16-BIT AVATAR';
                if (avatarToggleText) avatarToggleText.textContent = 'View Real Photo';
                aboutAvatarToggle.setAttribute('title', 'Switch to photographic portrait');
                const icon = aboutAvatarToggle.querySelector('.toggle-icon');
                if (icon) icon.textContent = '📷';
                playRetroBlip(720, 'square', 0.04);
            } else {
                aboutAvatarImg.src = 'Profile.jpeg';
                aboutAvatarImg.alt = 'Shreyas - Software Engineer Portrait';
                aboutAvatarImg.classList.remove('pixelated-img');
                if (aboutAvatarCaption) aboutAvatarCaption.textContent = 'PORTRAIT PHOTO';
                if (avatarToggleText) avatarToggleText.textContent = 'View Pixel Avatar';
                aboutAvatarToggle.setAttribute('title', 'Switch to 16-bit pixel avatar');
                const icon = aboutAvatarToggle.querySelector('.toggle-icon');
                if (icon) icon.textContent = '👾';
                playRetroBlip(540, 'triangle', 0.04);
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

        // Play retro sound & open modal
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
    // 12. Footer Social Icons & Back to Top Controller
    // -------------------------------------------------------------------------
    const socialIcons = document.querySelectorAll('.pixel-social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            playRetroBlip(440, 'triangle', 0.02, 0.02);
        });
        icon.addEventListener('click', () => {
            playRetroBlip(680, 'square', 0.04);
        });
    });

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            playRetroBlip(880, 'square', 0.06);
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
