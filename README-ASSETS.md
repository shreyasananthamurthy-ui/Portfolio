# Asset Replacement Guide

Replace any placeholder asset below with your own production files. All paths map directly to `src/data/siteConfig.js`, `src/data/projects.js`, and `src/data/journey.js`.

1. **Transparent Portrait (`public/assets/portrait-cutout.png`)**
   - Recommended: High-res transparent PNG (e.g. `900x1200`) with background removed.
   - Update `portraitCutoutSrc` in `src/data/siteConfig.js` (or enable the existing `profile-photo.jpeg` already copied from your workspace).

2. **Resume PDF (`public/assets/Shreyas_A_Resume.pdf`)**
   - Your existing `Shreyas's Resume.pdf` has been copied here as `Shreyas_A_Resume.pdf`. Replace it whenever you update your CV.

3. **Project Screenshots (`public/assets/projects/`)**
   - `civicfix-preview.png`
   - `mine-rover-preview.png`
   - `lumisense-preview.png`
   - `smart-waste-preview.png`
   - `risklens-preview.png`
   - Update `image` in `src/data/projects.js` once added; until then, interactive schematic previews + clear placeholder indicators are rendered automatically.

4. **Hackathon & Event Photos (`public/assets/journey/`)**
   - `sih-internal.jpg`
   - `code-breaker-2.jpg`
   - `avishkar-2k26.jpg`
   - `automathon-2.jpg`
   - Update `photoPlaceholder` in `src/data/journey.js` once added.
