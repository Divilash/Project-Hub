# Email Setup Instructions

Your form is now configured to send emails to **sriramdivilash@gmail.com** when users submit requests!

## Quick Setup (5 minutes)

1. **Get Your Free Web3Forms Access Key:**
   - Go to: https://web3forms.com
   - Click "Get Started Free"
   - Sign up with your email (sriramdivilash@gmail.com)
   - Verify your email
   - You'll receive your **Access Key**

2. **Add Your Access Key to the Code:**
   - Open: `pages/RequestPage.tsx`
   - Find line with: `formDataObj.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY');`
   - Replace `'YOUR_WEB3FORMS_ACCESS_KEY'` with your actual key
   - Example: `formDataObj.append('access_key', 'abc123-your-key-here');`

3. **Test It:**
   - Go to http://localhost:3000/request
   - Fill out and submit the form
   - Check your Gmail inbox!

## What Happens:
- User fills form → Submits
- Form data is sent to Web3Forms API
- Web3Forms forwards email to: **sriramdivilash@gmail.com**
- You receive formatted email with all form details
- User sees success message

## Email Format:
You'll receive emails with:
- **Subject:** New Project Request from [Student Name]
- **From:** ProjHub - Student Project Platform
- **Contains:**
  - Name
  - Email
  - College
  - Project Type
  - Deadline
  - Budget Range
  - Help Type
  - Description

## Features:
✓ Free forever (unlimited submissions)
✓ No backend needed
✓ Spam protection included
✓ Mobile-friendly forms
✓ File attachments support (if needed later)

## Alternative Options:
If you prefer a different service:
- **Formspree**: https://formspree.io
- **EmailJS**: https://www.emailjs.com
- **GetForm**: https://getform.io

All are free and easy to set up!
