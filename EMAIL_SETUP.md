# 📧 Email Service Setup Guide for LIVINTINFRA

## ✅ Current Status
Your email service is **already implemented** and ready to use! When users book consultations, they will automatically receive a professional confirmation email.

## 🔧 Configuration Required

### Step 1: Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable "2-Step Verification"

2. **Generate App Password**:
   - Go to Google Account > Security > 2-Step Verification
   - Scroll down to "App passwords"
   - Select "Mail" and generate a password
   - **Copy this 16-character password** (you'll need it in Step 2)

### Step 2: Update Environment Variables

Edit `server/.env` file and update these values:

```env
# Replace with your actual Gmail address
EMAIL_USER=livintinfra@gmail.com

# Replace with the App Password from Step 1
EMAIL_PASS=your_16_character_app_password

# This can stay as is (used as the "From" address)
EMAIL_FROM=livintinfra@gmail.com
```

### Step 3: Test Email Configuration

Run the test script to verify everything works:

```bash
node test-email.js
```

If successful, you'll see:
- ✅ Test email sent successfully!
- 📬 Check your inbox for the test email

## 📨 What Happens When Users Book Consultations

### Customer Email Features:
- ✅ Professional LIVINTINFRA-branded template
- ✅ Consultation details summary
- ✅ "What happens next" section
- ✅ 24-hour response promise
- ✅ Mobile-friendly design

### Admin Notification Features:
- ✅ Instant notification to your email
- ✅ All client contact information
- ✅ Project details and budget
- ✅ Action required reminder
- ✅ Clickable phone/email links

## 🎨 Email Template Features

### Customer Confirmation Email:
- LIVINTINFRA logo and branding
- Personalized greeting
- Request details in organized table
- Next steps explanation
- Professional footer

### Admin Notification Email:
- Urgent styling with red header
- Complete client information
- Project requirements
- Action required section
- IST timestamp

## 🔍 Troubleshooting

### Common Issues:

1. **"Authentication failed"**
   - Make sure 2FA is enabled on Gmail
   - Use App Password, not regular password
   - Check EMAIL_USER is correct Gmail address

2. **"Connection refused"**
   - Check internet connection
   - Verify EMAIL_HOST=smtp.gmail.com
   - Verify EMAIL_PORT=587

3. **Emails not received**
   - Check spam/junk folder
   - Verify EMAIL_FROM domain
   - Test with test-email.js script

### Alternative Email Providers:

If you prefer not to use Gmail, you can use:

**Outlook/Hotmail:**
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=livintinfra@gmail.com
EMAIL_PASS=your_password
```

**Custom SMTP:**
```env
EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

## 📋 Next Steps

1. ✅ Update EMAIL_USER and EMAIL_PASS in server/.env
2. ✅ Run `node test-email.js` to verify setup
3. ✅ Test consultation booking on your website
4. ✅ Check both customer and admin emails are received

## 🚀 Ready to Go!

Once configured, your consultation booking system will:
- Save requests to Supabase database
- Send professional confirmation emails to customers
- Notify your team instantly
- Provide excellent user experience

The email service is non-blocking, so even if email fails, the consultation request will still be saved to your database.