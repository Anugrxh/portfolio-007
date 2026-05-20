# Anugrah M V — Portfolio

A premium, 3D-interactive portfolio for **Anugrah M V**, Associate Full Stack
Engineer @ Snapshare AI.

- Cinematic **React Three Fiber** scenes (iridescent glass orb, skills galaxy,
  drifting paper planes)
- **Claymorphic** UI — soft, tactile surfaces with cubic-bezier spring
  transitions
- **Liquid glass** navbar with a true SVG-filter refraction (feTurbulence +
  feDisplacementMap), backdrop blur and saturate
- White-dominant palette with surgical indigo / pink / mint / amber accents
- Built for **Next.js 16**, React 19.2, Tailwind v4
- Deploy-ready: multi-stage **Dockerfile**, `docker-compose.yml`, GitHub
  Actions **CI/CD** (build → test → push to ECR → SSH deploy to EC2)

## Stack

| Layer        | Tech                                                                |
| ------------ | ------------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router, RSC), React 19.2, TypeScript                |
| Styling      | Tailwind CSS v4 + custom CSS (clay / glass / refraction filter)     |
| 3D           | `three`, `@react-three/fiber`, `@react-three/drei`                  |
| Animation    | `framer-motion` 12                                                  |
| Icons        | `lucide-react` (brand icons inlined)                                |
| Fonts        | `Inter` + `Instrument Serif` via `next/font`                        |

## Project structure

```
.
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout — fonts, metadata, JSON-LD
│   ├── page.tsx              # Section composition
│   ├── globals.css           # Design system: tokens, clay, glass, mesh
│   ├── sitemap.ts            # Generated /sitemap.xml
│   └── robots.ts             # Generated /robots.txt
├── components/
│   ├── Navbar.tsx            # Liquid-glass floating pill + mobile orb menu
│   ├── Footer.tsx
│   ├── LiquidGlassFilter.tsx # SVG <defs> for refraction
│   ├── CursorFollower.tsx    # Custom glass cursor (desktop only)
│   ├── Counter.tsx           # Animated number counter on scroll
│   ├── SectionTitle.tsx
│   ├── icons/Brands.tsx      # Inline GitHub / LinkedIn SVGs
│   ├── sections/             # One file per page section
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Achievements.tsx
│   │   └── Contact.tsx
│   └── three/                # R3F scenes (dynamic-imported, ssr: false)
│       ├── HeroOrb.tsx
│       ├── SkillsGalaxy.tsx
│       └── PaperPlanes.tsx
├── hooks/
│   └── useReducedMotion.ts
├── lib/
│   ├── data.ts               # Skills, experience, projects, personal info
│   └── utils.ts
├── public/
│   └── resume/               # Drop your résumé PDF here
├── Dockerfile                # Multi-stage, non-root, healthcheck
├── docker-compose.yml
└── .github/workflows/
    └── deploy.yml            # Build → ECR push → EC2 deploy
```

## Getting started

```bash
# 1. Install
npm install

# 2. Dev server (Turbopack by default in Next 16)
npm run dev

# 3. Production build
npm run build
npm run start
```

Open <http://localhost:3000>.

### Environment variables

Create `.env.local`:

```bash
# Base URL used for canonical links, sitemap, robots
NEXT_PUBLIC_SITE_URL="https://anugrahmv.dev"
```

### Adding your résumé

Drop a PDF at `public/resume/Anugrah_MV_Resume.pdf` to wire up the
"Download Resume" CTA in the hero. The path is set in
`lib/data.ts → personal.resumePath`.

## Docker

```bash
# Build & run locally
docker build -t anugrah-portfolio .
docker run -p 3000:3000 anugrah-portfolio

# Or with compose
docker compose up --build
```

The image uses Next.js standalone output, runs as a non-root user, and ships
with a `wget` healthcheck on `/`.

## CI/CD (GitHub Actions → AWS ECR → EC2)

Workflow: `.github/workflows/deploy.yml`. Three jobs:

1. **build-and-test** — install, ESLint, `tsc --noEmit`, `next build`
2. **push-image** — assume IAM role via OIDC, push tagged + `latest` image to
   ECR (Buildx, GHA cache)
3. **deploy-ec2** — SSH onto EC2, pull, stop old container, start new

Required secrets / variables:

| Name                       | Type   | Purpose                                |
| -------------------------- | ------ | -------------------------------------- |
| `AWS_DEPLOY_ROLE_ARN`      | secret | IAM role for `aws-actions/configure-aws-credentials` |
| `ECR_REGISTRY`             | secret | e.g. `123.dkr.ecr.ap-south-1.amazonaws.com` |
| `EC2_HOST` / `EC2_USER` / `EC2_SSH_KEY` | secret | SSH target                |
| `AWS_REGION`               | var    | Default `ap-south-1`                   |
| `ECR_REPOSITORY`           | var    | Default `anugrah-portfolio`            |
| `NEXT_PUBLIC_SITE_URL`     | var    | Public base URL                        |

For ALB / auto-scaling: point the target group at the EC2 fleet on port 3000;
the workflow already builds with `linux/amd64`.

## Performance & accessibility

- All R3F scenes are `next/dynamic` with `ssr: false` and a claymorphic
  skeleton fallback
- `prefers-reduced-motion` is respected (animations & cursor disabled)
- Mobile reduces shadow intensity, drops polycount, disables auto-rotate
- Semantic landmarks (`<main>`, `<section>` with `id`), ARIA labels on icon
  buttons, visible focus rings
- `Person` JSON-LD, OG tags, sitemap, robots — set `NEXT_PUBLIC_SITE_URL`
  before deploy

## License

Copyright © Anugrah M V. All rights reserved.
