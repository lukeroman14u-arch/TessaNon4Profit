# Tessa's Non-Profit Website

A modern, responsive website for a non-profit organization built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Fully responsive and mobile-friendly
- **Multiple Pages**:
  - Home page with hero section, mission statement, and impact statistics
  - About Us: Organization story and values
  - Services: Detailed description of all programs and services
  - Get Involved: Volunteer opportunities and signup forms
  - Donate: Donation processing and giving options
  - Contact: Contact information and contact form

- **Interactive Forms**:
  - Volunteer signup form with interest and availability selection
  - Donation form with multiple donation options
  - Contact form with subject categorization
  - Form validation and success messages

- **Key Sections**:
  - Mobile navigation with hamburger menu
  - Sticky navigation bar
  - Hero section with call-to-action buttons
  - Impact statistics dashboard
  - Services overview and detailed service descriptions
  - Volunteer opportunities showcase
  - Donation impact breakdown
  - Office hours and multiple contact methods
  - Comprehensive footer with quick links

## Project Structure

```
TessaNon4Profit/
├── index.html                 # Home page
├── pages/
│   ├── about.html            # About Us page
│   ├── services.html         # Services page
│   ├── get-involved.html     # Volunteer page
│   ├── donate.html           # Donation page
│   └── contact.html          # Contact page
├── assets/
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   └── js/
│       └── main.js           # JavaScript functionality
└── README.md                 # This file
```

## Getting Started

### Option 1: Open in Browser
1. Navigate to the project directory
2. Open `index.html` in your web browser

### Option 2: Use a Local Server

#### Using Python (Python 3):
```bash
cd /workspaces/TessaNon4Profit
python -m http.server 8000
```
Then open `www.tessanon4profit.org` in your browser

#### Using Node.js (http-server):
```bash
npm install -g http-server
cd /workspaces/TessaNon4Profit
http-server
```

#### Using Live Server (VS Code):
1. Install the Live Server extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Customization Guide

### Update Organization Information

#### Contact Information
Edit `/pages/contact.html`:
- Replace phone numbers with your contact numbers
- Update email addresses
- Change office address
- Update office hours

#### Navigation Links
All navigation links are in the navbar section of each HTML file

#### Mission and Content
Edit the relevant sections in:
- `index.html` - Home page content
- `pages/about.html` - Organization story and values
- `pages/services.html` - Service descriptions
- `pages/donate.html` - Donation impact information

### Customize Colors

Edit `/assets/css/style.css` color variables:
```css
:root {
    --primary-color: #2c3e50;      /* Main color */
    --secondary-color: #e74c3c;    /* Accent color (CTA buttons) */
    --accent-color: #3498db;       /* Accent highlights */
    --light-bg: #ecf0f1;           /* Light background */
}
```

### Update Logo/Branding
The organization name appears in:
- Navigation bar (all pages)
- Hero section
- Footer

Replace "Tessa's Non-Profit" with your organization name

## Form Handling

The forms on the website currently display success messages and log data to the browser console. To make forms fully functional, you'll need to:

### Option 1: Email Service Integration
Connect to an email service like:
- Formspree
- EmailJS
- SendinBlue
- Mailgun

### Option 2: Backend Integration
Create a backend endpoint to handle form submissions and store data in a database

### Example using Formspree:
Replace the form submission handler in `assets/js/main.js`:
```javascript
// Update form action to Formspree
form.setAttribute('action', 'https://formspree.io/f/YOUR_FORM_ID');
form.setAttribute('method', 'POST');
```

## Features Overview

### Navigation
- Sticky navbar that stays visible while scrolling
- Mobile-responsive hamburger menu
- Active page highlighting
- Quick access to Donate button

### Home Page
- Eye-catching hero section
- Mission statement
- Impact statistics (4 key metrics)
- Featured services preview
- Call-to-action section

### About Page
- Organization story
- Core values (4 sections)
- Team information
- Ways to get involved

### Services Page
- Detailed service cards (6 services)
- Service descriptions
- Quick access information

### Get Involved Page
- Volunteer application form
- Volunteer opportunity cards
- Alternative ways to help

### Donate Page
- Donation impact breakdown
- Multiple donation amount buttons
- Donation form with recurring option
- Additional giving options
- Tax information

### Contact Page
- Contact information (address, phone, email)
- Contact form
- Office hours
- Social media links

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Images**: Add optimized images to enhance visual appeal
2. **Caching**: Implement browser caching for static assets
3. **Minification**: Minify CSS and JavaScript for production
4. **CDN**: Use a CDN for faster content delivery

## Accessibility Features

- Semantic HTML structure
- ARIA-friendly form labels
- Keyboard navigation support
- Color contrast compliant
- Mobile touch-friendly buttons

## Next Steps

1. **Add Images**: Add your organization's logo and service images
2. **Form Backend**: Set up form submission handling
3. **Analytics**: Add Google Analytics for tracking
4. **SEO**: Update meta tags and add OG tags for social sharing
5. **Hosting**: Deploy to a web host (GitHub Pages, Netlify, Vercel, etc.)
6. **Domain**: Register a custom domain
7. **Email**: Set up a professional email address

## Deployment

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git push -u origin main
```
Enable GitHub Pages in repository settings

### Netlify
1. Connect your GitHub repository
2. Netlify will auto-deploy on commits

### Other Hosting
Upload files via FTP or your hosting provider's file manager

## Support & Customization

For further customization or support:
- Modify CSS variables for theme changes
- Edit HTML content sections directly
- Update JavaScript for additional interactivity
- Add external libraries as needed

## License

This template is provided as-is for non-profit use.

## Notes

- All form submissions currently log to browser console
- Implement a backend for persistent data storage
- Add SSL certificate when deploying to production
- Update contact information before going live
- Test all forms before launch
