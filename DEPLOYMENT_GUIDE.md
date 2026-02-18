# Deployment Guide

Complete guide to deploying your portfolio to production and maintaining it.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel:**
- Built by Next.js creators
- Zero configuration
- Automatic HTTPS
- Global CDN
- Preview deployments
- Built-in analytics
- Free tier generous

### Option 2: Netlify

**Why Netlify:**
- Good alternative to Vercel
- Similar features
- Easy setup
- Good free tier

### Option 3: Self-Hosted (VPS)

**Why Self-Host:**
- Full control
- Cost-effective at scale
- Good for learning

## 📦 Pre-Deployment Checklist

Before deploying, make sure you've completed:

- [ ] Updated all personal information
- [ ] Replaced placeholder content
- [ ] Added real case studies
- [ ] Updated contact email
- [ ] Fixed all social links
- [ ] Tested on mobile devices
- [ ] Checked console for errors
- [ ] Optimized all images
- [ ] Tested contact form
- [ ] Reviewed all copy for typos
- [ ] Built locally without errors: `npm run build`
- [ ] Tested production build: `npm run start`

## 🟢 Deploying to Vercel (Step-by-Step)

### Step 1: Prepare Your Code

```bash
# Make sure everything is saved
git add .
git commit -m "Ready for deployment"
```

### Step 2: Push to GitHub

If you haven't already:

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create repo on GitHub, then:
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

**Option A: Via Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your repository
5. Vercel auto-detects Next.js:
   - Framework Preset: Next.js ✓
   - Root Directory: `./` ✓
   - Build Command: `next build` ✓
   - Output Directory: `.next` ✓
6. Click "Deploy"
7. Wait 2-3 minutes
8. Your site is live! 🎉

**Option B: Via Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# For production
vercel --prod
```

### Step 4: Configure Custom Domain

**If you have a domain:**

1. In Vercel project → Settings → Domains
2. Add your domain: `yourdomain.com`
3. Vercel provides DNS instructions
4. Go to your domain registrar (Namecheap, GoDaddy, etc.)
5. Add DNS records:
   - Type: `A` Record
   - Name: `@`
   - Value: `76.76.21.21`
   
   AND
   
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

6. Wait 24-48 hours for DNS propagation
7. Vercel automatically sets up HTTPS

**Popular Domain Registrars:**
- [Namecheap](https://www.namecheap.com) - ~$10/year
- [Google Domains](https://domains.google) - ~$12/year
- [Cloudflare](https://www.cloudflare.com/products/registrar/) - At cost pricing

## 🔧 Environment Variables

If you add API keys or secrets:

### Local Development:

Create `.env.local`:
```bash
# .env.local (never commit this!)
NEXT_PUBLIC_API_KEY=your_key_here
RESEND_API_KEY=your_resend_key
```

### Vercel Production:

1. Go to Vercel project → Settings → Environment Variables
2. Add each variable:
   - Key: `RESEND_API_KEY`
   - Value: `re_xxxxx`
   - Environment: Production, Preview, Development
3. Redeploy for changes to take effect

**Important:** Variables starting with `NEXT_PUBLIC_` are exposed to the browser.

## 📊 Post-Deployment Setup

### 1. Verify Deployment

- [ ] Visit your live site
- [ ] Test all pages load correctly
- [ ] Check mobile responsiveness
- [ ] Test navigation menu
- [ ] Submit contact form
- [ ] Verify all links work
- [ ] Check console for errors
- [ ] Test on different browsers

### 2. Set Up Analytics

**Vercel Analytics (Easiest):**

```bash
npm install @vercel/analytics
```

```typescript
// src/app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

Redeploy and analytics will start tracking automatically.

**Google Analytics (Free):**

1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
4. Install package:
   ```bash
   npm install @next/third-parties
   ```
5. Add to layout:
   ```typescript
   import { GoogleAnalytics } from '@next/third-parties/google'
   
   export default function RootLayout({ children }) {
     return (
       <html>
         <body>
           {children}
           <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
         </body>
       </html>
     )
   }
   ```

### 3. Set Up Speed Insights

```bash
npm install @vercel/speed-insights
```

```typescript
// src/app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### 4. Submit to Search Engines

See [SEO_GUIDE.md](./SEO_GUIDE.md) for full instructions.

**Quick version:**

1. **Google Search Console:**
   - Add property
   - Verify with HTML file or meta tag
   - Submit sitemap: `https://yourdomain.com/sitemap.xml`

2. **Bing Webmaster:**
   - Import from Google Search Console
   - Or manually add site

### 5. Set Up Monitoring

**Vercel Monitoring (Included):**
- Automatically monitors uptime
- Alerts on errors
- Tracks performance

