# Email Setup Instructions

This guide will help you configure email functionality for the contact form using your GoDaddy email account.

## Step 1: Create Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```env
# GoDaddy SMTP Settings
SMTP_HOST=smtpout.secureserver.net
SMTP_PORT=465

# Your GoDaddy email credentials
SMTP_USER=services@ssclaritycore.com
SMTP_PASSWORD=your-email-password

# The email address where contact form submissions will be sent
RECIPIENT_EMAIL=services@ssclaritycore.com
```

## Step 2: Get Your GoDaddy Email Settings

### For Standard GoDaddy Email Accounts:
- **SMTP Host**: `smtpout.secureserver.net`
- **SMTP Port**: `465` (SSL) or `587` (TLS)
- **Username**: Your full email address (e.g., `contact@yourdomain.com`)
- **Password**: Your email account password

### For GoDaddy Office 365 Email:
- **SMTP Host**: `smtp.office365.com`
- **SMTP Port**: `587`
- **Username**: Your full email address
- **Password**: Your email account password

## Step 3: Fill in Your Values

Replace the placeholder values in `.env.local`:
- `your-email@yourdomain.com` - Your actual GoDaddy email address
- `your-email-password` - Your email account password

## Step 4: Test the Contact Form

1. Start your development server: `npm run dev`
2. Navigate to the contact page
3. Fill out and submit the form
4. Check your email inbox for the submission

## Security Notes

- Never commit `.env.local` to version control (it's already in `.gitignore`)
- Keep your email password secure
- Consider using an app-specific password if your email provider supports it

## Troubleshooting

If emails aren't sending:
1. Verify your SMTP credentials are correct
2. Check that your GoDaddy email account is active
3. Ensure port 465 or 587 isn't blocked by your firewall
4. Check the server logs for error messages
5. For Office 365, you may need to enable "Less secure app access" or use an app password


