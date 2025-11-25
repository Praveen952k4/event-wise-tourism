# 🚀 Commands to Run Eventwise Tourism

## Current Status
✅ **Application is RUNNING** at http://localhost:3000/

---

## Start Development Server (if not running)
```powershell
cd "c:\Eventwise Tousim"
npm run dev
```

---

## Build for Production
```powershell
cd "c:\Eventwise Tousim"
npm run build
```

Output will be in the `dist` folder.

---

## Preview Production Build
```powershell
cd "c:\Eventwise Tousim"
npm run preview
```

---

## Run Linter
```powershell
cd "c:\Eventwise Tousim"
npm run lint
```

---

## Reinstall Dependencies (if needed)
```powershell
cd "c:\Eventwise Tousim"
npm install
```

---

## Clean Install (if having issues)
```powershell
cd "c:\Eventwise Tousim"
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

## Open in Browser
The app automatically opens at http://localhost:3000/ when you run `npm run dev`

Or manually visit: **http://localhost:3000/**

---

## Stop Development Server
Press `Ctrl + C` in the terminal where the server is running.

---

## Project Structure Overview
```
c:\Eventwise Tousim\
├── src/           # Source code
├── public/        # Static assets
├── dist/          # Production build (after npm run build)
├── node_modules/  # Dependencies
└── package.json   # Project configuration
```

---

## Quick Test Checklist

After starting the app:

1. ✅ Home page loads at http://localhost:3000/
2. ✅ Click "Detect Location" - browser asks for permission
3. ✅ Navigate to Events page - see all events
4. ✅ Use search and filters
5. ✅ Visit Budget page - add an expense
6. ✅ Try Chat page - ask the bot a question
7. ✅ Check Profile - update preferences

---

## Need Help?

- **README.md** - Full documentation
- **QUICKSTART.md** - Setup guide
- **PROJECT_SUMMARY.md** - Feature overview

---

## 🎉 You're All Set!

The app is running and ready to use. Start exploring! 🌍
