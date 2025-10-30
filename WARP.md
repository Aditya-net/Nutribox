# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Nutribox is a subscription-based healthy meal delivery service website. This is a static website built with vanilla HTML5, CSS3, and JavaScript, focusing on a modern, responsive design for promoting meal subscription plans.

**Target Audience**: Working professionals, students, and fitness enthusiasts in India

## Development Commands

### Running the Development Server
```bash
npm start
```
This starts an HTTP server on port 3000 and automatically opens the website in your default browser.

### Alternative: Direct File Access
You can also open `index.html` directly in any modern web browser without a server.

## Architecture & Key Concepts

### Single-Page Application Structure
The website is a single-page application with smooth scrolling navigation between sections. All content is in `index.html` with distinct sections accessible via anchor links.

### Component Architecture
The website follows a sectioned architecture with these main components:

- **Navigation**: Fixed navbar with responsive hamburger menu for mobile
- **Hero Section**: Landing area with gradient background and CTA buttons
- **About Section**: Mission statement with three feature cards
- **Plans Section**: Three-tier pricing cards (Basic, Fit, Pro) with "Most Popular" badge on Fit plan
- **Menu Section**: Grid of sample dishes with nutritional badges
- **How It Works**: Three-step process with numbered visual flow
- **Testimonials**: Customer reviews in card grid layout
- **Contact Section**: Two-column layout with contact info and form
- **Footer**: Multi-column footer with links and copyright

### Styling System

**CSS Variables** (defined in `:root`):
- `--primary-green: #4CAF50` - Main brand color
- `--primary-white: #FFFFFF` - Background/text color
- `--primary-orange: #FFA726` - Accent/CTA color
- `--dark-text: #333333` - Primary text
- `--light-text: #666666` - Secondary text
- `--bg-light: #F9F9F9` - Light background sections

**Animation System**:
- `fadeInUp` keyframe animation for hero section elements
- `bounce` keyframe for icons (menu, steps, features)
- Intersection Observer for scroll-triggered animations on cards
- Staggered animations with 100ms delays between grid items

### JavaScript Functionality

**Key Interactive Features** (all in `js/script.js`):
1. **Mobile Navigation**: Hamburger menu toggle with active state
2. **Smooth Scrolling**: Custom implementation with 70px navbar offset
3. **Dynamic Navbar**: Shadow and padding changes on scroll
4. **Scroll Highlighting**: Active nav link highlighting based on scroll position
5. **Contact Form**: Client-side validation and submission handling (console log, no backend)
6. **Delivery Check**: Pincode validation (accepts any 6-digit number as demo)
7. **Intersection Observer**: Fade-in animations for cards as they enter viewport
8. **Plan Card Interaction**: Opacity effects on hover to dim non-hovered cards
9. **Keyboard Support**: ESC key closes mobile menu

### Responsive Design Breakpoints
- **Desktop**: Default (max-width: 1200px container)
- **Tablet**: 768px - Mobile nav, single-column plans, vertical steps
- **Mobile**: 480px - Smaller fonts, single-column grids

## File Structure

```
nutribox-website/
├── index.html          # Main HTML file with all sections
├── css/
│   └── styles.css      # All styles including animations and responsive design
├── js/
│   └── script.js       # Interactive functionality and animations
├── assets/
│   └── images/         # Placeholder for image assets (currently using emoji)
├── package.json        # Project metadata and npm scripts
└── README.md          # Project documentation
```

## Important Implementation Notes

### No Backend Integration
- Contact form submissions are logged to console only
- No actual email/API integration exists
- Delivery area checks accept any 6-digit pincode as valid
- Login/signup button shows placeholder alert

### Emoji-Based Visual Design
Currently uses emoji instead of actual images for:
- Menu items (🥗, 🍛, 🍲, 🥙, 🍜, 🥤)
- Plan icons (🍱, 🥗, 💪)
- Feature icons (🌱, ⚖️, 🎨)
- Step icons (📋, 🎯, 🚚)
- Contact icons (📧, 📱, 📍)

When adding real images, replace emoji elements with `<img>` tags and update CSS accordingly.

### Form Handling Pattern
All forms prevent default submission and handle validation client-side. Pattern:
```javascript
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Validation
    // Alert user
    // Reset form
});
```

### Animation Performance
The Intersection Observer is configured with:
- `threshold: 0.1` - Trigger at 10% visibility
- `rootMargin: '0px 0px -100px 0px'` - Trigger 100px before entering viewport

## SEO & Meta Information

The website includes:
- Semantic HTML5 structure
- Meta description and keywords for Indian market
- Keywords: "healthy tiffin service", "online meal subscription", "healthy food delivery India"
- Poppins font family from Google Fonts
- Smooth scroll behavior in CSS

## Browser Compatibility

Built with modern web standards:
- CSS Grid and Flexbox for layouts
- CSS Custom Properties (CSS variables)
- Intersection Observer API
- ES6+ JavaScript (arrow functions, const/let, template literals)

Targets modern browsers (Chrome, Firefox, Safari, Edge - latest versions).

## Extending the Website

### Adding New Sections
1. Add section HTML after existing sections in `index.html`
2. Add corresponding nav link in `<ul class="nav-menu">`
3. Style the section in `styles.css`
4. Add section ID to smooth scroll and highlight functionality

### Adding New Plan Cards
Use the `.plan-card` structure with optional `.featured` class. The featured class adds:
- Orange border color
- 5% scale transform
- "Most Popular" badge positioning

### Modifying Color Scheme
Change CSS variables in `:root` selector. All colors cascade from these variables.

## Windows-Specific Notes

This project is currently developed on Windows (PowerShell). File paths use backslashes, but web paths in code use forward slashes as per web standards.
