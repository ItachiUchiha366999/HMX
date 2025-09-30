# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a modern animated business website for Hanumatrix, built with Next.js 14 (App Directory), React, TypeScript, and advanced animations. The site features a sophisticated three-section layout with smooth scrolling, 3D backgrounds, and interactive elements.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Project Architecture

### Core Structure
- **Next.js App Directory**: Uses the modern app directory structure with layout.tsx and page.tsx
- **Component-Based**: All UI elements are modular React components in `/components`
- **TypeScript**: Fully typed codebase with strict TypeScript configuration
- **Tailwind CSS**: Utility-first styling with custom theme extensions and shadcn/ui components

### Key Technologies Stack
- **Animations**: GSAP, Framer Motion, Lenis (smooth scroll)
- **3D Graphics**: Three.js with React Three Fiber for background effects
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom animations and CSS variables
- **Text Animation**: SplitType for advanced text effects
- **Email**: Nodemailer for contact form functionality

### Architecture Patterns

#### Single Page Application with Sections
The main page (`app/page.tsx`) implements a sectioned SPA with:
- **Three main sections**: Hero, Services, Contact
- **Section navigation**: Keyboard (arrows/space) and scroll-based navigation
- **Smooth scrolling**: Lenis integration for enhanced UX
- **Section detection**: Automatic current section tracking

#### 3D Background System
- **Global Three.js background** (`ThreeBackground.tsx`) renders behind all content
- **Position-based rendering**: Different 3D scenes for each section
- **Z-index layering**: Careful stacking with transparent sections to show 3D effects

#### Animation Architecture
- **GSAP**: Used for complex animations and timeline control
- **Framer Motion**: React-native animations and scroll-triggered effects
- **CSS Animations**: Tailwind-based animations for UI interactions

### Component Organization

#### Core Components
- **HeroSection**: Main landing section with animated text and mascot
- **ServicesCarousel**: Interactive service showcase with spotlight effects
- **ContactSection**: Contact form with monochrome theme and custom cursor
- **Navbar**: Fixed navigation with smooth scroll integration
- **MonochromeCursor**: Custom cursor implementation throughout the site

#### UI Components (`/components/ui/`)
Complete shadcn/ui component library including forms, dialogs, cards, etc.

#### Utility Components
- **ScrollVelocity**: Marquee text animation
- **ThreeBackground**: 3D scene management
- **Various animation helpers**: Text effects, transitions, etc.

### Styling System

#### CSS Variables
Uses HSL-based color system with CSS custom properties:
- Light/dark mode support via CSS variables
- Consistent spacing and radius variables
- Component-specific styling in `.module.css` files

#### Tailwind Configuration
- **Custom colors**: Extended gray palette and semantic colors
- **Custom animations**: fadeIn, slideUp, accordion animations
- **Custom keyframes**: Smooth transitions and effects

### API Routes

#### Contact Form (`/api/contact/route.js`)
- **Email integration**: Uses Nodemailer with Gmail SMTP
- **Environment variables**: Requires SMTP_USER and SMTP_PASS
- **Form validation**: Basic server-side validation

## Configuration Files

### Next.js Configuration (`next.config.mjs`)
- **Build optimizations**: ESLint and TypeScript errors ignored during builds
- **Image optimization**: Disabled for static exports
- **Webpack configuration**: Custom warning suppressions

### TypeScript Configuration
- **Strict mode**: Enabled for type safety
- **Path mapping**: `@/*` aliases to root directory
- **Module resolution**: Bundler strategy for optimal performance

## Environment Setup

### Required Environment Variables
```bash
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-gmail-app-password
```

### Asset Requirements
- **Images**: Located in `/public/` with organized subdirectories
- **3D Models**: `.glb` files in `/public/images/`
- **Audio**: Sound effects in `/public/`

## Development Notes

### Animation Performance
- Three.js backgrounds use `requestAnimationFrame` loops
- Lenis smooth scroll requires proper cleanup in useEffect
- GSAP animations should use proper cleanup and timeline management

### Component Patterns
- All animations components use `"use client"` directive
- Ref forwarding for scroll target elements
- Custom hooks in `/hooks/` for reusable logic

### Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Components adapt to different screen sizes
- Touch interactions disabled on Lenis for mobile optimization

## Service Data Structure
Services are defined in `/lib/services-data.ts` with the following interface:
- `id`: Unique identifier
- `title`: Service name
- `subtitle`: Short description
- `description`: Main description
- `features`: Array of key features
- `details`: Extended description

When adding new services, follow this structure and update the carousel component accordingly.