# 🚀 Deployment Guide

## Fastest Deploy (Netlify Drop)

### Step 1: Build
```bash
npm run build
```

### Step 2: Deploy
1. Go to https://app.netlify.com/drop
2. Drag your `dist` folder onto the page
3. Done! Copy your URL

**That's it!** Your app is live with HTTPS and works as a PWA.

---

## Other Deployment Methods

### Netlify CLI (Recommended for Updates)

```bash
# Install once
npm install -g netlify-cli

# Login
netlify login

# First deploy
npm run build
netlify deploy --prod

# Future deploys (single command)
npm run build && netlify deploy --prod
```

**Add to package.json:**
```json
{
  "scripts": {
    "deploy": "npm run build && netlify deploy --prod"
  }
}
```

Then just run: `npm run deploy`

---

### Vercel (Best Performance)

```bash
# Install
npm install -g vercel

# Deploy (follow prompts)
npm run build
vercel --prod
```

**Even easier - Connect GitHub:**
1. Push code to GitHub
2. Import at https://vercel.com/new
3. Auto-deploys on every push

---

### Cloudflare Pages

```bash
# Deploy
npm run build
npx wrangler pages deploy dist --project-name=magic-8-ball
```

**Or use Dashboard:**
1. Go to https://dash.cloudflare.com
2. Pages → Create project
3. Connect Git or upload dist folder

---

### GitHub Pages

**Setup:**
```bash
# Install
npm install -D gh-pages

# Add to package.json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}

# Deploy
npm run deploy
```

**Enable in GitHub:**
1. Repo → Settings → Pages
2. Source: gh-pages branch
3. Done!

---

## Custom Domain Setup

All hosts support free custom domains:

### Netlify
1. Domain settings → Add custom domain
2. Point your DNS to Netlify
3. Automatic HTTPS in minutes

### Vercel
1. Project settings → Domains
2. Add your domain
3. Update DNS records
4. Automatic HTTPS

### Cloudflare Pages
1. Custom domains → Set up custom domain
2. Already on Cloudflare? Instant!
3. External domain? Update nameservers

---

## Environment Detection

Your app automatically detects when it's deployed and enables PWA features.

**Local:** http://localhost:5173 (PWA features limited)  
**Deployed:** https://your-app.netlify.app (Full PWA)

---

## Testing Before Deploy

Want to test the production build locally?

```bash
npm run build
npm run preview
```

Opens http://localhost:4173 with production build.

---

## Recommended Workflow

1. **First Deploy:** Use Netlify Drop for instant testing
2. **Development:** Keep iterating locally
3. **Updates:** Use Netlify CLI or connect GitHub for auto-deploys

---

## 🎯 Quick Start (5 Minutes)

```bash
# 1. Build
npm run build

# 2. Choose one:
# A) Drag dist/ to https://app.netlify.com/drop
# B) Or run: npx netlify-cli deploy --prod
# C) Or run: npx vercel --prod

# Done!
```

---

## Performance Tips

All builds are automatically optimized:
- ✅ Minified JS/CSS
- ✅ Gzipped assets
- ✅ PWA service worker
- ✅ Asset hashing for cache busting

---

## Monitoring

### Netlify
- Analytics built-in (free tier)
- Deploy logs
- Function logs

### Vercel  
- Analytics available
- Real-time logs
- Performance insights

### Cloudflare
- Web Analytics (free)
- Global traffic stats
- Performance metrics

---

## Troubleshooting

### PWA not installing?
- Make sure you're on HTTPS
- Check icons are loading (192x192 and 512x512)
- Open DevTools → Application → Manifest

### App not updating?
- Service worker caches aggressively
- Users see updates on next visit
- Force update: Clear site data in DevTools

### Shake detection not working?
- Only works on real devices
- iOS requires HTTPS
- Need motion permission

---

## 🎉 You're Ready!

Pick a host, run `npm run build`, and deploy. Your Magic Eight Ball will be live in minutes!
