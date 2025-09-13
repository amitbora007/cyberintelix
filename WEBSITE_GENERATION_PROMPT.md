# Complete Cybersecurity Website Generation Prompt

Use this comprehensive prompt to generate modern, responsive cybersecurity company websites with minimal theme modifications required.

## Core Instructions

Create a complete, professional cybersecurity company website with the following specifications:

### 1. Project Setup & Configuration

**Technology Stack:**

- React 19+ with Vite 5.4+ build tool
- React Router DOM 7+ for routing
- Framer Motion 12+ for animations
- React Parallax 3.5+ for scroll effects
- Lucide React for icons
- PostCSS with Autoprefixer
- ESLint with React plugins

**Project Structure:**

```
[company-name]/
├── public/
│   ├── [company-name]-favicon.svg
│   ├── [company-name]-logo.svg
│   ├── [company-name]-horizontal.svg
│   ├── [company-name]_home.png
│   ├── [company-name]_about.png
│   ├── [company-name]_services.png
│   └── [company-name]_contact.png
├── src/
│   ├── components/
│   │   ├── CyberGrid.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── ResponsiveParallax.jsx
│   │   └── SmoothScroll/
│   │       └── SmoothScroll.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   └── Contact.jsx
│   ├── styles/
│   │   └── cyber.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

### 2. Design System & Theme

**Color Palette (Customizable Variables):**

```css
:root {
  --primary-color: #00ffff; /* Electric Cyan */
  --secondary-color: #ff0080; /* Hot Pink/Magenta */
  --accent-color: #00ff41; /* Neon Green */
  --background-dark: #0a0a0a; /* Deep Black */
  --background-darker: #050505; /* Pure Black */
  --surface-dark: #1a1a1a; /* Dark Gray */
  --surface-light: #2a2a2a; /* Light Gray */
  --text-primary: #ffffff; /* White */
  --text-secondary: #e0e0e0; /* Light Gray */
  --text-muted: #a0a0a0; /* Muted Gray */
  --border-glow: #00ffff; /* Glow Color */
  --shadow-cyan: 0 0 20px rgba(0, 255, 255, 0.3);
  --shadow-magenta: 0 0 20px rgba(255, 0, 128, 0.3);
  --shadow-green: 0 0 20px rgba(0, 255, 65, 0.3);
  --gradient-primary: linear-gradient(135deg, #00ffff, #ff0080);
  --gradient-secondary: linear-gradient(135deg, #ff0080, #00ff41);
  --gradient-dark: linear-gradient(180deg, #0a0a0a, #1a1a1a);
}
```

**Typography:**

- Primary Font: Inter (300, 400, 500, 600, 700, 800)
- Monospace Font: JetBrains Mono (300, 400, 500, 600, 700)
- Load from Google Fonts

**Visual Effects:**

- Glitch text animations for company name
- Neon glow effects with CSS text-shadow
- Animated background cyber grid pattern
- Floating particles animation
- Parallax scrolling backgrounds
- Hover effects with neon borders
- Card animations with gradient borders

### 3. Component Specifications

**Navbar Component:**

- Fixed position with scroll-triggered transparency
- Responsive hamburger menu for mobile
- Icons from Lucide React (Shield, Lock, Eye icons)
- Active route highlighting
- Smooth backdrop blur on scroll
- Logo with glow effects

**CyberGrid Component:**

- Animated CSS grid background pattern
- 20 floating particles with random positions and delays
- Cyberpunk aesthetic elements
- Performance-optimized animations

**ResponsiveParallax Component:**

- Mobile-responsive parallax effects
- Fallback for mobile devices
- Configurable strength and height
- Image optimization

**Footer Component:**

- Multi-column layout (Services, Company, Legal, Contact)
- Social media links with hover effects
- Copyright and company information
- Responsive design

### 4. Page Content Structure

**Home Page:**

- Hero section with parallax background
- Company name with glitch animation
- Tagline with gradient text
- Services overview (4 main services)
- Statistics/achievements section
- Call-to-action buttons
- Client testimonials or features

**Services Required:**

1. **Penetration Testing**

   - Network Security Testing
   - Web Application Testing
   - Mobile App Security
   - Social Engineering Tests

2. **Security Audits**

   - Compliance Audits
   - Risk Assessment
   - Policy Review
   - Security Framework Analysis

3. **Incident Response**

   - Immediate Response
   - Forensic Analysis
   - Damage Assessment
   - Recovery Planning

4. **Security Training**
   - Awareness Training
   - Phishing Simulations
   - Security Best Practices
   - Certification Prep

**About Page:**

- Company mission and values
- Team member profiles with photos
- Company timeline/milestones
- Certifications and expertise
- Awards and recognition

**Services Page:**

- Detailed service descriptions
- Interactive service selection
- Process workflows
- Pricing tiers
- Service comparison tables

**Contact Page:**

- Multiple contact methods
- Interactive contact form with validation
- Emergency hotline information
- Business hours and location
- Google Maps integration (optional)

### 5. Interactive Features

**Animations:**

- Page transitions with Framer Motion
- Staggered card animations
- Scroll-triggered animations
- Hover effects with scale and glow
- Loading animations

**Form Features:**

- Real-time validation
- Custom cyberpunk input styling
- Success/error states
- Responsive design
- Accessibility compliance

### 6. Responsive Design Requirements

**Breakpoints:**

- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 320px - 767px

**Mobile Features:**

- Collapsible navigation menu
- Touch-friendly buttons (min 44px)
- Optimized grid layouts
- Adjusted typography scaling
- Swipe gestures for carousels

### 7. Performance Requirements

**Optimization:**

- Lazy loading for images
- Code splitting with React.lazy()
- Efficient CSS animations (transform/opacity only)
- Minimal bundle size with tree-shaking
- Fast loading with Vite optimization

**Accessibility:**

- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Focus indicators

### 8. Content Placeholders

**Company Information Placeholders:**

- Company Name: [COMPANY_NAME]
- Tagline: "Securing Your Digital Future"
- Phone: +1 (555) 123-4567
- Email: info@[company-domain].com
- Address: 123 Security Blvd, Cyber City, CC 12345

**Statistics Placeholders:**

- 500+ Security Assessments Completed
- 99.9% Threat Detection Rate
- 24/7 Monitoring & Support
- 150+ Satisfied Clients

### 9. Package.json Configuration

```json
{
  "name": "[company-name-lowercase]",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^12.23.12",
    "lucide-react": "^0.544.0",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-parallax": "^3.5.2",
    "react-router-dom": "^7.9.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.33.0",
    "@types/react": "^19.1.10",
    "@types/react-dom": "^19.1.7",
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.21",
    "eslint": "^9.33.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "globals": "^16.3.0",
    "postcss": "^8.5.6",
    "vite": "^5.4.10"
  }
}
```

### 10. Customization Variables

For easy theme changes, use these key customization points:

**Color Theme Variables:**

- Primary Color (main brand color)
- Secondary Color (accent/CTA color)
- Accent Color (highlight/success color)
- Background Colors (dark theme variations)

**Company Branding:**

- Logo files (SVG format recommended)
- Company name throughout codebase
- Favicon and meta tags
- Social media links

**Content Sections:**

- Service offerings (easily replaceable)
- Team member information
- Contact details
- Company statistics

### 11. File Generation Requirements

**Generate all files with:**

- Complete, working code
- No placeholder comments like "// Add more code here"
- Full responsive CSS
- Proper error handling
- Accessibility attributes
- SEO-friendly meta tags
- Clean, maintainable code structure

**Ensure the website is:**

- Fully functional on first generation
- Visually impressive with cyberpunk aesthetics
- Professional and trustworthy
- Fast-loading and performant
- Mobile-responsive
- Cross-browser compatible

### 12. Additional Features to Include

**Security-Themed Elements:**

- Lock/unlock icons for interactions
- Shield icons for protection themes
- Eye icons for monitoring/surveillance
- Binary code backgrounds (subtle)
- Terminal/console styled elements
- Matrix-style text effects

**Interactive Elements:**

- Typing animation for hero text
- Particle systems that respond to mouse
- Scroll progress indicators
- Loading screens with security themes
- Interactive service selection tools

## Usage Instructions

1. Replace `[COMPANY_NAME]` with the actual company name
2. Replace `[company-domain]` with the company's domain
3. Update color variables in CSS for brand customization
4. Replace logo files with company branding
5. Modify service offerings as needed
6. Update contact information
7. Customize content while maintaining structure

This prompt will generate a complete, production-ready cybersecurity website that requires minimal modifications for different companies in the cybersecurity industry.
