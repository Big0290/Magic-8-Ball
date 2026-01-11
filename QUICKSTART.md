# 🚀 Quick Start Guide

Get your Magic Eight Ball running in 3 simple steps!

## 1. Install Dependencies

```bash
npm install
```

## 2. Start Development Server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

## 3. Open in Browser

Open the URL in your browser and start asking questions!

---

## 📱 Test on Mobile

### Option 1: Local Network (Same WiFi)

1. Find your computer's IP address:
   - Mac: System Preferences → Network
   - Look for something like `192.168.1.x`

2. Start the dev server:
   ```bash
   npm run dev -- --host
   ```

3. On your phone, visit:
   ```
   http://YOUR_IP:5173
   ```

### Option 2: Deploy for Testing

Deploy to a free host to test on real devices:

**Netlify Drop**
1. Run `npm run build`
2. Visit https://app.netlify.com/drop
3. Drag the `dist` folder
4. Get instant URL

**Vercel**
```bash
npm i -g vercel
npm run build
vercel --prod
```

---

## 🎨 Better App Icons

The default icons are placeholders. Create beautiful ones:

1. Open `generate-icons.html` in any browser
2. Click "Download 192x192" and "Download 512x512"
3. Replace `public/icon-192.png` and `public/icon-512.png`
4. Rebuild: `npm run build`

---

## 🎮 How to Use

1. **Think of a yes/no question** (e.g., "Will I have a good day?")
2. **Tap the ball** or **shake your device**
3. **Wait for the magic** - ball shakes, glows, vibrates
4. **Read your fortune** - appears in the triangle window

### Controls

- 🔊 **Sound Toggle**: Top-right corner
- 📱 **Shake**: Works on mobile (may need permission)
- 👆 **Tap**: Works on all devices

---

## 🐛 Troubleshooting

### Shake doesn't work
- Only works on mobile devices with motion sensors
- iOS requires HTTPS (use deployed version)
- Grant motion permission when prompted

### No sound
- Check if sound is enabled (top-right button)
- Some browsers block autoplay - tap first
- Check device volume

### App doesn't install
- PWA install requires HTTPS
- Works on localhost for testing
- Deploy to use install feature

### Icons don't show
- Generate proper icons (see above)
- Clear browser cache
- Rebuild and redeploy

---

## 📦 Production Build

Ready to deploy?

```bash
npm run build
```

Upload the `dist` folder to any static host:
- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- Surge

---

## 🎯 Next Steps

- Customize answers in `src/lib/answers.js`
- Change colors in `src/app.css`
- Adjust animations in `src/lib/MagicBall.svelte`
- Add more particles in `src/lib/Background.svelte`

**Have fun! 🔮✨**
