# CyberInterlix - Cybersecurity Website

A modern, responsive React website for CyberInterlix cybersecurity company featuring parallax effects, cyberpunk aesthetics, and comprehensive security service information.

## 🚀 Features

- **Modern React Architecture**: Built with React 18+ and Vite for optimal performance
- **Responsive Design**: Fully responsive across all devices and screen sizes
- **Cyberpunk Aesthetic**: Dark theme with neon colors and futuristic design elements
- **Parallax Effects**: Smooth scrolling parallax backgrounds using react-parallax
- **Interactive Animations**: Framer Motion animations for enhanced user experience
- **Professional Navigation**: React Router with smooth transitions
- **Cybersecurity Theme**: Specialized design for cybersecurity industry
- **Contact Forms**: Interactive contact forms with validation
- **SEO Optimized**: Clean structure and semantic HTML

## 🛠️ Tech Stack

- **Frontend Framework**: React 19+
- **Build Tool**: Vite 5.4+
- **Styling**: CSS3 with Custom Properties (CSS Variables), PostCSS, Autoprefixer
- **Routing**: React Router DOM 7+
- **Animations**: Framer Motion 12+
- **Parallax**: React Parallax 3.5+
- **Icons**: Lucide React
- **Code Quality**: ESLint with React hooks and refresh plugins
- **Fonts**: Inter & JetBrains Mono (Google Fonts)

## 📁 Project Structure

```
cyberinterlix/
├── public/
│   ├── cyberintelix-favicon.svg   # Website favicon
│   ├── cyberintelix-horizontal.svg# Horizontal logo variant
│   ├── cyberintelix-logo.svg      # Main company logo
│   ├── cyberintelix_about.png     # About page preview image
│   ├── cyberintelix_contact.png   # Contact page preview image
│   ├── cyberintelix_home.png      # Home page preview image
│   └── cyberintelix_services.png  # Services page preview image
├── src/
│   ├── components/
│   │   ├── CyberGrid.jsx          # Animated background grid
│   │   ├── Footer.jsx             # Site footer with links
│   │   ├── Layout.jsx             # Main layout wrapper
│   │   ├── Navbar.jsx             # Navigation with responsive menu
│   │   ├── ResponsiveParallax.jsx # Responsive parallax component
│   │   └── SmoothScroll/
│   │       └── SmoothScroll.jsx   # Smooth scrolling component
│   ├── pages/
│   │   ├── About.jsx              # About page with team & company info
│   │   ├── Contact.jsx            # Contact page with forms
│   │   ├── Home.jsx               # Homepage with hero & services
│   │   └── Services.jsx           # Detailed services page
│   ├── styles/
│   │   └── cyber.css              # Additional cyberpunk styles
│   ├── App.css                    # Main application styles
│   ├── App.jsx                    # Main app component with routing
│   ├── index.css                  # Global styles and CSS imports
│   └── main.jsx                   # Application entry point
├── eslint.config.js               # ESLint configuration
├── index.html                     # Main HTML template
├── package.json                   # Dependencies and scripts
├── README.md                      # Project documentation
└── vite.config.js                 # Vite build configuration
```

## 🖼️ Assets & Branding

The project includes comprehensive branding assets:

### Logo Assets

- **cyberintelix-logo.svg**: Main company logo
- **cyberintelix-horizontal.svg**: Horizontal logo variant for headers
- **cyberintelix-favicon.svg**: Website favicon

### Page Previews

- **cyberintelix_home.png**: Homepage preview/mockup
- **cyberintelix_about.png**: About page preview/mockup
- **cyberintelix_services.png**: Services page preview/mockup
- **cyberintelix_contact.png**: Contact page preview/mockup

## 🎨 Design Features

### Color Palette

- **Primary**: `#00ffff` (Cyan/Electric Blue)
- **Secondary**: `#ff0080` (Hot Pink/Magenta)
- **Accent**: `#00ff41` (Neon Green)
- **Background**: `#000000` (Pure Black)
- **Card Background**: `#111111` (Dark Gray)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#cccccc` (Light Gray)

