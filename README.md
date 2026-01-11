# 🔮 Magic Eight Ball PWA

A delightful, mystical Progressive Web App built with Svelte 5 that simulates the classic Magic Eight Ball fortune-telling toy.

## ✨ Features

- **Tactile Interactions**: Smooth spring-based animations with haptic feedback
- **Sound Design**: Web Audio API-generated mystical sounds
- **Shake Detection**: Device motion API support for physical shake gestures
- **Beautiful Design**: Cosmic theme with animated particles and glowing effects
- **Offline-First**: Full PWA support with service worker
- **No Dependencies**: Pure client-side, no backend required

## 🎯 User Experience

1. Think of a yes/no question
2. Tap the ball or shake your device
3. Watch the ball shake with glowing effects
4. Feel the haptic feedback
5. Hear the mystical sound
6. Receive your fortune

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Generating App Icons

Placeholder icons are included, but for the best experience:

1. Open `generate-icons.html` in a browser
2. Click the download buttons for 192x192 and 512x512 icons
3. Move the downloaded files to the `public` directory

## 📱 Installing as PWA

### Desktop (Chrome/Edge)
1. Click the install icon in the address bar
2. Click "Install"

### iOS (Safari)
1. Tap the Share button
2. Tap "Add to Home Screen"

### Android (Chrome)
1. Tap the menu (⋮)
2. Tap "Add to Home Screen"

## 🎮 Controls

- **Tap/Click**: Activate the Magic Eight Ball
- **Shake**: Physical device shake (mobile only, requires permission)
- **Sound Toggle**: Top-right button to mute/unmute

## 🏗️ Project Structure

```
src/
├── lib/
│   ├── answers.js         # Fortune answers and selection logic
│   ├── audio.js          # Web Audio API sound generation
│   ├── haptics.js        # Vibration API haptic feedback
│   ├── store.js          # Svelte stores for state management
│   ├── MagicBall.svelte  # Main ball component with animations
│   ├── Background.svelte # Cosmic background with particles
│   └── SoundToggle.svelte # Sound mute/unmute control
├── App.svelte            # Root component
├── app.css              # Global styles
└── main.js              # App entry point
```

## 🎨 Design Principles

- **Polish First**: Every interaction is animated and feels alive
- **Tactile**: Haptics, sound, and visual feedback on every action
- **Magical**: Glowing effects, particles, and smooth physics
- **Accessible**: Proper ARIA labels and keyboard support
- **Performant**: Spring physics run at 60fps

## 🛠️ Technologies

- **Svelte 5**: Latest reactive framework with runes
- **Vite**: Fast build tool and dev server
- **Web Audio API**: Procedural sound generation
- **Vibration API**: Haptic feedback
- **Device Motion API**: Shake detection
- **Vite PWA Plugin**: Service worker and manifest generation

## 📝 Customization

### Adding New Answers

Edit `src/lib/answers.js` and add to the appropriate category:

```javascript
positive: ['Your new answer'],
neutral: ['Another neutral answer'],
negative: ['A negative response']
```

### Changing Colors

Main theme colors in `src/app.css`:
- Primary: `#6366f1` (indigo)
- Secondary: `#8b5cf6` (purple)
- Background: `#0f0520` (deep blue-black)

### Adjusting Animations

Modify spring physics in `src/lib/MagicBall.svelte`:

```javascript
const rotation = spring({ x: 0, y: 0 }, { 
  stiffness: 0.1,  // Lower = more fluid
  damping: 0.3     // Lower = more bouncy
});
```

## 🌐 Browser Support

- ✅ Chrome/Edge (desktop & mobile)
- ✅ Safari (desktop & iOS)
- ✅ Firefox (desktop & mobile)
- ⚠️ Haptics: Mobile devices only
- ⚠️ Shake detection: Requires HTTPS and permission

## 📄 License

MIT - Feel free to use this for any purpose!

## 🤝 Contributing

This is a standalone project, but improvements are welcome. Focus areas:
- Additional sound effects
- More particle effects
- Answer history
- Custom question input
- Animation improvements

---

**Made with ✨ magic and Svelte 5**
