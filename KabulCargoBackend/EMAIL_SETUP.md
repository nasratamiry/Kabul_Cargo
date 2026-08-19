# Email Configuration Guide

## Gmail Setup for Contact Form

To enable email notifications for contact form submissions, follow these steps:

### 1. Create Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** → **2-Step Verification** (enable if not already enabled)
3. Scroll down to **App passwords**
4. Select app: **Mail**
5. Select device: **Other (Custom name)** → Enter "Django Logistics Backend"
6. Click **Generate**
7. Copy the 16-character password (it will look like: `xxxx xxxx xxxx xxxx`)

### 2. Update .env File

Create or update your `.env` file with the following settings:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_NAME=logistics_db
DATABASE_USER=root
DATABASE_PASSWORD=your-mysql-password
DATABASE_HOST=localhost
DATABASE_PORT=3306

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=xxxx-xxxx-xxxx-xxxx
DEFAULT_FROM_EMAIL=noreply@logistics.com
CONTACT_EMAIL_RECIPIENT=vipmb002@gmail.com
```

**Important:**
- Replace `your-email@gmail.com` with your actual Gmail address
- Replace `xxxx-xxxx-xxxx-xxxx` with the App Password you generated
- The `CONTACT_EMAIL_RECIPIENT` is where contact form messages will be sent (currently: vipmb002@gmail.com)

### 3. Test Email Sending

After configuring, restart the Django server and submit a test contact form:

```bash
curl -X POST http://localhost:8000/api/v1/contact/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "company": "Test Company",
    "message": "This is a test message"
  }'
```

Check the server console output for:
- `Email sent successfully to vipmb002@gmail.com` (success)
- `Failed to send email: ...` (error with details)

### 4. Common Issues

**Issue: SMTPAuthenticationError**
- Solution: Make sure you're using an App Password, not your regular Gmail password
- Solution: Enable 2-Step Verification in your Google Account

**Issue: SMTPServerDisconnected**
- Solution: Check your internet connection
- Solution: Verify EMAIL_HOST and EMAIL_PORT are correct

**Issue: No email received**
- Solution: Check spam/junk folder
- Solution: Verify CONTACT_EMAIL_RECIPIENT is correct
- Solution: Check server console for error messages

### 5. Production Deployment

For production, consider using:
- **SendGrid** (free tier: 100 emails/day)
- **Mailgun** (free tier: 5,000 emails/month)
- **Amazon SES** (very cheap, reliable)

Update settings accordingly:

```python
# Example for SendGrid
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.sendgrid.net'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = 'apikey'
EMAIL_HOST_PASSWORD = 'your-sendgrid-api-key'
```

### 6. Disable Email in Development (Optional)

If you want to test without sending real emails:

```env
# In .env for development
EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
```

This will print emails to the console instead of sending them.

### 7. Current Configuration

The contact form will:
- Accept submissions from anyone (no authentication required)
- Save the message to the database
- Send an email notification to `vipmb002@gmail.com`
- Return a success response with the saved message data

All contact messages can be viewed and managed through the Django admin panel at:
http://localhost:8000/admin/contact/contactmessage/