**Additional Tools:**
- [UptimeRobot](https://uptimerobot.com) - Free uptime monitoring
- [StatusCake](https://www.statuscake.com) - Uptime + performance
- [Sentry](https://sentry.io) - Error tracking (free tier)

## 🔄 Continuous Deployment

With Vercel connected to GitHub, every push triggers a deployment:

```bash
# Make changes
git add .
git commit -m "Update services page"
git push

# Vercel automatically:
# 1. Detects push
# 2. Builds your site
# 3. Runs tests
# 4. Deploys if successful
# 5. Sends you notification
```

**Preview Deployments:**
- Every branch gets a preview URL
- Test changes before merging to main
- Share with clients for feedback

## 🔐 Security Best Practices

### 1. Environment Variables
- Never commit `.env.local` to git
- Use different keys for dev/prod
- Rotate keys regularly

### 2. Dependencies
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Update dependencies monthly
npm update
```

### 3. Rate Limiting

For contact form, add rate limiting (production):

```bash
npm install @upstash/ratelimit @upstash/redis
```

### 4. CORS & CSP

Next.js handles most security headers. To customize:

```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
}
```

## 🐛 Troubleshooting Common Issues

### Build Fails on Vercel

**Check:**
1. Does `npm run build` work locally?
2. All dependencies in `package.json`?
3. No TypeScript errors?
4. Environment variables set?

**Fix:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Try build
npm run build
```

### Images Not Loading

**Vercel Image Optimization:**

Next.js Image component works automatically on Vercel. If external images:

```typescript
// next.config.ts
const nextConfig = {
  images: {
    domains: ['yourdomain.com', 'images.unsplash.com'],
  },
}
```

### Environment Variables Not Working

- Redeploy after adding variables
- Check variable names (typos?)
- `NEXT_PUBLIC_` prefix for client-side
- Clear cache and hard refresh

### Slow Performance

1. Check Vercel Analytics
2. Test at [PageSpeed Insights](https://pagespeed.web.dev)
3. Optimize images (use WebP, proper sizing)
4. Remove unused dependencies
5. Check Framer Motion animations (can be heavy)

## 📈 Monitoring After Launch

### Week 1 Checklist:

- [ ] Verify all pages indexed (Google Search Console)
- [ ] Check for 404 errors
- [ ] Monitor site speed
- [ ] Review analytics data
- [ ] Test on multiple devices
- [ ] Check email notifications working
- [ ] Verify forms submitting correctly

### Monthly Checklist:

- [ ] Review analytics
- [ ] Check search rankings
- [ ] Update dependencies
- [ ] Backup data (if using DB)
- [ ] Review error logs
- [ ] Test all functionality
- [ ] Update content if needed

### Quarterly Checklist:

- [ ] Major dependency updates
- [ ] SEO audit
- [ ] Performance review
- [ ] Security audit
- [ ] Content refresh
- [ ] A/B test changes

## 💡 Optimization Tips

### 1. Performance Budget

Set targets:
- Time to Interactive: < 3s
- First Contentful Paint: < 1.8s
- Lighthouse Score: 90+

### 2. Asset Optimization

```bash
# Install Sharp for image optimization
npm install sharp

# Vercel does this automatically
```

### 3. Code Splitting

```typescript
// Use dynamic imports for heavy components
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
})
```

### 4. Caching Strategy

Vercel automatically caches:
- Static pages indefinitely
- Server components appropriately
- Images optimized and cached

To customize:

```typescript
// app/page.tsx
export const revalidate = 3600 // Revalidate every hour
```

## 🔄 Making Updates

### Small Changes:
```bash
# Edit files
git add .
git commit -m "Fix typo on about page"
git push
# Auto-deploys to production
```

### Major Changes:
```bash
# Create feature branch
git checkout -b feature/new-blog

# Make changes
git add .
git commit -m "Add blog section"
git push origin feature/new-blog

# Vercel creates preview deployment
# Test at: your-repo-git-feature-new-blog-yourusername.vercel.app

# When ready, merge to main
git checkout main
git merge feature/new-blog
git push
# Deploys to production
```

## 📞 Support Resources

**Vercel:**
- Docs: [vercel.com/docs](https://vercel.com/docs)
- Support: [vercel.com/support](https://vercel.com/support)
- Community: [github.com/vercel/next.js/discussions](https://github.com/vercel/next.js/discussions)

**Next.js:**
- Docs: [nextjs.org/docs](https://nextjs.org/docs)
- Discord: [nextjs.org/discord](https://nextjs.org/discord)

## ✅ Success Checklist

Your portfolio is successfully deployed when:

- [ ] ✅ Site loads on your domain
- [ ] ✅ All pages accessible
- [ ] ✅ Mobile responsive
- [ ] ✅ Fast load times (<3s)
- [ ] ✅ No console errors
- [ ] ✅ Contact form works
- [ ] ✅ Analytics tracking
- [ ] ✅ Indexed by Google
- [ ] ✅ HTTPS enabled
- [ ] ✅ Social sharing works
- [ ] ✅ No broken links

---

**Congratulations! Your portfolio is live! 🎉**

Now focus on driving traffic and getting clients!
