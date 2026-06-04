Implement a comprehensive modernization of the user interface and experience (UI/UX) for the Subway Surfers game platform, focusing on a clean, minimalist, and responsive design, while ensuring WCAG AA accessibility compliance.

### Visual & UX Enhancements
- **Modern Color Palette:** Refine the current "Subway" theme to use more balanced, sophisticated shades while maintaining the playful gaming identity. Use CSS variables in `src/index.css` for consistent application.
- **Typography:** Ensure 'Inter' is the primary sans-serif body font, reserving 'Lilita One' only for high-impact headlines to maintain readability.
- **Micro-interactions:** Add subtle hover effects, active states, and transition animations (0.2s - 0.3s) for all interactive elements using Framer Motion or Tailwind's built-in utilities.
- **Hierarchical Layout:** Use card-based layouts with clear spacing, shadows, and borders to define distinct sections on landing and withdrawal pages.

### Responsiveness (Mobile-First)
- **Fluid Layouts:** Implement Flexbox and CSS Grid across `src/pages/Index.tsx` and `src/pages/WithdrawPage.tsx` to ensure components adapt seamlessly from 320px to 2560px.
- **Breakpoint Optimization:** Audit media queries to handle "in-between" sizes like small tablets (768px) and large mobile (480px) specifically.
- **Optimized Assets:** Ensure all images use appropriate sizes and descriptive alt text for performance and accessibility.

### Accessibility (WCAG 2.1 AA)
- **Semantic HTML:** Replace generic `div` containers with appropriate landmark tags (`main`, `section`, `header`, `footer`).
- **ARIA Labels:** Add `aria-label`, `aria-describedby`, and `role` attributes where functional elements lack explicit text context.
- **Keyboard Navigation:** Ensure a logical `tabIndex` flow and visible focus rings (using `ring-primary` or similar) for all buttons and inputs.
- **Contrast:** Verify and adjust color pairings to meet the 4.5:1 ratio for standard text.
- **Form Labels:** Add explicit `<label>` tags (even if visually hidden via `sr-only`) for all input fields.

### Technical Implementation Details
1.  **CSS Refactor (`src/index.css`):**
    - Update `:root` variables for a cleaner palette.
    - Enhance `.subway-card` and `.subway-btn` with better shadows and transitions.
    - Add utility classes for accessibility (e.g., `.sr-only`).
2.  **Landing Page (`src/pages/Index.tsx`):**
    - Wrap content in `<main>`.
    - Modernize input fields with better focus states and error messaging.
    - Use `section` tags for different steps.
3.  **Withdrawal Page (`src/pages/WithdrawPage.tsx`):**
    - Improve the "Processing" state with a more modern loader.
    - Standardize card layouts for consistency with the landing page.
    - Ensure all step transitions feel fluid.
4.  **Global UI Components:**
    - Verify `src/components/ui` components (sonner, toaster) are aligned with the new visual style.

Technical Note: This implementation will strictly use existing dependencies (Tailwind CSS, Lucide React) to maintain performance and modularity. No new heavy libraries will be added.