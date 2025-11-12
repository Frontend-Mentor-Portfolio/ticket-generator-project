# Complete Setup Guide - Coding Conf Ticket Generator

This guide will help you set up the complete application with payment processing.

## Project Structure

```
TIcket Generator Project/
├── src/                    # Frontend (React + Vite)
│   ├── components/
│   ├── services/
│   └── assets/
├── server/                 # Backend (Node.js + Express)
│   ├── models/
│   ├── routes/
│   └── utils/
└── SETUP_GUIDE.md
```

## Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local or Atlas account)
- **Stripe Account** (free test account)
- **Gmail Account** (for sending emails) or other email service

---

## Part 1: Backend Setup

### Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 2: Set Up MongoDB

**Option A: Local MongoDB**
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB:
   ```bash
   mongod
   ```

**Option B: MongoDB Atlas (Recommended - Free)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password

### Step 3: Set Up Stripe

1. Create account at https://stripe.com
2. Go to https://dashboard.stripe.com/test/apikeys
3. Copy your **Publishable key** (starts with `pk_test_`)
4. Copy your **Secret key** (starts with `sk_test_`)
5. Save these for later

### Step 4: Set Up Stripe Webhooks (for local development)

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login to Stripe CLI:
   ```bash
   stripe login
   ```
3. Forward webhooks to your local server:
   ```bash
   stripe listen --forward-to localhost:5000/api/stripe/webhook
   ```
4. Copy the webhook signing secret (starts with `whsec_`)

### Step 5: Set Up Email Service

**Gmail Setup:**
1. Enable 2-Step Verification on your Gmail account
2. Go to https://myaccount.google.com/apppasswords
3. Create a new App Password
4. Copy the 16-character password

**Alternative Services:**
- SendGrid: https://sendgrid.com
- Mailgun: https://www.mailgun.com
- AWS SES: https://aws.amazon.com/ses

### Step 6: Configure Backend Environment

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your credentials:
   ```env
   PORT=5000
   NODE_ENV=development
   
   # MongoDB
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/coding-conf
   
   # Stripe
   STRIPE_SECRET_KEY=sk_test_your_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   
   # Email
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   
   # Frontend URL
   CLIENT_URL=http://localhost:5173
   
   # Ticket Price (in cents)
   TICKET_PRICE=5000
   ```

### Step 7: Start Backend Server

```bash
npm run dev
```

Server should start on http://localhost:5000

Test it: http://localhost:5000/api/health

---

## Part 2: Frontend Setup

### Step 1: Install Frontend Dependencies

```bash
# From project root
npm install
```

### Step 2: Configure Frontend Environment

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env`:
   ```env
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key
   VITE_API_URL=http://localhost:5000/api
   ```

### Step 3: Start Frontend Development Server

```bash
npm run dev
```

Frontend should start on http://localhost:5173 (or 5174, 5175)

---

## Part 3: Testing the Application

### Test Payment Flow

1. Open http://localhost:5173 in your browser
2. Fill out the registration form:
   - Upload an avatar image
   - Enter your name
   - Enter your email
   - Enter your GitHub username
3. Click "Generate My Ticket"
4. You'll be redirected to Stripe Checkout
5. Use test card: **4242 4242 4242 4242**
   - Expiry: Any future date
   - CVC: Any 3 digits
   - ZIP: Any 5 digits
6. Complete payment
7. You'll be redirected back with your ticket!
8. Check your email for the ticket confirmation

### More Test Cards

- **Success**: 4242 4242 4242 4242
- **Declined**: 4000 0000 0000 0002
- **Requires Authentication**: 4000 0025 0000 3155

Full list: https://stripe.com/docs/testing

### Verify Webhooks

In the terminal running `stripe listen`, you should see:
```
✔ Received event checkout.session.completed
```

---

## Part 4: QR Code Scanning

The QR code on each ticket contains JSON data with:
- Ticket ID
- Full Name
- Email
- GitHub Username
- Event Details
- Registration Timestamp

### To Verify a Ticket:

**Option 1: API Endpoint**
```bash
curl -X POST http://localhost:5000/api/tickets/verify \
  -H "Content-Type: application/json" \
  -d '{"ticketId": "TICKET-..."}'
```

**Option 2: Build a Scanner App**
Use any QR code scanner library to scan and decode the JSON data.

---

## Part 5: Admin Dashboard (Optional)

View all registrations:
```bash
curl http://localhost:5000/api/tickets/admin/all
```

**Note:** In production, add authentication to this endpoint!

---

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists in `server/` directory
- Check for port conflicts (5000)

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

### Stripe Checkout not working
- Verify `VITE_STRIPE_PUBLISHABLE_KEY` is correct
- Check browser console for errors
- Ensure you're using test keys (pk_test_...)

### Webhooks not firing
- Ensure `stripe listen` is running
- Check webhook secret in backend `.env`
- Verify endpoint is `/api/stripe/webhook`

### Email not sending
- Verify Gmail app password (not regular password)
- Check email credentials in backend `.env`
- Look for errors in server console

### Payment succeeds but no ticket
- Check webhook is working
- Verify MongoDB connection
- Check server logs for errors

---

## Production Deployment

### Backend (Heroku/Railway/Render)

1. Set all environment variables in platform dashboard
2. Use production Stripe keys
3. Use MongoDB Atlas (not local)
4. Set up production webhook endpoint
5. Enable HTTPS

### Frontend (Netlify/Vercel)

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Deploy `dist/` folder
3. Set environment variables
4. Update `CLIENT_URL` in backend

### Important for Production:

- ✅ Use production Stripe keys
- ✅ Enable HTTPS everywhere
- ✅ Add rate limiting
- ✅ Add authentication for admin endpoints
- ✅ Set up proper error logging
- ✅ Configure CORS properly
- ✅ Use environment-specific URLs

---

## Environment Variables Summary

### Backend (.env in server/)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
CLIENT_URL=http://localhost:5173
TICKET_PRICE=5000
```

### Frontend (.env in root/)
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_API_URL=http://localhost:5000/api
```

---

## Support

For issues or questions:
- Check server logs: `server/` terminal
- Check browser console: DevTools → Console
- Review Stripe dashboard: https://dashboard.stripe.com/test/logs
- Check MongoDB logs

---

## Next Steps

1. ✅ Test the complete payment flow
2. ✅ Customize ticket price in backend `.env`
3. ✅ Customize email template in `server/utils/emailService.js`
4. ✅ Add your branding/logo
5. ✅ Deploy to production when ready

**Happy Coding! 🚀**