### Typography

- **Primary Font**: Inter (Clean, modern sans-serif)
- **Monospace Font**: JetBrains Mono (For code/technical elements)

### Effects

- **Glitch Animation**: Text glitch effects for cyberpunk feel
- **Neon Glow**: CSS text-shadow for neon lighting effects
- **Cyber Grid**: Animated background grid pattern
- **Floating Particles**: Animated particles for depth
- **Parallax Scrolling**: Background parallax on scroll

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd cyberinterlix
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Lint code**

   ```bash
   npm run lint
   ```

5. **Build for production**

   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 📱 Pages & Routing

### Home (`/`)

- Hero section with company introduction
- Services overview cards
- Statistics and achievements
- Call-to-action sections

### About (`/about`)

- Company mission and values
- Team member profiles
- Company timeline/milestones
- Certifications and expertise

### Services (`/services`)

- Detailed service descriptions
- Interactive service selection
- Process workflows
- Pricing information

### Contact (`/contact`)

- Multiple contact methods
- Interactive contact form
- Emergency hotline information
- Business hours and location

## 🎯 Key Components

### Navbar

- Responsive navigation with mobile hamburger menu
- Active route highlighting
- Smooth scroll-based transparency effects
- Company logo with glow effects

### CyberGrid

- Animated background grid pattern
- Floating particle effects
- Cyberpunk aesthetic elements

### ResponsiveParallax

- Responsive parallax scrolling effects
- Optimized for different screen sizes
- Smooth performance across devices

### Cards

- Hover effects with neon border glow
- Gradient top borders on hover
- Smooth animations and transitions

### Forms

- Custom styled form controls
- Cyberpunk input design
- Form validation and submission handling

## 📐 Responsive Design

The website is fully responsive with breakpoints at:

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

### Mobile Features

- Collapsible navigation menu
- Touch-friendly buttons and links
- Optimized grid layouts
- Adjusted typography scaling

## 🔧 Customization

### Colors

Update the CSS custom properties in `src/App.css`:

```css
:root {
  --primary-color: #00ffff;
  --secondary-color: #ff0080;
  --accent-color: #00ff41;
  /* ... other colors */
}
```

### Fonts

Modify the font imports in `src/index.css` or `src/App.css`:

```css
@import url("https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700;800&display=swap");
```

### Content

- Update company information in component files
- Modify service descriptions in `src/pages/Services.jsx`
- Change team information in `src/pages/About.jsx`
- Update contact details in `src/pages/Contact.jsx`
- Replace logo files in `public/` directory with your own branding

## 🚀 Deployment

### Build Process

```bash
npm run build
```

### Deployment Options

- **Netlify**: Connect GitHub repository for automatic deployments
- **Vercel**: Deploy with Vercel CLI or GitHub integration
- **Static Hosting**: Upload `dist/` folder to any static hosting service

### Environment Variables

For production deployment, consider adding:

- Contact form endpoints
- Analytics tracking IDs
- API keys (if needed)

## 📊 Performance

The website is optimized for:

- **Fast Loading**: Vite build optimization
- **Minimal Bundle Size**: Tree-shaking and code splitting
- **Efficient Animations**: Hardware-accelerated CSS transforms
- **Image Optimization**: SVG graphics for scalability

## 🧪 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **CSS Features**: CSS Grid, Flexbox, Custom Properties
- **JavaScript**: ES2020+ features

## 🔒 Security Features

As a cybersecurity company website, consider implementing:

- HTTPS enforcement
- Content Security Policy headers
- Input sanitization for forms
- Rate limiting for contact forms

## 📄 License

This project is created for CyberInterlix company. All rights reserved.

## 🤝 Contributing

For internal development:

1. Create feature branches from main
2. Follow existing code style and conventions
3. Test responsive design on multiple devices
4. Ensure accessibility compliance

## 📞 Support

For technical support or questions about the website:

- Email: dev@cyberinterlix.com
- Internal Slack: #website-dev

---

**Built with ❤️ for cybersecurity excellence**
