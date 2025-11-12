# Paystack Setup Guide - Coding Conf Ticket Generator

Complete A-Z guide for setting up the ticket generator with Paystack payment integration.

## 🚀 **Complete Setup Steps**

### **STEP 1: Set Up MongoDB (Database)**

**Using MongoDB Atlas (Free & Recommended):**

1. Go to https://www.mongodb.com/cloud/atlas
2. Click **"Try Free"**
3. Create an account (Google sign-in is fastest)
4. Choose **"M0 Free"** tier
5. Select a cloud provider (AWS recommended)
6. Choose a region close to you
7. Click **"Create Cluster"** (takes 3-5 minutes)

**Once cluster is ready:**

8. Click **"Connect"**
9. Click **"Add Current IP Address"**
10. Create database user:
    - Username: `codingconf`
    - Password: Create a strong password (**save it!**)
11. Click **"Choose a connection method"**
12. Select **"Connect your application"**
13. Copy the connection string:
    ```
    mongodb+srv://codingconf:<password>@cluster0...
    ```
14. **Save this connection string!**

---

### **STEP 2: Set Up Paystack Account**

1. Go to https://paystack.com
2. Click **"Get Started"**
3. Create an account
4. Complete email verification
5. Fill in business information (you can use test mode without full verification)

**Get Your API Keys:**

6. Go to **Settings** → **API Keys & Webhooks**
   - Or visit: https://dashboard.paystack.com/#/settings/developer
7. You'll see:
   - **Test Public Key** (starts with `pk_test_...`)
   - **Test Secret Key** (starts with `sk_test_...`)
8. **Copy both keys** and save them

**Supported Currencies:**
- NGN (Nigerian Naira) - Default
- GHS (Ghanaian Cedi)
- ZAR (South African Rand)
- USD (US Dollar)

---

### **STEP 3: Set Up Email Service (Gmail)**

1. Go to your Gmail account
2. Click profile picture → **"Manage your Google Account"**
3. Go to **"Security"** tab
4. Enable **"2-Step Verification"** (if not already enabled)
5. After enabling 2FA, go back to Security
6. Scroll to **"App passwords"**
   - Or visit: https://myaccount.google.com/apppasswords
7. Select app: **"Mail"**
8. Select device: **"Other"** (type "Coding Conf")
9. Click **"Generate"**
10. **Copy the 16-character password** (no spaces)
11. **Save this password!**

---

### **STEP 4: Configure Backend**

**Navigate to server folder:**

```bash
cd server
```

**Create `.env` file:**

```bash
# Windows PowerShell
Copy-Item .env.example .env

# Or manually create .env file in server folder
```

**Edit `.env` with your credentials:**

```env
PORT=5000
NODE_ENV=development

# MongoDB - Replace with YOUR connection string from Step 1
MONGODB_URI=mongodb+srv://codingconf:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/coding-conf

# Paystack - Replace with YOUR keys from Step 2
PAYSTACK_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE
PAYSTACK_PUBLIC_KEY=pk_test_YOUR_PUBLIC_KEY_HERE

# Email - Replace with YOUR Gmail and app password from Step 3
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password

# Frontend URL (keep as is for local development)
CLIENT_URL=http://localhost:5173

# Ticket Price in kobo/cents
# For NGN: 5000 = ₦50.00
# For USD: 5000 = $50.00
TICKET_PRICE=5000
```

**Important Replacements:**
- `YOUR_PASSWORD` → Your MongoDB password
- `YOUR_SECRET_KEY_HERE` → Your Paystack secret key
- `YOUR_PUBLIC_KEY_HERE` → Your Paystack public key
- `your-email@gmail.com` → Your Gmail address
- `your-16-char-app-password` → Your Gmail app password

---

### **STEP 5: Start Backend Server**

In the `server` folder:

```bash
npm run dev
```

**You should see:**
```
🚀 Server running on http://localhost:5000
✅ MongoDB connected
```

**If you see errors:**
- Check MongoDB connection string
- Verify `.env` file is in `server/` folder
- Ensure all credentials are correct

**Keep this terminal open!**

---

### **STEP 6: Configure Frontend**

**Open a NEW terminal** in the project root:

```bash
# Make sure you're in project root (not server folder)
cd ..
```

**Create frontend `.env` file:**

```bash
# Windows PowerShell
Copy-Item .env.example .env

# Or manually create .env in project root
```

**Edit `.env` in project root:**

```env
# Use your Paystack PUBLIC key (pk_test_...)
VITE_PAYSTACK_PUBLIC_KEY=pk_test_YOUR_PUBLIC_KEY_HERE

# Backend API URL (keep as is for local)
VITE_API_URL=http://localhost:5000/api
```

---

### **STEP 7: Start Frontend**

In the project root:

```bash
npm run dev
```

