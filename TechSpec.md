# İbrahim Balta Portfolio - Technical Specification

## Project Overview
- **Motion Style**: Cinematic scroll-driven choreography with 3D depth layers
- **Animation Intensity**: Ultra-Dynamic
- **Technology Stack**: React + TypeScript + Vite + Tailwind CSS + GSAP + shadcn/ui

## Component Inventory

### shadcn/ui Components (Built-in)
| Component | Purpose | Customization |
|-----------|---------|---------------|
| Button | CTAs, form submit | Custom hover animations |
| Card | Experience, Education, Skills | 3D hover effects |
| Input | Contact form | Focus animations |
| Textarea | Contact message | Focus animations |
| Badge | Skill tags | Hover scale effect |
| Separator | Section dividers | Animated draw-on |

### Custom Components
| Component | Purpose | Location |
|-----------|---------|----------|
| Navigation | Fixed nav with glassmorphism | `src/components/Navigation.tsx` |
| Hero | Profile showcase with 3D tilt | `src/sections/Hero.tsx` |
| About | Stats with count-up animation | `src/sections/About.tsx` |
| Experience | Horizontal scroll timeline | `src/sections/Experience.tsx` |
| Skills | Hexagonal skill grid | `src/sections/Skills.tsx` |
| Education | Overlapping card design | `src/sections/Education.tsx` |
| Contact | Split layout form | `src/sections/Contact.tsx` |
| Footer | Minimal with back-to-top | `src/sections/Footer.tsx` |
| AnimatedCounter | Number count-up effect | `src/components/AnimatedCounter.tsx` |
| ScrollReveal | Intersection observer wrapper | `src/components/ScrollReveal.tsx` |
| MagneticButton | Magnetic hover effect | `src/components/MagneticButton.tsx` |
| LanguageToggle | TR/EN switch | `src/components/LanguageToggle.tsx` |

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Navigation glassmorphism | CSS + GSAP | ScrollTrigger for background blur | Medium |
| Hero text clip reveal | GSAP | clip-path animation with stagger | High |
| Hero image 3D tilt | CSS | perspective + rotateX/Y on :hover | Medium |
| Stats count-up | Custom hook | useCountUp with Intersection Observer | Medium |
| Experience horizontal scroll | GSAP ScrollTrigger | Pin + horizontal translate | High |
| Skills stagger entrance | GSAP | Stagger with scale + rotate | Medium |
| Card hover lift | CSS | transform + box-shadow transition | Low |
| Form focus animations | CSS | Border + label transitions | Low |
| Scroll reveal | GSAP ScrollTrigger | Fade + slide on enter viewport | Medium |
| Social icon hover | CSS | Scale + background fill | Low |
| Back-to-top smooth scroll | Native | scrollTo with behavior: smooth | Low |
| Language toggle morph | Framer Motion | Layout animation for pill | Medium |

## Animation Library Choices

### GSAP + ScrollTrigger
- **Purpose**: Complex scroll-driven animations, horizontal scroll, pinning
- **Usage**: Hero reveals, Experience timeline, Scroll reveals
- **Rationale**: Industry standard, excellent performance, precise control

### CSS Animations/Transitions
- **Purpose**: Simple hover effects, focus states, continuous animations
- **Usage**: Button hovers, card lifts, floating elements
- **Rationale**: Best performance, no JS overhead

### Framer Motion (optional)
- **Purpose**: Layout animations, AnimatePresence
- **Usage**: Language toggle, page transitions
- **Rationale**: React-native, declarative API

### Intersection Observer API
- **Purpose**: Trigger animations on viewport entry
- **Usage**: ScrollReveal component, stats counter
- **Rationale**: Native, performant, no library needed

## Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   └── images/
│       └── profile.jpg          # Hero profile image
├── src/
│   ├── components/
│   │   ├── ui/                  # shadcn components
│   │   ├── Navigation.tsx       # Fixed navigation
│   │   ├── ScrollReveal.tsx     # Animation wrapper
│   │   ├── AnimatedCounter.tsx  # Number animation
│   │   ├── MagneticButton.tsx   # Magnetic hover button
│   │   └── LanguageToggle.tsx   # TR/EN toggle
│   ├── sections/
│   │   ├── Hero.tsx             # Hero section
│   │   ├── About.tsx            # About + stats
│   │   ├── Experience.tsx       # Experience timeline
│   │   ├── Skills.tsx           # Skills grid
│   │   ├── Education.tsx        # Education + certs
│   │   ├── Contact.tsx          # Contact form
│   │   └── Footer.tsx           # Footer
│   ├── hooks/
│   │   ├── useScrollPosition.ts # Scroll position tracker
│   │   ├── useCountUp.ts        # Number animation hook
│   │   └── useLanguage.ts       # Language context
│   ├── lib/
│   │   ├── utils.ts             # Utility functions
│   │   └── animations.ts        # Animation presets
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   ├── context/
│   │   └── LanguageContext.tsx  # Language provider
│   ├── App.tsx                  # Main app
│   ├── App.css                  # Global styles
│   └── main.tsx                 # Entry point
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## Dependencies

### Core
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "typescript": "^5.0.0"
}
```

### Animation
```json
{
  "gsap": "^3.12.0",
  "@gsap/react": "^2.0.0"
}
```

### UI
```json
{
  "tailwindcss": "^3.4.0",
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

### Icons
```json
{
  "lucide-react": "^0.300.0"
}
```

## CSS Custom Properties

```css
:root {
  /* Colors */
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F5F5F5;
  --color-text-primary: #000000;
  --color-text-secondary: #666666;
  --color-border: #E5E5E5;
  --color-hover: #333333;
  
  /* Animation Easings */
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-expo-in: cubic-bezier(0.7, 0, 0.84, 0);
  --ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Durations */
  --duration-micro: 150ms;
  --duration-fast: 300ms;
  --duration-medium: 600ms;
  --duration-slow: 1000ms;
}
```

## Performance Considerations

### Critical Optimizations
1. **will-change**: Apply before animation, remove after
2. **transform/opacity only**: No layout-triggering properties
3. **Intersection Observer**: Lazy-trigger animations
4. **CSS :hover**: No mousemove tracking
5. **Throttle scroll**: 16ms minimum (60fps)

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Responsive Breakpoints

| Breakpoint | Width | Animation Level |
|------------|-------|-----------------|
| Desktop | > 1024px | Full effects |
| Tablet | 768-1024px | Reduced 3D |
| Mobile | < 768px | Essential only |

## Language Support

### Structure
- JSON translation files: `src/locales/tr.json`, `src/locales/en.json`
- Language context for global state
- LocalStorage persistence

### Content Keys
- `hero.title`, `hero.subtitle`, `hero.cta`
- `about.title`, `about.description`
- `experience.title`, `experience.items[]`
- `skills.title`, `skills.categories[]`
- `education.title`, `education.items[]`
- `contact.title`, `contact.form`

## Build Configuration

### Vite Config
```typescript
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    minify: 'terser',
  },
});
```

### Tailwind Config
```javascript
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Inter Tight', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
};
```

## Implementation Phases

### Phase 1: Setup
- Initialize project
- Install dependencies
- Configure Tailwind + GSAP
- Set up file structure

### Phase 2: Core Components
- Navigation with glassmorphism
- ScrollReveal wrapper
- Language context
- Basic section layouts

### Phase 3: Sections
- Hero with animations
- About with stats
- Experience timeline
- Skills grid
- Education cards
- Contact form
- Footer

### Phase 4: Polish
- Fine-tune animations
- Add hover effects
- Test responsiveness
- Optimize performance

### Phase 5: Testing
- Cross-browser testing
- Mobile testing
- Animation performance
- Accessibility audit
