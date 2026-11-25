# Lume Style Web — Personal AI Wardrobe & Occasion Stylist

Official companion web application for **Lume Style**, built with **Node.js & Next.js**.

## Pages & Features
- **Home (`/`)**: Hero showcase with Lume's luxury editorial theme (`#FAF8F5` warm cream & `#2C1E18` espresso), interactive 5-Look Studio Stage switcher with 3-Fits scores (Body Shape Fit, 12-Season Color Harmony, Torso Balance THR) and Google Lens visual shopping links, 4-step biometric & AI workflow, core features grid, and interactive Contact section.
- **About (`/about`)**: Detailed overview of the 3-Fits scientific framework, 12 psychology-backed Style Visions, hybrid on-device (`Qwen 3.5 4B GGUF`) & Apple Private Cloud Compute (`FoundationModels`) architecture, and Lume Developers.
- **Privacy Policy (`/privacy`)**: Sticky table of contents covering account-free local-first design, Camera & Vision biometric scan processing, Photo Library access, on-device AI & Apple Private Cloud Compute, user-consented Google Lens visual search, and local SwiftData persistence.
- **Contact (`/contact` & Footer)**: Direct contact details in the footer on every page plus an interactive contact form with deferred `:user-invalid` validation and `/api/contact` endpoint.
- **Responsive & Bilingual**: Optimized for mobile phones (320px+ viewports, 44×44px coarse pointer touch targets, slide-out mobile drawer, safe-area insets) and laptops/desktops, with **EN / ID** language switching and **Light / Dark** mode.

## Running Locally (Laptop & Mobile on Same Wi-Fi)

```bash
# Development server (bound to 0.0.0.0:3000 for laptop & mobile LAN access)
npm run dev

# Or run via custom Node.js HTTP server entrypoint
npm run server
```
