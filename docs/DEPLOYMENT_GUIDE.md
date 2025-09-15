# Deployment Guide - Cyber Awareness Quiz Portal

## Overview
This guide provides step-by-step instructions for deploying the Cyber Awareness Quiz Portal to production environments. The application is designed to be deployed as a static single-page application (SPA) with modern hosting platforms.

---

## Prerequisites

### Development Environment
- **Node.js**: Version 18.x or higher
- **npm**: Version 8.x or higher
- **Git**: For version control
- **Modern Browser**: For testing and development

### Accounts Required
- **GitHub Account**: For code repository hosting
- **Netlify Account**: For frontend deployment (recommended)
- **Domain Provider**: Optional, for custom domain

---

## Local Development Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd cyber-awareness-quiz-portal
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

---

## Deployment Options

## Option 1: Netlify Deployment (Recommended)

### Automatic Deployment from Git

1. **Push Code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Sign in with GitHub account
   - Click "New site from Git"
   - Select your repository

3. **Configure Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18.x`

4. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically build and deploy your site
   - You'll receive a unique URL (e.g., `https://amazing-site-123456.netlify.app`)

### Manual Deployment

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder to the deployment area
   - Your site will be live immediately

### Custom Domain Setup (Optional)

1. **Purchase Domain**
   - Buy a domain from providers like Namecheap, GoDaddy, or Google Domains

2. **Configure DNS**
   - In Netlify dashboard, go to "Domain settings"
   - Add your custom domain
   - Update DNS records at your domain provider:
     ```
     Type: CNAME
     Name: www
     Value: your-site-name.netlify.app
     
     Type: A
     Name: @
     Value: 75.2.60.5
     ```

3. **Enable HTTPS**
   - Netlify automatically provides SSL certificates
   - HTTPS will be enabled within 24 hours

---

## Option 2: Vercel Deployment

### Automatic Deployment

1. **Push to GitHub** (same as Netlify)

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository

3. **Configure Settings**
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Output directory: `dist`

4. **Deploy**
   - Click "Deploy"
   - Your site will be live at a Vercel URL

---

## Option 3: GitHub Pages

### Setup GitHub Actions

1. **Create Workflow File**
   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   
   on:
     push:
       branches: [ main ]
   
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         
         - name: Setup Node.js
           uses: actions/setup-node@v2
           with:
             node-version: '18'
             
         - name: Install dependencies
           run: npm install
           
         - name: Build
           run: npm run build
           
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

2. **Enable GitHub Pages**
   - Go to repository settings
   - Navigate to "Pages" section
   - Select "gh-pages" branch as source

---

## Environment Configuration

### Environment Variables

For production deployment, you may need to configure environment variables:

1. **Create Environment File**
   ```bash
   # .env.production
   VITE_APP_TITLE=Cyber Awareness Quiz Portal
   VITE_API_URL=https://api.yoursite.com
   VITE_ANALYTICS_ID=your-analytics-id
   ```

2. **Configure in Hosting Platform**
   
   **Netlify**:
   - Go to Site settings → Environment variables
   - Add each variable with its value
   
   **Vercel**:
   - Go to Project settings → Environment Variables
   - Add variables for Production environment

### Build Optimization

The production build includes several optimizations:

- **Code Splitting**: Automatic code splitting for better performance
- **Tree Shaking**: Removes unused code from bundles
- **Minification**: Compresses JavaScript and CSS files
- **Asset Optimization**: Optimizes images and other assets

---

## Performance Optimization

### Bundle Analysis

1. **Analyze Bundle Size**
   ```bash
   npm run build -- --analyze
   ```

2. **Optimize Large Dependencies**
   - Use dynamic imports for large libraries
   - Implement lazy loading for components
   - Consider alternative smaller libraries

### Caching Strategy

1. **Static Asset Caching**
   - Configure long-term caching for static assets
   - Use content-based hashing for cache busting

2. **Service Worker** (Future Enhancement)
   ```bash
   npm install vite-plugin-pwa
   ```

---

## Monitoring and Analytics

### Performance Monitoring

1. **Lighthouse CI**
   Add to your GitHub Actions:
   ```yaml
   - name: Lighthouse CI
     run: |
       npm install -g @lhci/cli
       lhci autorun
   ```

2. **Web Vitals Tracking**
   Implement Core Web Vitals monitoring:
   ```javascript
   import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';
   
   getCLS(console.log);
   getFID(console.log);
   getFCP(console.log);
   getLCP(console.log);
   getTTFB(console.log);
   ```

### Error Tracking

1. **Error Boundary Implementation**
   Already implemented in the application for error handling

2. **External Error Tracking** (Optional)
   - Integrate with Sentry, LogRocket, or similar services
   - Add error tracking to production builds

---

## Security Considerations

### HTTPS Configuration

1. **Force HTTPS**
   Most hosting platforms automatically redirect HTTP to HTTPS

2. **Security Headers**
   Configure security headers in `netlify.toml`:
   ```toml
   [[headers]]
     for = "/*"
     [headers.values]
       X-Frame-Options = "DENY"
       X-XSS-Protection = "1; mode=block"
       X-Content-Type-Options = "nosniff"
       Referrer-Policy = "strict-origin-when-cross-origin"
   ```

### Content Security Policy

Add CSP headers for additional security:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src 'self' fonts.gstatic.com; img-src 'self' data: https:;"
```

---

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Review build logs for specific errors

2. **Routing Issues (404 on Refresh)**
   Add redirect rules for SPA routing:
   
   **Netlify** (`public/_redirects`):
   ```
   /*    /index.html   200
   ```
   
   **Vercel** (`vercel.json`):
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

3. **Performance Issues**
   - Optimize images and assets
   - Implement code splitting
   - Use CDN for static assets

### Debug Mode

Enable debug mode for troubleshooting:
```bash
# Development
npm run dev -- --debug

# Build with source maps
npm run build -- --sourcemap
```

---

## Maintenance

### Regular Updates

1. **Dependency Updates**
   ```bash
   npm audit
   npm update
   ```

2. **Security Patches**
   ```bash
   npm audit fix
   ```

### Backup Strategy

1. **Code Backup**
   - Repository is backed up on GitHub
   - Consider multiple remote repositories

2. **Deployment Backup**
   - Most hosting platforms maintain deployment history
   - Keep local backups of production builds

### Monitoring

1. **Uptime Monitoring**
   - Use services like UptimeRobot or Pingdom
   - Set up alerts for downtime

2. **Performance Monitoring**
   - Regular Lighthouse audits
   - Monitor Core Web Vitals
   - Track user experience metrics

---

## Scaling Considerations

### Traffic Growth

1. **CDN Implementation**
   - Most hosting platforms include CDN
   - Consider additional CDN for global performance

2. **Caching Strategy**
   - Implement aggressive caching for static assets
   - Use service workers for offline functionality

### Feature Expansion

1. **Backend Integration**
   - Plan for API integration
   - Consider serverless functions for dynamic features

2. **Database Integration**
   - Prepare for user data persistence
   - Plan authentication and user management

---

## Conclusion

The Cyber Awareness Quiz Portal is designed for easy deployment and scaling. The static nature of the application makes it suitable for various hosting platforms, with Netlify being the recommended option for its simplicity and feature set.

Regular monitoring, updates, and performance optimization will ensure the application continues to provide an excellent user experience as it grows and evolves.

For additional support or questions about deployment, refer to the hosting platform documentation or contact the development team.

---

**Last Updated**: January 2025  
**Version**: 1.0  
**Supported Platforms**: Netlify, Vercel, GitHub Pages, AWS S3, Azure Static Web Apps