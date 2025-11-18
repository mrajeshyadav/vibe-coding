# Quick Test Guide - Authentication Module

## Access the App
🌐 **URL**: https://rapid-transit-5-frontend.preview.emergentagent.com

## Test Scenario 1: Complete User Journey (5 minutes)

### Step 1: Register New Account
1. Click **"Sign In"** button in header
2. Click **"Sign Up"** link at bottom
3. Fill the form:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Phone**: 9876543210
   - **Password**: test123
   - **Confirm Password**: test123
4. Click **"Sign Up"**
5. ✅ You should be automatically logged in and see your name in header

### Step 2: Make a Test Booking
1. On home page, search for bus:
   - **From**: Bangalore
   - **To**: Mumbai
   - **Date**: Tomorrow
2. Click **Search**
3. Select any bus (e.g., VRL Travels)
4. Choose 2 seats from the seat map
5. Select boarding and dropping points
6. Click **"Proceed to Book"**
7. Passenger details will be pre-filled (you can edit)
8. Fill passenger names and ages
9. Check "I agree" checkbox
10. Click **"Proceed to Payment"**
11. Select **Card** payment
12. Enter any card details:
    - Card: 1234 5678 9012 3456
    - Name: Test User
    - Expiry: 12/25
    - CVV: 123
13. Click **"Pay ₹XXX"**
14. Wait for processing
15. ✅ See booking confirmation with Booking ID

### Step 3: View Your Bookings
1. Click **"My Bookings"** in header
2. ✅ See your completed booking
3. Try filtering:
   - Click **"Upcoming"** (if date is future)
   - Click **"Completed"** (if date is past)
   - Click **"All Bookings"**
4. Click **"View Ticket"** on any booking
5. ✅ See full ticket details

### Step 4: Edit Profile
1. Click your name in header
2. Click **"View Profile"** or just **Profile** button
3. Click **"Edit Profile"**
4. Change your name to "Updated Name"
5. Click **"Save"**
6. ✅ Profile updated, name changed in header

### Step 5: Sign Out & Sign In
1. Click **"Sign Out"** button
2. ✅ Redirected to home, header shows "Sign In"
3. Click **"Sign In"**
4. Enter:
   - **Email**: test@example.com
   - **Password**: test123
5. Click **"Sign In"**
6. ✅ Logged in again, bookings still there

## Test Scenario 2: Guest User (No Login)

1. Don't login
2. Search and try to book
3. ✅ Booking works without login
4. ✅ But booking won't be saved to history
5. ✅ Header shows "Sign In" button only

## Test Scenario 3: Multiple Users

### Create Second User
1. Sign out if logged in
2. Sign up with different email: test2@example.com
3. Make a different booking
4. Go to My Bookings
5. ✅ See only this user's booking, not the first user's

### Switch Users
1. Sign out
2. Sign in with first user (test@example.com)
3. Go to My Bookings
4. ✅ See only first user's bookings

## Features to Test

### ✅ Authentication
- [ ] Sign Up with valid data
- [ ] Sign Up with duplicate email (should fail)
- [ ] Sign Up with invalid email (should fail)
- [ ] Sign Up with short password (should fail)
- [ ] Sign In with correct credentials
- [ ] Sign In with wrong credentials (should fail)
- [ ] Sign Out

### ✅ Profile
- [ ] View profile information
- [ ] Edit name
- [ ] Edit phone number
- [ ] Email cannot be changed
- [ ] Save changes
- [ ] Cancel editing

### ✅ My Bookings
- [ ] View all bookings
- [ ] Filter upcoming bookings
- [ ] Filter completed bookings
- [ ] View ticket details
- [ ] Empty state when no bookings

### ✅ Header Navigation
- [ ] Shows user name when logged in
- [ ] Shows "Sign In" when not logged in
- [ ] My Bookings link (only for logged in)
- [ ] Profile access
- [ ] Sign Out button

### ✅ Booking Integration
- [ ] Make booking while logged in
- [ ] Booking saved to history automatically
- [ ] View booking from My Bookings
- [ ] Booking persists after sign out and sign in

## Expected Behavior

### When Logged In:
- See user name in header
- Access to "My Bookings"
- Access to "Profile"
- Bookings auto-saved
- Can sign out

### When Not Logged In:
- See "Sign In" button
- No "My Bookings" link
- Can still search and book
- Bookings not saved to history
- Can sign up

## Common Issues & Solutions

### Issue: "User with this email already exists"
**Solution**: Use a different email or sign in with existing account

### Issue: "Invalid email or password"
**Solution**: Check email and password are correct, or create new account

### Issue: Profile redirects to signin
**Solution**: You need to be logged in to view profile

### Issue: No bookings showing
**Solution**: Make sure you're logged in and have made a booking after login

### Issue: Bookings disappeared after sign out
**Solution**: Sign in again, bookings are saved per user

## Data Persistence

- All data stored in browser's localStorage
- Clearing browser data will delete all users and bookings
- Data persists across page refreshes
- Data is per-browser (different browsers = different data)

## Quick Validation Checks

1. **Sign Up Form**:
   - Name: min 3 chars
   - Email: valid format
   - Phone: exactly 10 digits
   - Password: min 6 chars
   - Passwords must match

2. **Sign In Form**:
   - Both fields required
   - Must match existing user

3. **Profile Edit**:
   - Name: min 3 chars
   - Phone: exactly 10 digits
   - Email: read-only

## Development Notes

- This is a **frontend-only** demo
- Data stored in **localStorage** (not production-ready)
- No real backend API
- Passwords not encrypted (demo purposes only)
- For production: requires backend with proper security
