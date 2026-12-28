# CapShop: React PWA + Capacitor Android (10 pages)

API: https://dummyjson.com (free, no key)

## Pages
Home, Products, Product Detail, Categories, Search, Cart, Favorites, Login, Profile, Settings

## Structure
- `src/pages/`     one file per screen
- `src/api.js`     all API calls
- `src/store.jsx`  cart, favorites, login, theme (saved with @capacitor/preferences)
- `src/App.jsx`    routes, bottom tabs, Android back button
- `vite.config.js` PWA manifest and offline caching
- `capacitor.config.json` app id and name

## 1. Install the tools
- Node.js 24 or newer (required by Capacitor 9)
- Android Studio 2026.1.1 or newer, with an Android SDK installed from SDK Manager
- Docs: https://capacitorjs.com/docs/getting-started/environment-setup

## 2. Run in the browser
    npm install
    npm run dev          # open http://localhost:5173

Demo login: emilys / emilyspass

## 3. Test the PWA
    npm run build
    npm run preview      # open http://localhost:4173

In Chrome, use "Install app" in the address bar. To test offline, browse a few
pages, then DevTools > Network > Offline and reload.
On a real phone, installing needs HTTPS: upload `dist/` to Netlify, Vercel, etc.

## 4. Build the Android app
Change `appId` in capacitor.config.json first (e.g. com.yourname.capshop).
It is hard to change later.

    npm run build
    npx cap add android     # first time only
    npx cap sync android
    npx cap open android    # opens Android Studio

In Android Studio wait for Gradle sync, choose an emulator or a phone, press Run.
For a phone: tap Build number 7 times, then enable USB debugging in Developer options.

After every code change:

    npm run build && npx cap sync android

## 5. Live reload (optional)
    npm run dev -- --host
    npx cap run android -l --host YOUR_PC_IP --port 5173
Phone and PC must be on the same Wi-Fi.

## 6. APK and Play Store
- Test APK: Build > Generate App Bundles or APKs > Generate APKs
  (menu names vary a little by Android Studio version).
  Output: android/app/build/outputs/apk/debug/
- Release: Build > Generate Signed App Bundle or APK > Android App Bundle.
  Create a keystore and back it up safely. Upload the .aab in Play Console.
- For each update, raise `versionCode` in android/app/build.gradle.

## 7. App icon and splash screen
    npm install -D @capacitor/assets
    # put a 1024x1024 image at assets/logo.png
    npx capacitor-assets generate --android

## Common problems
| Problem | Fix |
|---|---|
| CLI says Node is too old | Install Node 24+ |
| SDK location not found | Set ANDROID_HOME, or open the project once in Android Studio |
| White screen | Run `npm run build`, then `npx cap sync android` |
| Old screens still showing | Build and sync again, then re-run |
| API not loading | Check the phone's internet; inspect at chrome://inspect |

## Before a real release
This is a sample. The login token is kept in Preferences, which is not encrypted,
and there is no checkout. Use a secure storage plugin and your own backend.

## Build an APK without Android Studio
1. Create a repository on github.com.
2. Upload the project files (not node_modules or dist).
3. Check that `.github/workflows/apk.yml` is there. If not, use Add file > Create new file,
   type that path as the name, and paste the file's contents.
4. Open the Actions tab > Build APK > Run workflow.
5. When it finishes, download `capshop-debug-apk` from the run page and unzip it.
6. Copy app-debug.apk to your phone, open it, and allow installing from that source.

This is a test APK. Publishing on Play Store needs a signed app bundle (.aab).
