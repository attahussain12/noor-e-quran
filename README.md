# Noor — Quran Companion (OFFLINE VERSION) 🌙

**Works completely offline. No internet. No API. No cost.**

---

## ✅ How it works (no internet needed)
- All 38+ Quranic Ayat are stored locally in `src/quranDB.js`
- A smart keyword-matching engine reads your problem and finds the most relevant Ayat instantly
- Covers: Anxiety, Fear, Grief, Hopelessness, Financial Stress, Loneliness, Anger, Illness, Guidance, Patience, Repentance, Trust in Allah
- Arabic text, Urdu translation, English translation — all built-in
- Read aloud feature uses your device's built-in Arabic speech (works offline on most phones)

---

## 🚀 Run locally (Chrome)

### Step 1 — Install Node.js
Download from https://nodejs.org → install LTS version → restart PC

### Step 2 — Run the app
Open terminal in the `noor-offline` folder:
```bash
npm install
npm start
```
Opens automatically at **http://localhost:3000** ✅

---

## 🌐 Host free on Vercel (so anyone can use it)

1. Create free account at https://github.com
2. Upload this folder as a new repository
3. Go to https://vercel.com → connect GitHub → deploy
4. Get a live link like `noor-quran.vercel.app`

*(Vercel hosting is also offline-capable once loaded in browser)*

---

## ➕ Want to add more Ayat?

Open `src/quranDB.js` and add a new entry:
```js
{
  id: 39,
  arabic: "Arabic text here",
  urdu: "Urdu translation",
  english: "English translation",
  reference: "Surah Name Chapter:Verse",
  tags: ["keyword1", "keyword2", "urdu-keyword"],
  reflection: "One line connecting this ayat to the person's situation"
}
```

---

## 📁 Project Structure
```
noor-offline/
├── public/index.html
├── src/
│   ├── quranDB.js     ← All Ayat + smart matching engine
│   ├── App.js         ← Full app (home + chat + components)
│   ├── App.css        ← All styles including 3-box AyatCard
│   ├── index.js
│   └── index.css
└── package.json
```

---

## 📱 Features
- 8 quick mood buttons
- Type your own situation
- 3-box AyatCard: Arabic → Urdu → English (matches the design from the screenshot)
- Save favourite Ayat (bookmark drawer)
- Read aloud in Arabic
- Language toggle: English / اردو
- Back button navigation
- Works on Chrome, Android, iPhone
- **100% offline** after first load
