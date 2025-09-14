# EmailJS Setup Guide for CyberInterlix Contact Form

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Set Up Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Copy the **Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this template structure:

```
Subject: New Contact Form Submission - CyberInterlix

From: {{from_name}} ({{from_email}})
Company: {{company}}
Phone: {{phone}}
Service Interest: {{service}}
Urgency: {{urgency}}

Message:
{{message}}

---
This message was sent via the CyberInterlix contact form.
Reply to: {{reply_to}}
```

4. Save the template and copy the **Template ID**

## Step 4: Get Public Key

1. Go to **Account** > **General**
2. Copy your **Public Key**

## Step 5: Environment Configuration

1. Create a `.env` file in your project root:
```bash
cp .env.example .env
```

2. Update the `.env` file with your EmailJS credentials:
```env
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id  
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
```

## Step 6: Template Variables

Make sure your EmailJS template includes these variables:
- `{{from_name}}` - Contact's name
- `{{from_email}}` - Contact's email
- `{{company}}` - Company name
- `{{phone}}` - Phone number
- `{{service}}` - Selected service
- `{{message}}` - Message content
- `{{urgency}}` - Urgency level
- `{{reply_to}}` - Reply-to email
- `{{to_name}}` - Recipient name (CyberInterlix Team)

## Step 7: Test the Integration

1. Start your development server:
```bash
npm run dev
```

2. Navigate to the contact page
3. Fill out and submit the form
4. Check your email for the message

## Step 8: Deploy Configuration

For production deployment (Netlify):

1. In your Netlify dashboard, go to **Site Settings** > **Environment Variables**
2. Add the three EmailJS environment variables:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

## Security Notes

- Never commit your `.env` file to version control
- The `.env.example` file shows the structure without actual credentials
- Environment variables prefixed with `VITE_` are exposed to the client
- EmailJS public keys are designed to be client-side safe

## Troubleshooting

### Common Issues:

1. **Form not sending**: Check browser console for errors
2. **Template not found**: Verify template ID is correct
3. **Service not found**: Verify service ID is correct
4. **Invalid public key**: Verify public key is correct

### Debug Steps:

1. Check environment variables are loading:
```javascript
console.log('Service ID:', import.meta.env.VITE_EMAILJS_SERVICE_ID);
```

2. Check EmailJS response in network tab
3. Verify template variables match your EmailJS template

## EmailJS Limits

- Free tier: 200 emails/month
- Paid plans available for higher volumes
- Rate limiting: ~10 emails per minute

## Support

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: Available in your dashboard
