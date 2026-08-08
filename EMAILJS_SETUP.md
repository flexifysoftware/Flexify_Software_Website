# EmailJS Setup Instructions for Contact Form

## Overview
The contact form is now integrated with EmailJS to send emails directly from the browser.

## Setup Steps

### 1. Install EmailJS Package
Run this command (use --legacy-peer-deps due to React version conflict):
```bash
npm install @emailjs/browser --legacy-peer-deps
```

### 2. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### 3. Create Email Service
1. Go to **Email Services** in your EmailJS dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email
5. Copy the **Service ID** (you'll need this)

### 4. Create Email Template
1. Go to **Email Templates** in your EmailJS dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:** New Contact Form Submission from {{from_name}}

**Content:**
```
Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Company: {{company}}
Project Type: {{project_type}}
Budget: {{budget}}

Message:
{{message}}
```

4. Save the template and copy the **Template ID**

### 5. Get Your Public Key
1. Go to **Account** > **General**
2. Find your **Public Key** (also called User ID)
3. Copy it

### 6. Update App.tsx
Open `src/app/App.tsx` and find the `ContactPage` function. Replace these values:

```typescript
const SERVICE_ID = 'YOUR_SERVICE_ID';      // Replace with your Service ID
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';    // Replace with your Template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';      // Replace with your Public Key
```

### 7. Test the Contact Form
1. Run your development server: `npm run dev`
2. Navigate to the Contact page
3. Fill out and submit the form
4. Check the email address you configured in EmailJS

## Email Addresses
The form will send emails to: **flexifysoftware@gmail.com**

Make sure this email is configured in your EmailJS service settings.

## Free Tier Limits
EmailJS free tier includes:
- 200 emails per month
- 2 email services
- 2 email templates

## Troubleshooting
- If emails aren't sending, check the browser console for errors
- Verify all three IDs (Service, Template, Public Key) are correct
- Make sure your email service is properly connected in EmailJS dashboard
- Check your spam folder for test emails
