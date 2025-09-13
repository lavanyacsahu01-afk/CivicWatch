# Civic Issue Reporting Platform - Design Guidelines

## Design Approach: Utility-Focused with Green Branding
This civic platform prioritizes functionality and ease of use while incorporating the specified green and white gradient aesthetic for environmental/community appeal.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Green Primary: 142 69% 58% (forest green)
- Green Light: 142 45% 75% (softer green for backgrounds)
- Green Dark: 142 85% 35% (deep green for headers/emphasis)

**Supporting Colors:**
- White: 0 0% 100%
- Gray Light: 210 14% 97% (backgrounds)
- Gray Medium: 210 6% 46% (text secondary)
- Gray Dark: 210 9% 31% (primary text)

**Gradient Implementation:**
- Hero sections: Diagonal green-to-white gradient (142 69% 58% to 0 0% 100%)
- Button gradients: Subtle green tonal gradients
- Background overlays: Light green-to-white vertical gradients

### B. Typography
**Font Family:** Inter (Google Fonts)
- Headings: Inter 600-700 weight
- Body text: Inter 400-500 weight
- UI elements: Inter 500 weight

**Scale:**
- Hero title: text-4xl (36px)
- Section headers: text-2xl (24px)
- Body text: text-base (16px)
- UI labels: text-sm (14px)

### C. Layout System
**Spacing Units:** Tailwind units of 4, 6, 8, 12, and 16
- Container padding: p-6 or p-8
- Section spacing: mb-12 or mb-16
- Component spacing: gap-4 or gap-6
- Element margins: m-4

### D. Component Library

**Navigation:**
- Clean header with green gradient background
- Simple navigation links with hover states
- Mobile-responsive hamburger menu

**Forms:**
- White background cards with subtle green borders
- Green primary buttons with gradient fills
- Upload areas with dashed green borders
- Dropdown menus with green accent colors

**Issue Cards:**
- White background with subtle shadows
- Status badges using green color variations
- Image thumbnails with rounded corners
- Clean typography hierarchy

**Map Integration:**
- Full-width map sections
- Green marker pins for issues
- Info windows with consistent styling

**Buttons:**
- Primary: Green gradient backgrounds
- Secondary: White with green borders
- When on images: Blurred white backgrounds with green text

## Key Features Layout

### Hero Section
- Full viewport height with green-to-white diagonal gradient
- Centered content with clear call-to-action
- Simple illustration or photo of community/civic infrastructure
- Primary "Report Issue" button prominently displayed

### Dashboard Sections
- Three-column grid for desktop (responsive to single column mobile)
- Report form in sidebar or modal overlay
- Map view as primary content area
- Issue list with filtering options

### Mobile-First Approach
- Touch-friendly button sizes (minimum 44px)
- Simplified navigation
- Stackable components
- GPS integration buttons prominently placed

## Images
**Hero Image:** Community infrastructure photo (streetlights, clean streets, or people in community setting) with green gradient overlay
**Issue Category Icons:** Simple line icons for potholes, garbage, streetlights, etc.
**Map Markers:** Custom green pin icons
**No large decorative images needed** - focus on functional imagery only

## Interaction Patterns
- Hover states using lighter green tones
- Focus states with green outlines
- Loading states with green progress indicators
- Success messages with green backgrounds
- Form validation with green/red feedback

This design emphasizes accessibility, mobile usability, and clear information hierarchy while maintaining the requested green and white aesthetic throughout the civic reporting workflow.