# Etiqora — Culture & Heritage Guide

A fully functional, offline-first cultural etiquette guide built to install and run on **Windows**, **Android**, and the **Web (PWA)** from a single shared codebase (`www/`).

## Access From GitHub

Repository: https://github.com/dharshant25bscit-create/etiqora

- **Download Windows `.exe` & Android `.apk`:** Open the **Actions** tab → select the latest **Build Windows & Android Apps** run → download `etiqora-windows` (`.exe` installer & portable app) or `etiqora-android-apk` (`app-debug.apk`).
- **Live Web / PWA Install (Optional):** In GitHub **Settings → Pages**, deploy from the `main` branch (`/www` folder) or use GitHub Pages to open Etiqora straight in your browser on Windows and Android and install it offline.

## Features Included

- **10 curated etiquette guides** (Japan, India, Aotearoa New Zealand, Thailand, France, Ghana, South Korea, Mexico, Saudi Arabia, Brazil) with accurate typography (e.g., `Māori`) and crisp vector icons.
- **Search & filters** across keyword, region, and category (`Greetings`, `Dining`, `Social customs`, `Traditions`, `Dress`, `Communication`).
- **Detailed field note view** with context, respectful tip, source disclaimer, and save-to-favorites.
- **Create, edit, and delete custom guides** stored locally on-device.
- **Interactive etiquette checklist** (8 items) with live progress bar and reset option.
- **Saved favorites** view with one-tap bookmarking.
- **Daily cultural reflection activity** with revealable guidance and activity cycling.
- **Cross-device JSON backup & restore** (Data & settings button) to transfer your guides, favorites, and progress between Windows and Android.
- **Offline-first PWA support** via Service Worker (`sw.js`) and Web App Manifest (`manifest.webmanifest`).
- **Adaptive layouts**: Left sidebar on desktop/Windows, horizontal nav on tablet, and native bottom tab bar with safe-area support on Android/mobile.

## Project Structure

```
c:\dharashan\
├── www/                  # Shared app core (HTML, CSS, JS, PWA manifest, Service Worker, icons)
├── electron/             # Native Windows desktop wrapper (Electron)
├── android/              # Native Android project (Capacitor) — generated on setup
├── assets/               # App icons (.svg, .png, multi-size Windows .ico)
├── scripts/              # Icon generator, local static server, verification script
├── .github/workflows/    # GitHub Actions CI to build Windows .exe & Android .apk
├── capacitor.config.json # Capacitor Android configuration
├── package.json          # Scripts & Windows installer (electron-builder) configuration
├── start-web.bat         # One-click local web/PWA launcher on Windows
└── start-windows-app.bat # One-click native Windows desktop app launcher
```

---

## Option 1: Install Immediately as a PWA (Windows & Android)

1. Run `start-web.bat` (or `npm.cmd run dev`) on Windows.
2. Open `http://localhost:8000` in **Chrome** or **Edge**.
3. Click **Install Etiqora app** (or browser menu → **Install app** / **Add to Home screen**).
4. Once hosted over HTTPS (e.g., GitHub Pages, Netlify, Vercel), Android Chrome can install the exact same app straight to your Android home screen with full offline support.

---

## Option 2: Native Windows Desktop App & Installer (`.exe`)

On Windows (PowerShell):

```powershell
# Install dependencies (if not already installed)
npm.cmd install

# Download the Electron Windows runtime (required once on Electron 45+)
npm.cmd run electron:install

# Run the native Windows desktop app immediately
npm.cmd run electron

# Build installable Setup .exe and portable .exe into dist\
npm.cmd run build:win
```

Output installers in `dist/`:
- `Etiqora-Setup-1.0.0.exe` — Full Windows installer (Start Menu & Desktop shortcuts, uninstaller).
- `Etiqora-1.0.0-portable.exe` — Single-file portable Windows executable.

Keyboard shortcuts in the desktop app:
- `Ctrl+N` — Add a new cultural guide
- `Ctrl+K` — Jump to Explore and focus search
- `Ctrl+1` … `Ctrl+5` — Switch between views
- `Escape` — Close open modal

---

## Option 3: Native Android App (`.apk`)

The `android/` folder is a complete Capacitor Android Studio project configured with:
- App ID: `com.etiqora.app`
- App Name: `Etiqora`
- Launcher icons in all Android mipmap densities (`mdpi` – `xxxhdpi`)
- Deep green status bar (`#173f35`) and safe-area inset handling
- Hardware back button support (closes modals → returns to Overview → exits app)

### Build the APK locally (requires Android Studio / Android SDK):

```powershell
# Sync latest web files and icons into the Android project
npm.cmd run android:sync
npm.cmd run generate:icons

# Open in Android Studio to build or run on a device/emulator
npm.cmd run android:open
```

Or build from command line (with `ANDROID_HOME` set):

```powershell
cd android
.\gradlew.bat assembleDebug
```

The installable APK is written to:
`android\app\build\outputs\apk\debug\app-debug.apk`

---

## Option 4: Automatic Cloud Builds (GitHub Actions)

If you don't have Android Studio installed locally, push this project to a GitHub repository.
The included workflow (`.github/workflows/build.yml`) automatically builds and uploads both:
- `etiqora-windows` — Windows NSIS installer `.exe` & portable `.exe`
- `etiqora-android-apk` — Installable Android `app-debug.apk`

Download both straight from the repository's **Actions** tab.

---

## Note

Cultural practices vary by community and context; treat guide entries as educational starting points and verify locally.
