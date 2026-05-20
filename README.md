# Rbirdone Technologies - Official Website

The official website for **Rbirdone Technologies Private Limited** — an Indian technology company building India's first global messaging platforms.

🌐 **Live at:** [www.rbirdone.com](https://www.rbirdone.com)

## Our Products

- **[ChatApp+](https://www.chatapplus.com)** — Pure messaging app, live on Google Play Store
- **[ChatAway+](https://www.chatawayplus.com)** — Messaging with travel features

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** TailwindCSS
- **Icons:** Lucide React
- **Language:** TypeScript
- **Deployment:** Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Next.js and deploys
5. Connect your custom domain (rbirdone.com) in Vercel settings

## Connect Custom Domain (Namecheap → Vercel)

1. In Vercel dashboard → Project Settings → Domains → Add `rbirdone.com`
2. In Namecheap → Domain List → Manage → Advanced DNS
3. Add these records:
   - **A Record:** Host `@`, Value `76.76.21.21`
   - **CNAME Record:** Host `www`, Value `cname.vercel-dns.com`
4. Wait for DNS propagation (up to 48 hours)

---

**Made with ❤️ in India** | Rbirdone Technologies Private Limited