**You should see:**
```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

**Open your browser** to http://localhost:5173/

---

### **STEP 8: Test Payment Flow! 🎉**

1. **Fill out the registration form:**
   - Upload an avatar image
   - Enter your name
   - Enter your email
   - Enter your GitHub username

2. **Click "Generate My Ticket"**

3. **You'll be redirected to Paystack payment page**

4. **Use Paystack test cards:**

   **Successful Payment:**
   - Card: `4084 0840 8408 4081`
   - Expiry: Any future date (e.g., `12/25`)
   - CVV: `408`
   - PIN: `0000`
   - OTP: `123456`

   **Failed Payment:**
   - Card: `5060 6666 6666 6666`
   - Expiry: Any future date
   - CVV: `123`

   **More test cards:** https://paystack.com/docs/payments/test-payments

5. **Complete the payment**

6. **You'll be redirected back with your ticket!**

7. **Check your email** - you should receive ticket confirmation

---

### **STEP 9: Set Up Webhooks (Optional but Recommended)**

Webhooks ensure payment confirmation even if user closes browser.

1. Go to Paystack Dashboard → **Settings** → **API Keys & Webhooks**
2. Scroll to **Webhook URL**
3. For local testing, use a tool like **ngrok**:

```bash
# Install ngrok: https://ngrok.com/download
ngrok http 5000

# Copy the HTTPS URL (e.g., https://abc123.ngrok.io)
```

4. Add webhook URL in Paystack:
   ```
   https://your-ngrok-url.ngrok.io/api/paystack/webhook
   ```

5. Paystack will automatically send events to this URL

---

## 📋 **Quick Checklist**

You should have **2 terminals running:**
- ✅ Terminal 1: Backend server (`server/npm run dev`)
- ✅ Terminal 2: Frontend dev server (`npm run dev`)

---

## 💰 **Currency Configuration**

To change currency, edit `server/routes/paystack.js`:

```javascript
currency: 'ngn', // Change to 'ghs', 'zar', or 'usd'
```

**Supported currencies:**
- `ngn` - Nigerian Naira (₦)
- `ghs` - Ghanaian Cedi (₵)
- `zar` - South African Rand (R)
- `usd` - US Dollar ($)

---

## 🐛 **Troubleshooting**

### Backend won't start
- Check `.env` file exists in `server/` folder
- Verify MongoDB connection string
- Ensure port 5000 is not in use

### Frontend can't connect
- Check backend is running on port 5000
- Verify `VITE_API_URL` in frontend `.env`
- Check browser console for errors

### Paystack payment not working
- Verify `PAYSTACK_SECRET_KEY` is correct (sk_test_...)
- Check Paystack dashboard for errors
- Ensure you're using test keys for testing

### Payment succeeds but no ticket
- Check backend logs for errors
- Verify MongoDB connection
- Check email credentials

### Email not sending
- Use Gmail app password (not regular password)
- Verify email credentials in backend `.env`
- Check server logs for errors

---

## 🌍 **Production Deployment**

### Before Going Live:

1. **Switch to Live Keys:**
   - Get live keys from Paystack dashboard
   - Replace `sk_test_` with `sk_live_`
   - Replace `pk_test_` with `pk_live_`

2. **Complete Paystack Verification:**
   - Submit business documents
   - Verify business information
   - Get approval from Paystack

3. **Set Up Production Webhook:**
   - Use your production domain
   - Add webhook URL: `https://yourdomain.com/api/paystack/webhook`

4. **Deploy Backend:**
   - Use Heroku, Railway, or Render
   - Set all environment variables
   - Use MongoDB Atlas (not local)

5. **Deploy Frontend:**
   - Use Netlify or Vercel
   - Set environment variables
   - Update `CLIENT_URL` in backend

---

## 📊 **Environment Variables Summary**

### Backend (`.env` in `server/`)
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
PAYSTACK_SECRET_KEY=sk_test_...
PAYSTACK_PUBLIC_KEY=pk_test_...
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
CLIENT_URL=http://localhost:5173
TICKET_PRICE=5000
```

### Frontend (`.env` in root)
```env
VITE_PAYSTACK_PUBLIC_KEY=pk_test_...
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 **Key Differences from Stripe**

1. **No webhook CLI needed** - Paystack webhooks work directly
2. **Simpler integration** - Direct redirect to payment page
3. **African-focused** - Better for NGN, GHS, ZAR currencies
4. **Test cards** - Different test card numbers
5. **No checkout session** - Uses payment references instead

---

## 📞 **Support**

- **Paystack Docs:** https://paystack.com/docs
- **Paystack Support:** support@paystack.com
- **Test Cards:** https://paystack.com/docs/payments/test-payments

---

## ✅ **Next Steps**

1. Test the complete payment flow
2. Customize ticket price in `.env`
3. Customize email template in `server/utils/emailService.js`
4. Add your branding
5. Deploy when ready!

**Happy Coding! 🚀**
