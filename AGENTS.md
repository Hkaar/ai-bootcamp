# AGENTS.md

## Stack
- Framework: Next.js
- Styling: Tailwind CSS only, no inline styles
- Language: TypeScript strict mode

## Code Rules
- No magic numbers, extract to constants
- Error handling required on all async calls
- No console.log in production code

## Architecture
- Feature modules under src/features/
- Shared components in src/components/
- Config via .env only

## Design
- Design system: from './DESIGN.md'
- Do NOT hand-write CSS for layout, spacing, or color

## Design Context
- Register: brand
- Goal: Swiss-style web portfolio displaying frontend engineering mastery.
- Principles: Design as the Product, Typographic Authority, Purposeful Micro-animations, Structured Layout Density.
- Reference: [PRODUCT.md](file:///home/shava/Documents/Code/campus/primedev/ai-bootcamp/PRODUCT.md) & [DESIGN.md](file:///home/shava/Documents/Code/campus/primedev/ai-bootcamp/DESIGN.md)