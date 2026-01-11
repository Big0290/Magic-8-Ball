# 🔧 Netlify Deployment Troubleshooting

## Common Issues & Fixes

### Issue 1: Blank White Page

**Symptoms:** Page loads but shows nothing

**Check:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors

**Common causes:**
- JavaScript errors
- Missing files
- CORS issues

**Fix:**
```bash
# Rebuild and redeploy
npm run build

# Test locally first
npm run preview
# If it works at localhost:4173, the build is fine

# Then redeploy to Netlify
```

---

### Issue 2: 404 Errors for Assets

**Symptoms:** Console shows "Failed to load resource: 404"

**Fix:** Make sure `netlify.toml` is in your project root and deployed.

**Check your Netlify deploy log** for these files being uploaded:
- index.html
- assets/ folder
- icon-192.png
- icon-512.png
- manifest.webmanifest

---

### Issue 3: Page Loads Then Crashes

**Symptoms:** You see the page briefly, then it goes blank

**Likely cause:** PWA Service Worker issue

**Fix:**
```bash
# In your browser on the deployed site:
# 1. Open DevTools (F12)
# 2. Go to Application tab
# 3. Click "Service Workers"
# 4. Click "Unregister"
# 5. Hard refresh (Cmd+Shift+R or Ctrl+Shift+R)
```

---

### Issue 4: "Loading..." Forever

**Symptoms:** Page shows loading state but never finishes

**Check:**
1. Network tab in DevTools
2. Look for failed requests
3. Check if main JS bundle loaded

**Fix:**
```bash
# Clear cache and rebuild
rm -rf dist node_modules/.vite
npm install
npm run build
```

---

## 🔍 Debug Steps

### Step 1: Test Local Build
```bash
npm run build
npm run preview
```

Visit http://localhost:4173

✅ **Works?** → Problem is with deployment
❌ **Doesn't work?** → Problem is with build

---

### Step 2: Check Netlify Deploy Log

Go to your Netlify site → **Deploys** → Click latest deploy

Look for:
```
✓ Built successfully
✓ Published directory: dist
✓ [number] files uploaded
```

---

### Step 3: Check Deployed Files

Visit: `https://your-site.netlify.app/index.html`

Then try: `https://your-site.netlify.app/manifest.webmanifest`

All should load without 404.

---

### Step 4: Browser Console

On your deployed site:
1. Press F12
2. Console tab
3. Screenshot any errors
4. Network tab → check failed requests

---

## 🚨 Emergency Fix: Minimal Build

If nothing works, try a minimal version:

```bash
# Temporarily remove PWA plugin
```

Edit `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()]
})
```

```bash
npm run build
# Deploy this minimal build
```

If this works, the issue is with the PWA plugin. Add it back gradually.

---

## 📝 What to Check When Nothing Loads

1. **Browser Console Errors?**
   - JS errors → code issue
   - 404 errors → missing files
   - CORS errors → configuration issue

2. **Network Tab Shows Failed Requests?**
   - Check which files are 404
   - Verify they exist in dist/

3. **Netlify Deploy Log Shows Errors?**
   - Read the full log
   - Check for build failures

4. **Does `npm run preview` Work Locally?**
   - Yes → deployment configuration issue
   - No → build issue

---

## 💡 Most Likely Issue

Based on your setup, if the page doesn't load at all, it's probably one of:

1. **Service Worker blocking** (most common)
   - Clear site data in DevTools
   - Unregister service worker
   - Hard refresh

2. **Wrong publish directory**
   - Should be `dist` not `dist/`
   - Check Netlify build settings

3. **Base path issue**
   - Make sure `base` is not set in vite.config.js
   - Or is set to `/`

---

## 🆘 Still Not Working?

Share with me:
1. Your Netlify URL
2. Screenshot of browser console (F12 → Console)
3. Screenshot of Network tab showing failed requests
4. Copy of Netlify deploy log

I'll help you fix it!
