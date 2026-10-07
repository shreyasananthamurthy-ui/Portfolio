# Shreyas A. — Software Engineering & AIML Portfolio

A retro 8-bit cyber-arcade portfolio website for **Shreyas A.**, undergraduate software engineer specializing in Artificial Intelligence & Machine Learning (AIML) at Adichunchanagiri Institute of Technology (AIT).

Built using **Semantic HTML5, Modern Vanilla CSS, and JavaScript (ES6+)**, incorporating retro game aesthetics, Web Audio API sound synthesis, glassmorphism blur effects, and WCAG accessibility standards.

---

## 🌟 Key Features

1. **Pixel Art & Cyberpunk Aesthetic**:
   - Custom 8-bit color palette, pixel borders, glowing scanlines, CRT TV monitor frames, and animated badges.
   - Dual Day/Night theme modes with OS media query auto-detection and persistent `localStorage` memory.
2. **Web Audio API Synthesizer**:
   - Built-in retro arcade sound effects for clicks, hovers, dialogues, and form alerts (toggleable via the HUD switch).
3. **Responsive Vertical Navigation**:
   - Fixed left sidebar navigation for desktop screens with live step badges (01 Home to 08 Contact).
   - Off-canvas slide-out drawer on tablet and mobile viewports with smooth backdrop dismissals.
   - Active scroll tracking using `IntersectionObserver`.
4. **About Me Section with Photo Switcher**:
   - Interactive avatar switcher toggling between a 16-bit pixel avatar and photographic portrait.
   - Complete scholastic distinctions (SSLC 86.4%, PUC 86.0%, B.E. AIML 1st Sem 8.45 SGPA).
5. **Interactive Skills Matrix**:
   - Stepped pixel progress meters displaying technical proficiencies (Python, C++, Java, Embedded IoT, Web, ML).
   - Category filter tabs (`All`, `Languages`, `AIML & Data`, `Hardware & IoT`, `Core CS`).
6. **Chronicle Timeline Component**:
   - Rounded cards with smooth CSS hover transitions and glowing timeline node markers.
   - Filter tabs by event category (`All`, `Education`, `Major Projects`, `Hackathons & Honors`).
   - Chronological sort toggles (`School → University` vs `Latest First`).
7. **Projects Workshop & Blueprint Modals**:
   - 4 featured engineering projects: *Mine Safety Rover*, *ReGenCity Smart Dustbin*, *LumiSense Street Lighting*, and *AIML Analytics Suite*.
   - Clickable thumbnails opening an accessible HTML5 `<dialog>` modal with full hardware/sensor schematics and software decision logic.
8. **Responsive YouTube Video Showcase**:
   - Embedded demonstration video framed in a retro CRT arcade monitor with rotary dials, broadcast tags, and scanlines using CSS `aspect-ratio: 16 / 9`.
9. **Testimonials & Verified Endorsements**:
   - Card containers with rounded corners (`12px`), subtle drop shadows, 5-star pixel ratings, and faculty/peer feedback.
10. **Interactive AI Chat Terminal**:
    - Dialogue window (`COMMS_PORT_8080`) simulating an AI replica of the portfolio owner.
    - Features animated typing indicator and documented integration hooks for OpenAI and Google Gemini APIs.
11. **Contact Form with Email Hook**:
    - High-contrast submit button with WCAG AAA compliance, validation, dynamic alert messages, and documented Resend API integration.
12. **Pixel Social Media Footer Dock**:
    - Evenly spaced profile links (GitHub, LinkedIn, LeetCode, X/Twitter, Email, Resume Download) with hover animations and "Warp to Top" button.

---

## 📁 Project Structure

```
Shreyas/
│
├── index.html              # Main semantic HTML5 document
├── style.css               # Core CSS design system, typography, animations & media queries
├── script.js               # Audio synthesis, modals, theme engine, chat & form controllers
├── Profile.jpeg            # Professional photographic portrait
├── avatar-pixel.png        # 16-bit pixel art avatar
├── Shreyas's Resume.pdf    # Downloadable curriculum vitae
└── README.md               # Project documentation & deployment guide
```

---

## 🚀 Local Development & Preview

### Option 1: Python Built-in Server (Recommended)
Run the following command from the project root:
```bash
python -m http.server 8000
```
Then open your browser at: `http://localhost:8000`

### Option 2: Node.js `serve` / `npx http-server`
```bash
npx serve .
```

### Option 3: VS Code Live Server Extension
1. Open the project folder in Visual Studio Code.
2. Right-click on `index.html` and select **"Open with Live Server"**.

---

## 🌐 Deployment Instructions

### 1. Deploying to GitHub Pages (Free & Fastest)

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Shreyas portfolio"
   ```
2. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com/new) and create a new repository (e.g., `shreyas-portfolio` or `<your-username>.github.io`).
3. **Push Code to GitHub**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
4. **Enable GitHub Pages**:
   - In your repository, click **Settings** → **Pages** (under Code and automation).
   - Under **Build and deployment** → **Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.
   - Your site will be live at `https://<your-username>.github.io/<your-repo-name>/` in ~60 seconds!

---

### 2. Deploying to Vercel (1-Click Zero Config)

1. Install the Vercel CLI or import via the web dashboard at [vercel.com](https://vercel.com):
   ```bash
   npx vercel
   ```
2. Accept the default configuration prompts. Vercel automatically detects static HTML/CSS/JS and provisions a live SSL URL.

---

### 3. Deploying to Netlify (Drag & Drop or CLI)

1. Log into [app.netlify.com](https://app.netlify.com).
2. Drag and drop the `Shreyas` folder directly into the Netlify Drop area.
3. Your portfolio is instantly deployed to a custom `.netlify.app` subdomain with global CDN distribution.

---

### 4. Deploying to Firebase Hosting

1. Install Firebase tools:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init hosting
   ```
2. When asked for the public directory, enter `.` (current directory) and configure as a single-page app if desired.
3. Deploy:
   ```bash
   firebase deploy --only hosting
   ```

---

## 🔌 API Integrations (Optional)

### Connecting Real AI (OpenAI / Gemini)
To connect live AI completions to the interactive chat window in Section 08, navigate to [`script.js`](./script.js) around line 320 and uncomment the documented `fetch()` hook:
```javascript
// Example OpenAI Chat Completions API Call
const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${YOUR_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
            { role: 'system', content: 'You are AI Shreyas, representing software engineer Shreyas A.' },
            { role: 'user', content: userPrompt }
        ]
    })
});
```

### Connecting Email Service (Resend API)
To forward messages submitted via the contact form in Section 09 directly to your email, navigate to [`script.js`](./script.js) around line 438 and configure the Resend API hook:
```javascript
// Example Resend API Email Dispatch
const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${YOUR_RESEND_API_KEY}`
    },
    body: JSON.stringify({
        from: 'portfolio@yourdomain.com',
        to: 'shreyasananthamurthy@gmail.com',
        reply_to: email,
        subject: `[Portfolio Contact] from ${name}`,
        html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`
    })
});
```

---

## 📄 License & Credits
- **Code & Design**: © 2026 Shreyas A.
- **Fonts**: Google Fonts (*Press Start 2P*, *Outfit*, *JetBrains Mono*).
- **Icons**: Handcrafted accessible inline SVG glyphs.
