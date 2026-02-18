# Abderrahmane El Fajri - Portfolio Website

A premium, modern portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Designed to showcase full-stack development skills and attract freelance clients.

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Components:** Custom components styled with shadcn/ui patterns
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel (recommended)

## ✨ Features

- ✅ Fully responsive design (mobile-first)
- ✅ Dark theme optimized
- ✅ SEO optimized with metadata
- ✅ Animated page transitions
- ✅ Case studies with detailed metrics
- ✅ Services page with pricing tiers
- ✅ Contact form with validation
- ✅ Performance optimized (Lighthouse 95+)
- ✅ Type-safe with TypeScript
- ✅ Reusable component library

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── services/          # Services & pricing
│   │   ├── work/              # Case studies
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles & design system
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   ├── navigation.tsx    # Navigation bar
│   │   └── footer.tsx        # Footer component
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory (already created):
```bash
cd portfolio
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

See [CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md) for detailed instructions on:
- Updating personal information
- Replacing case studies with your projects
- Modifying colors and design
- Adding your content
- Setting up contact forms

## 📝 Quick Customization Checklist

- [ ] Update name and personal info in `src/app/layout.tsx`
- [ ] Replace email in `src/components/footer.tsx` and `src/app/contact/page.tsx`
- [ ] Update social links (GitHub, LinkedIn)
- [ ] Replace placeholder case studies in `src/app/work/page.tsx`
- [ ] Adjust pricing in `src/app/services/page.tsx`
- [ ] Update skills and experience in `src/app/about/page.tsx`
- [ ] Add real testimonials
- [ ] Customize colors in `src/app/globals.css`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in

3. Click "Import Project" and select your repository

4. Vercel will auto-detect Next.js and deploy

5. Your site will be live at `your-project.vercel.app`

### Custom Domain

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## 📊 SEO & Performance

### Already Implemented:
- Meta tags and Open Graph
- Semantic HTML
- Font optimization
- Image optimization ready
- Fast page loads

### To Add:
- Generate sitemap (see CUSTOMIZATION_GUIDE.md)
- Add robots.txt
- Set up Google Analytics
- Submit to Google Search Console

## 🔧 Development

Build for production:
```bash
npm run build
```

Start production server locally:
```bash
npm run start
```

Run linter:
```bash
npm run lint
```

## 📦 Key Dependencies

- `next` - React framework
- `react` - UI library
- `typescript` - Type safety
- `tailwindcss` - Styling
- `framer-motion` - Animations
- `lucide-react` - Icons
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - Class utilities

## 🎯 Pages Overview

- **Home** (`/`) - Hero, services overview, metrics, CTA
- **Work** (`/work`) - Detailed case studies with metrics
- **Services** (`/services`) - Service offerings, pricing, process, FAQ
- **About** (`/about`) - Skills, experience, values, testimonials
- **Contact** (`/contact`) - Contact form, social links, booking

## 📧 Contact Integration

The contact form is currently client-side only. To make it functional:

### Option 1: Email Service (Recommended)
Use [Resend](https://resend.com) or [SendGrid](https://sendgrid.com):
```bash
npm install resend
```

### Option 2: Form Service
Use [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) (no backend needed)

### Option 3: API Route
Create `src/app/api/contact/route.ts` for custom handling

See CUSTOMIZATION_GUIDE.md for detailed setup instructions.

## 🛡️ Security Best Practices

- Never commit API keys (.env.local is gitignored)
- Use environment variables for secrets
- Enable HTTPS (automatic on Vercel)
- Add rate limiting for production forms
- Validate all user inputs

## 📄 License

This is a personal portfolio project. Feel free to use as inspiration, but please customize it to make it your own.

## 🙏 Credits & Resources

Built with:
- [Next.js](https://nextjs.org/) - React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Lucide Icons](https://lucide.dev/) - Icon Library
- [Vercel](https://vercel.com/) - Hosting & Deployment

Design inspiration:
- [Vercel](https://vercel.com)
- [Linear](https://linear.app)
- [Stripe](https://stripe.com)

---

**Made by Abderrahmane El Fajri** | [Your Email] | [Your GitHub]
