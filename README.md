# SignalDock - SaaS Demo Website

A sample SaaS website demonstrating a calm, product-like UI with interactive features. Built with Next.js, Tailwind CSS, and shadcn/ui.

## Features

- **Calm, product-like UI** - Not a marketing brochure, but a functional SaaS interface
- **Multi-step guided flow** - Progressive questions with real-time recommendations
- **Usage-based pricing** - Interactive slider with live price calculations
- **Clean components** - shadcn/ui primitives wrapped in consistent patterns
- **Analytics ready** - Lightweight tracking wrapper with provider adapter support
- **API integration** - Lead submission with optional CRM webhook forwarding

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (Radix-based components)
- [Zod](https://zod.dev/) for validation
- [React Hook Form](https://react-hook-form.com/)

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd saas-product-ui-demo

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Available Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Run ESLint
pnpm test       # Run unit tests
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── flow/              # Multi-step guided flow
│   ├── pricing/           # Pricing calculator
│   └── api/lead/          # Lead submission API
├── components/
│   ├── layout/            # AppShell, TopNav, Footer
│   └── ui/                # shadcn/ui components
└── lib/
    ├── pricing/           # Tier definitions & calculations
    ├── flow/              # Flow steps, schemas, recommendation
    └── analytics/         # Event tracking wrapper
```

## Environment Variables

Create a `.env.local` file for local development:

```env
# CRM Integration (optional)
CRM_WEBHOOK_URL=https://your-crm-webhook.example.com

# Analytics (optional)
NEXT_PUBLIC_ANALYTICS_PROVIDER=posthog
NEXT_PUBLIC_ANALYTICS_KEY=your-key
```

### Variable Descriptions

| Variable | Required | Description |
|----------|----------|-------------|
| `CRM_WEBHOOK_URL` | No | Webhook URL for forwarding lead submissions |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | No | Analytics provider name (e.g., "posthog") |
| `NEXT_PUBLIC_ANALYTICS_KEY` | No | Analytics API key |

If `CRM_WEBHOOK_URL` is not set, lead submissions are logged to the console (dev-friendly mode).

## Customization

### Changing the Product Name

1. Update the brand name in `src/components/layout/TopNav.tsx` and `Footer.tsx`
2. Update metadata in `src/app/layout.tsx`

### Modifying Pricing Tiers

Edit `src/lib/pricing/tiers.ts` to change:
- Tier names and descriptions
- Included events and pricing
- Feature lists

### Customizing the Flow Questions

Edit `src/lib/flow/steps.ts` to modify:
- Question text and descriptions
- Input types (radio, select, number, checkbox, textarea, contact)
- Options for each question

Update `src/lib/flow/schemas.ts` to adjust validation rules.

### Styling

The design uses Tailwind CSS with shadcn/ui theming. Customize colors in `src/app/globals.css`.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Configure environment variables in the Vercel dashboard
4. Deploy

The site is automatically configured for Vercel deployment with no additional setup required.

### Other Platforms

Build the production bundle and deploy:

```bash
pnpm build
pnpm start
```

## API Reference

### POST /api/lead

Submit a lead from the guided flow.

**Request Body:**

```json
{
  "contact": {
    "name": "Jane Smith",
    "email": "jane@company.com",
    "company": "Acme Inc"
  },
  "answers": {
    "teamSize": "11-50",
    "industry": "saas",
    "monthlyEvents": 100000,
    "features": ["api", "sso"],
    "goal": "Improve workflow visibility"
  },
  "recommendation": {
    "tier": "growth",
    "estimatedPrice": 199
  },
  "metadata": {
    "pageUrl": "https://example.com/flow",
    "ts": "2024-01-15T10:30:00Z"
  }
}
```

**Response:**

```json
{
  "ok": true,
  "leadId": "550e8400-e29b-41d4-a716-446655440000"
}
```

## Testing

Unit tests are written with Vitest. Run them with:

```bash
pnpm test
```

Tests cover:
- Pricing calculations and tier recommendations
- Number formatting utilities
- Slider step calculations

## License

MIT
