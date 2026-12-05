# LIVINTINFRA Website Setup Guide

This guide will help you set up the LIVINTINFRA interior design website locally and deploy it to production.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account
- Email service (Gmail with App Password recommended)

## Quick Start

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd livint-website
   npm run install-all
   ```

2. **Set up Supabase Database**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run the schema from `database/schema.sql`
   - Note your project URL and anon key from Settings > API

3. **Configure Environment Variables**
   
   **Server (.env in server/ directory):**
   ```env
   PORT=5000
   NODE_ENV=development
   
   # Supabase Configuration
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_KEY=your_supabase_service_key
   
   # Email Configuration (Gmail example)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=livintinfra@gmail.com
   EMAIL_PASS=your_gmail_app_password
   EMAIL_FROM=livintinfra@gmail.com
   
   # Frontend URL
   CLIENT_URL=http://localhost:3000
   ```

4. **Start Development Servers**
   ```bash
   npm run dev
   ```
   
   This will start:
   - Backend server on http://localhost:5000
   - Frontend React app on http://localhost:3000

## Detailed Setup Instructions

### 1. Supabase Setup

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose organization and enter project details
   - Wait for project to be created

2. **Set up Database**
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the entire content from `database/schema.sql`
   - Click "Run" to execute the schema

3. **Get API Keys**
   - Go to Settings > API
   - Copy the Project URL and anon public key
   - Copy the service_role secret key (for admin operations)

### 2. Email Configuration

**For Gmail:**
1. Enable 2-factor authentication on your Google account
2. Generate an App Password:
   - Go to Google Account settings
   - Security > 2-Step Verification > App passwords
   - Generate password for "Mail"
   - Use this password in EMAIL_PASS

**For other email providers:**
- Update EMAIL_HOST and EMAIL_PORT accordingly
- Ensure SMTP is enabled

### 3. Environment Variables

Create `.env` files in both server and client directories:

**server/.env:**
```env
PORT=5000
NODE_ENV=development

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=livintinfra@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=livintinfra@gmail.com

# Frontend
CLIENT_URL=http://localhost:3000
```

### 4. Development

```bash
# Install all dependencies
npm run install-all

# Start both servers
npm run dev

# Or start individually
npm run server  # Backend only
npm run client  # Frontend only
```

### 5. Production Deployment

**Backend (Node.js):**
- Deploy to Heroku, Railway, or similar
- Set environment variables in hosting platform
- Update CLIENT_URL to your frontend domain

**Frontend (React):**
- Build: `cd client && npm run build`
- Deploy to Netlify, Vercel, or similar
- Update proxy settings if needed

**Environment Variables for Production:**
- Update NODE_ENV to "production"
- Use production database URLs
- Update CLIENT_URL to production domain
- Use production email credentials

## Features Included

### Frontend Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ Smooth animations with Framer Motion
- ✅ Interactive forms with validation
- ✅ Image galleries with filtering
- ✅ SEO optimized
- ✅ Toast notifications

### Backend Features
- ✅ RESTful API with Express.js
- ✅ Supabase database integration
- ✅ Email notifications
- ✅ Form validation
- ✅ Rate limiting
- ✅ Security headers
- ✅ Error handling

### Pages Included
- ✅ Home page with hero section
- ✅ About us page
- ✅ Services page
- ✅ Design gallery/portfolio
- ✅ Consultation booking form
- ✅ Contact form
- ✅ Blog/articles section

## Customization

### Brand Colors
Update colors in `client/tailwind.config.js`:
```javascript
colors: {
  primary: { /* Dark Blue shades */ },
  teal: { /* Teal shades */ },
  gold: { /* Gold shades */ }
}
```

### Content
- Update company information in components
- Replace placeholder images with actual project photos
- Modify service offerings in Services page
- Update contact information and location

### Database
- Add more sample projects in Supabase
- Customize form fields as needed
- Add additional tables for features like team members

## Troubleshooting

**Common Issues:**

1. **CORS Errors**
   - Ensure CLIENT_URL is correctly set in server .env
   - Check Supabase RLS policies

2. **Email Not Sending**
   - Verify email credentials
   - Check Gmail App Password setup
   - Ensure less secure app access is enabled

3. **Database Connection Issues**
   - Verify Supabase URL and keys
   - Check RLS policies are set correctly
   - Ensure schema was executed properly

4. **Build Errors**
   - Clear node_modules and reinstall
   - Check for missing dependencies
   - Verify environment variables

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments
3. Check Supabase and email service documentation
4. Ensure all environment variables are correctly set

## Next Steps

After basic setup:
1. Add real project images and content
2. Set up Google Analytics
3. Configure SEO meta tags
4. Set up automated backups
5. Add more advanced features as needed
6. Set up monitoring and logging
7. Configure SSL certificates for production