# Shreyas A. — Software Engineering & AIML Portfolio

An immersive Minecraft voxel portfolio website for **Shreyas A.**, undergraduate software engineer specializing in Artificial Intelligence & Machine Learning (AIML) at Adichunchanagiri Institute of Technology (AIT).

Built using **Semantic HTML5, Modern Vanilla CSS, and JavaScript (ES6+)**, incorporating authentic Minecraft aesthetics (Overworld Day & Deepslate Night), 3D stone beveled GUI frames, Web Audio API sound synthesis, bouncing yellow splash text, and WCAG accessibility standards.

---

## 🌟 Key Features

1. **Authentic & Classy Minecraft Voxel Aesthetic & Buildings Landscape**:
   - Custom Minecraft color palette (Diamond cyan `#4dedf4`, Emerald green `#55ff55`, Gold ingot `#fcee4b`, Redstone dust `#ff3333`, Oak wood, and Deepslate).
   - High-definition panoramic Minecraft buildings landscape backgrounds (`minecraft-buildings-day.jpg` featuring stone castles, wooden village, and redstone tower; `minecraft-buildings-night.jpg` featuring glowing lanterns, torches, and starry sky).
   - Dual Overworld Day / Deepslate Night theme modes with dimension transition effects.
   - Ambient Minecraft Particle Field with floating glowing XP Orbs and drifting Galactic enchanting table runes.
   - 3D stone beveled buttons with signature Minecraft yellow hover text (`#ffffa0`).
   - Clickable bouncing yellow splash text cycling through 25+ witty Minecraft & developer splashes.
   - Full Minecraft Survival HUD with 10 Hearts (with damage wobble), 10 Hunger drumsticks, 10 Armor shields, and clickable Level 99 XP meter.
2. **Animated Moving Minecrafter Chunk Loading Screen**:
   - Real-time chunk generation transition overlay on initial page load, hotbar slot navigation, sidebar links, theme toggling, and project blueprint crafting.
   - Features an animated voxel Minecrafter model with swinging arms, legs, and pickaxe sprinting across a glowing XP progress bar ("GENERATING CHUNKS...").
3. **Interactive Living Minecrafter Companion (Steve Miner)**:
   - Floating interactive companion in the bottom right corner with animated idle bobbing and pickaxe swing.
   - Tap/click interactions: makes Steve jump with celebration sounds and display funny randomized speech bubbles ("⛏️ Mining clean code!", "💎 Found Diamond algorithms!", "⚡ Powered by Redstone & AI!").
   - Responsive touch debris: every tap or click anywhere on the page spawns authentic Minecraft block-break pixel particles (grass, dirt, stone, diamond, gold, redstone) with realistic gravity physics.
4. **Interactive 9-Slot Hotbar HUD**:
   - Pinned to bottom of the viewport with authentic Minecraft item slot graphics.
   - Supports mouse clicks and keyboard numeric shortcuts (`1` to `8` to jump to sections, `9` to toggle sound effects!).
   - Minecraft Java Edition purple item tooltip on slot hover.
3. **Interactive 3x3 Crafting Table Workbench**:
   - Embedded in the About section with an authentic 3x3 recipe grid (Python, ML, C++, Sensors, DSA, Java, SQL, Robotics, Redstone).
   - Clickable crafted output slot producing `SHREYAS.EXE (AIML Engineer Lv.99)` with celebratory audio and advancement toasts.
4. **Minecraft Java Edition Advancement System**:
   - Real-time slide-in toasts in the upper-right corner with fanfare audio (`Taking Inventory`, `Diamonds!`, `Suit Up`).
5. **Classy High-Contrast Typography (WCAG AAA)**:
   - Crystal-clear readable typography combining pixel gaming headings (`Press Start 2P`, `Pixelify Sans`) with legible, high-contrast body text (`Outfit` in `#f8fafc` and `#e2e8f0`).
6. **Web Audio API Minecraft Synthesizer**:
   - Synthesized pressure plate stone clicks, ascending XP orb chimes, level-up fanfare chords, heavy anvil clangs for resume downloads, crafting pops, and wooden chest creaks.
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
├── index.html              # Main semantic HTML5 document (Minecraft layout & HUD)
├── style.css               # Core Minecraft design system, voxel tokens & animations
├── script.js               # Minecraft audio synthesis, modals, theme engine & chat
├── Profile.jpeg            # Professional photographic portrait
├── avatar-minecraft.png    # Pixel art Minecraft player skin avatar
├── minecraft-day-bg.jpg    # Overworld daylight landscape panorama
├── minecraft-night-bg.jpg  # Deepslate starry night panorama with square moon
├── hero-bg.jpg             # Active hero landscape background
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
