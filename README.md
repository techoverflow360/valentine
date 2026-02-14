# 💍 Valentine's Day Proposal Website 💕

A magical, cinematic, and deeply romantic proposal website built with React, featuring stunning animations, interactive elements, and a beautiful love story experience.

## ✨ Features

### 🎬 Cinematic Entry
- Dark intro with heartbeat animation
- Glowing text reveal with particle effects
- Smooth fade transitions
- Cursor glow trail effect

### 💍 Interactive Proposal Modal
- Beautiful glassmorphism design
- "Yes" and "Let me think" buttons
- Playful escaping button that moves away when hovered
- After 3 attempts, the button changes to "Okay fine, Yes!"
- Confetti explosion on acceptance

### 📸 Love Story Gallery
- Swipeable carousel with 3D coverflow effect
- Glassmorphism cards with hover effects
- Timeline of memories below
- Smooth auto-scroll animation
- Add your own photos and memories!

### 💌 Love Letter Section
- Typewriter animation effect
- Falling rose petals background
- Paper texture with golden border
- Blinking cursor effect
- Handwritten font styling

### ⏳ Countdown Timer
- Animated countdown to your special date
- Heartbeat pulse animation
- Glowing numbers with beautiful styling
- Floating hearts background

### 🎵 Music Toggle
- Background romantic music control
- Rotating icon animation when playing
- Pulsing ring effect

### 🎨 Beautiful Animations
- Floating hearts throughout
- Sparkle cursor effect
- Scroll-triggered animations
- Parallax effects
- Smooth transitions everywhere
- Responsive on all devices

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your system

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd /Users/naykumar/Documents/Learning/Projects/Valentine
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The site will automatically open at `http://localhost:3000`

## 🎨 Customization

### Change the Love Letter Text
Edit [src/components/LoveLetter.jsx](src/components/LoveLetter.jsx) and modify the `letterText` variable.

### Add Your Own Photos
Edit [src/components/LoveGallery.jsx](src/components/LoveGallery.jsx) and update the `memories` array:
```javascript
const memories = [
  {
    id: 1,
    title: 'Your Special Moment',
    caption: 'Description',
    // Add actual image URLs or imports
  },
  // Add more memories...
]
```

### Change the Countdown Date
Edit [src/components/CountdownTimer.jsx](src/components/CountdownTimer.jsx):
```javascript
const specialDate = new Date(2026, 1, 14, 20, 0, 0) // Year, Month (0-11), Day, Hour, Minute, Second
```

### Add Background Music
1. Add your romantic music file to the `public` folder (e.g., `romantic-music.mp3`)
2. Edit [src/components/MusicToggle.jsx](src/components/MusicToggle.jsx):
   ```javascript
   audioRef.current.src = '/romantic-music.mp3'
   ```

## 🎨 Color Palette

- **Deep Rose:** `#ff4d6d`
- **Blush Pink:** `#ff8fa3`
- **Soft Pink:** `#ffc2d1`
- **Lavender:** `#cdb4db`
- **Gold:** `#ffd166`

## 📦 Built With

- **React** - UI Framework
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Swiper** - Carousel
- **React Confetti** - Confetti effect
- **TailwindCSS** - Styling
- **React Icons** - Icons

## 🌟 Features to Try

1. **Watch the Cinematic Entry** - Dark screen with glowing text and heartbeat effect
2. **Try the Proposal Modal** - Hover over "Let me think" button and watch it escape!
3. **Scroll Through Memories** - Swipe the 3D gallery carousel
4. **Read the Letter** - Watch the typewriter animation reveal your love letter
5. **See the Countdown** - Animated timer counting down to your special day
6. **Toggle Music** - Click the music button in the top-right corner

## 📱 Responsive Design

This website is fully responsive and looks beautiful on:
- 📱 Mobile devices
- 💻 Tablets
- 🖥️ Desktop computers

## 🎯 Tips for the Perfect Proposal

1. **Customize Everything** - Add your personal touches, photos, and messages
2. **Test First** - Make sure everything works before the big moment
3. **Set the Mood** - Dim the lights, play romantic music
4. **Share the Link** - Send it to your special someone or show it to them in person
5. **Have Fun!** - This is a special moment, enjoy every second!

## 💖 Made with Love

This project was created to help you make your proposal unforgettable. Every animation, every color, every transition was designed with love in mind.

**Good luck with your proposal! 💍✨**

---

## 📝 Project Structure

```
Valentine/
├── src/
│   ├── components/
│   │   ├── CinematicEntry.jsx     # Opening scene
│   │   ├── ProposalModal.jsx      # Proposal question
│   │   ├── LoveGallery.jsx        # Photo gallery
│   │   ├── LoveLetter.jsx         # Love letter
│   │   ├── CountdownTimer.jsx     # Timer
│   │   ├── FloatingHearts.jsx     # Background hearts
│   │   ├── CursorGlow.jsx         # Cursor effect
│   │   └── MusicToggle.jsx        # Music control
│   ├── App.jsx                    # Main app
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── public/                        # Static assets
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── tailwind.config.js             # Tailwind config
└── vite.config.js                 # Vite config
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## ❤️ Enjoy Your Special Moment!

Remember: The best proposals come from the heart. This website is just a beautiful canvas for your love story. Make it yours, add your personal touches, and create a moment you'll both remember forever.

**Happy Valentine's Day! 💕**
