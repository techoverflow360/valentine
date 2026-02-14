# 🚀 QUICK START GUIDE

## Run the Website NOW

```bash
cd /Users/naykumar/Documents/Learning/Projects/Valentine
npm run dev
```

Open: **http://localhost:3000** 🎉

---

## 🎯 3-Minute Customization

### 1️⃣ Change Your Name (30 seconds)
Search for "Nayan" in these files and replace:
- `src/components/LoveLetter.jsx` (signature)
- Any other files mentioning "Nayan"

### 2️⃣ Update Countdown Date (30 seconds)
**File:** `src/components/CountdownTimer.jsx`
```javascript
const specialDate = new Date(2026, 1, 14, 20, 0, 0)
//                           Year, Month(0-11), Day, Hour, Min, Sec
```

### 3️⃣ Edit Love Letter (2 minutes)
**File:** `src/components/LoveLetter.jsx`
```javascript
const letterText = `My Dearest Love,
// Write your own message here!
`
```

---

## 💡 Key Features to Show

1. **Hover over "Let me think"** button → It runs away! 😄
2. **Swipe the photo gallery** → Beautiful 3D effect
3. **Watch the letter** → Typewriter animation
4. **See the countdown** → Timer to your special day

---

## 🎨 Quick Customizations

### Add Photos
**File:** `src/components/LoveGallery.jsx`
```javascript
// Replace emoji with image URLs
image: '/path/to/photo.jpg'
```

### Add Music
1. Add file: `public/romantic-music.mp3`
2. **File:** `src/components/MusicToggle.jsx`
3. Uncomment line 19

---

## 🌐 Share Online (Optional)

### Deploy to Netlify (2 minutes)
```bash
npm run build
```
1. Go to [netlify.com](https://netlify.com)
2. Drag `dist` folder
3. Share the link! 🎉

---

## 📱 Test on Mobile

1. Find your local IP:
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```
2. Open on phone: `http://YOUR_IP:3000`

---

## ✨ Features Overview

| Feature | Status |
|---------|--------|
| Cinematic Intro | ✅ Ready |
| Proposal Modal | ✅ Ready |
| Escaping Button | ✅ Ready |
| Photo Gallery | ✅ Ready (add photos) |
| Love Letter | ✅ Ready (edit text) |
| Countdown Timer | ✅ Ready |
| Background Music | ⚠️ Add music file |
| Confetti Effect | ✅ Ready |
| Floating Hearts | ✅ Ready |
| Responsive Design | ✅ Ready |

---

## 🎬 Experience Flow

1. Dark screen appears (2 sec)
2. "Some stories are written in the stars..." (4 sec)
3. Proposal modal pops up
4. Try clicking buttons!
5. "She Said YES!" celebration
6. Scroll through memories
7. Read the love letter
8. See countdown timer
9. Final romantic message

---

## 🔥 Pro Tips

✅ Test everything before showing
✅ Dim the lights for atmosphere
✅ Have music ready to play
✅ Practice the flow once
✅ Screenshot or record her reaction!

---

## 💖 You're All Set!

The website is **100% ready** to use. Just customize the text and photos, and you're good to go!

**GOOD LUCK! 💍✨**
