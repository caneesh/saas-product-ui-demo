# SignalDock Architecture

## Route Map

| Route | Description |
|-------|-------------|
| `/` | Home page - Product overview with CTAs |
| `/flow` | Multi-step guided flow (6 steps) |
| `/pricing` | Usage-based pricing calculator |

## Layout Strategy

- **AppShell**: Wraps all pages with consistent structure
- **TopNav**: Simple navigation with logo + links
- **Footer**: Minimal footer with links

## State Strategy

### Flow State
- Form state managed by React Hook Form (`useForm`)
- Config-driven step list in `lib/flow/steps.ts`
- Answers stored in a single typed `FlowAnswers` object
- State persisted to `localStorage` for session recovery
- Client components used for interactive elements

### Pricing State
- Slider value stored in local component state
- Tier calculations are pure functions in `lib/pricing/`
- Shared `recommendTier()` function used by both pricing and flow pages

## Validation Strategy

- **Zod schemas** per step in `lib/flow/schemas.ts`
- **Final payload schema** for API submission
- Inline validation messages with React Hook Form integration
- Next button disabled until current step is valid

## Folder Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with AppShell
│   │   ├── page.tsx            # Home page
│   │   ├── flow/
│   │   │   ├── page.tsx        # Flow page
│   │   │   └── _components/    # Flow-specific components
│   │   ├── pricing/
│   │   │   └── page.tsx        # Pricing page
│   │   └── api/
│   │       └── lead/
│   │           └── route.ts    # Lead submission API
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives
│   │   └── layout/             # AppShell, TopNav, Footer
│   └── lib/
│       ├── pricing/
│       │   ├── tiers.ts        # Tier definitions
│       │   └── calculator.ts   # Price calculation logic
│       ├── flow/
│       │   ├── steps.ts        # Step configuration
│       │   ├── schemas.ts      # Zod schemas
│       │   └── types.ts        # TypeScript types
│       ├── analytics/
│       │   ├── track.ts        # Analytics wrapper
│       │   └── events.ts       # Event constants
│       └── utils.ts            # Shared utilities
├── docs/
│   ├── ARCHITECTURE.md         # This file
│   └── REVIEW_NOTES.md         # Code review checklist
└── tests/
    ├── unit/                   # Unit tests
    └── e2e/                    # Playwright tests
```

## Performance Notes

- Use Server Components where possible (pages, layouts)
- Client Components only for interactive elements
- No heavy state libraries (Zustand/Redux)
- Minimal client-side JavaScript bundle
- Lazy load non-critical components

## Accessibility Checklist

- [ ] All form inputs have associated labels
- [ ] Focus states are visible (ring styles)
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Color contrast meets WCAG AA
- [ ] `prefers-reduced-motion` respected
- [ ] ARIA labels on icon-only buttons
- [ ] Error messages linked to inputs via `aria-describedby`
- [ ] Skip link for keyboard users (optional)

## Analytics Event Map

| Event | Trigger |
|-------|---------|
| `page_view` | Page load |
| `flow_step_viewed` | Step becomes active |
| `flow_step_completed` | User advances to next step |
| `flow_submitted` | Form submitted successfully |
| `flow_submit_failed` | Form submission error |
| `pricing_slider_changed` | Slider value changes |
| `cta_clicked` | CTA button clicked |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `CRM_WEBHOOK_URL` | No | External CRM endpoint for lead forwarding |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | No | Analytics provider (e.g., "posthog") |
| `NEXT_PUBLIC_ANALYTICS_KEY` | No | Analytics API key |
