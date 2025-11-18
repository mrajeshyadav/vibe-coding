# User Registration & Authentication Module

## Overview
Complete user authentication system with sign up, sign in, profile management, and booking history tracking.

## Features Added

### 1. Authentication Context (`/src/context/AuthContext.jsx`)
- **Global State Management**: React Context for user authentication state
- **Methods**:
  - `signUp(userData)`: Register new user
  - `signIn(email, password)`: Authenticate user
  - `signOut()`: Logout user
  - `updateProfile(updates)`: Update user information
  - `getUserBookings()`: Get user's booking history
  - `saveBooking(bookingData)`: Save booking to user's history
- **Data Storage**: localStorage for persistence
- **User Object Structure**:
  ```javascript
  {
    id: "unique_id",
    name: "User Name",
    email: "user@example.com",
    phone: "1234567890",
    createdAt: "ISO_date_string"
  }
  ```

### 2. Sign Up Page (`/signup`)
**Features**:
- Full name input (minimum 3 characters)
- Email validation with regex
- Phone number (10-digit validation)
- Password (minimum 6 characters)
- Confirm password matching
- Duplicate email prevention
- Success toast notification
- Auto-redirect to home after signup

**Validation**:
- All fields required
- Email format validation
- Phone number length check
- Password strength requirement
- Password confirmation match

### 3. Sign In Page (`/signin`)
**Features**:
- Email and password login
- Form validation
- Error handling for invalid credentials
- Success toast notification
- Auto-redirect to home after login
- Link to signup page
- Demo mode info card

### 4. Profile Page (`/profile`)
**Features**:
- User information display
- Editable profile (name and phone)
- Email is read-only (unique identifier)
- Edit/Save/Cancel functionality
- Sign out button
- Quick action cards:
  - My Bookings
  - Book Ticket
- Profile avatar with user initial

**Editable Fields**:
- Full Name
- Phone Number

**Protected**: Redirects to signin if not authenticated

### 5. My Bookings Page (`/my-bookings`)
**Features**:
- Complete booking history display
- Filter tabs:
  - All Bookings
  - Upcoming (future dates)
  - Completed (past dates)
- Each booking shows:
  - Journey route (from → to)
  - Date and status badge
  - Booking ID
  - Bus operator and type
  - Boarding/dropping points with times
  - Passenger list with seat numbers
  - Total amount paid
  - View Ticket button
- Empty state with call-to-action
- Responsive card layout

**Protected**: Redirects to signin if not authenticated

### 6. Updated Home Page Header
**Dynamic Navigation**:
- Shows user name when logged in
- Profile dropdown/button
- My Bookings link (only for logged-in users)
- Sign Out button (for logged-in users)
- Sign In button (for guests)

### 7. Integrated Booking Flow
**Enhancement**:
- Bookings are automatically saved to user's history after payment
- Linked user information to bookings
- Bookings can be viewed from My Bookings page

## User Flow

### New User Registration
1. Click "Sign In" → Click "Sign Up"
2. Fill registration form (name, email, phone, password)
3. Submit form
4. Account created → Auto login → Redirect to home
5. User can now see their name in header

### Existing User Login
1. Click "Sign In"
2. Enter email and password
3. Submit form
4. Login successful → Redirect to home
5. Access to My Bookings and Profile

### Making a Booking (Logged In)
1. Search and select bus
2. Choose seats
3. Enter passenger details (auto-filled contact from profile)
4. Complete payment
5. Booking automatically saved to user history
6. View in "My Bookings"

### Profile Management
1. Click on user name → "Profile"
2. View personal information
3. Click "Edit Profile"
4. Update name or phone
5. Click "Save"
6. Profile updated

### Viewing Booking History
1. Click "My Bookings" in header
2. Filter by: All / Upcoming / Completed
3. View all booking details
4. Click "View Ticket" to see full ticket

## Data Storage Structure

### localStorage Keys:
1. **`abhibus_users`**: Array of all registered users
   ```javascript
   [
     {
       id, name, email, phone, password, createdAt
     }
   ]
   ```

2. **`abhibus_user`**: Currently logged-in user (without password)
   ```javascript
   {
     id, name, email, phone, createdAt
   }
   ```

3. **`user_bookings`**: Array of all user bookings
   ```javascript
   [
     {
       ...bookingData,
       userId, userEmail, userName
     }
   ]
   ```

## Security Notes
- **Development Only**: Passwords stored in localStorage (NOT production-ready)
- **No Encryption**: Data is not encrypted
- **Client-Side Only**: No backend validation
- **Production Requirements**:
  - Backend API with secure authentication
  - Password hashing (bcrypt)
  - JWT tokens or session management
  - HTTPS for data transmission
  - Database storage instead of localStorage

## Routes Added
- `/signup` - User registration
- `/signin` - User login
- `/profile` - User profile management
- `/my-bookings` - Booking history

## Components Added
- `AuthContext.jsx` - Authentication context provider
- `SignUp.jsx` - Registration page
- `SignIn.jsx` - Login page
- `Profile.jsx` - User profile page
- `MyBookings.jsx` - Booking history page

## Integration Points
1. **Home Page**: Updated header with auth UI
2. **Payment Page**: Auto-save bookings for logged-in users
3. **Booking Success**: Shows booking in history
4. **All Pages**: Access to auth context

## Testing the Module

### Test Case 1: New User Registration
1. Go to /signup
2. Enter details:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 9876543210
   - Password: password123
   - Confirm: password123
3. Submit → Should create account and login

### Test Case 2: User Login
1. Go to /signin
2. Enter registered email and password
3. Submit → Should login and redirect

### Test Case 3: Make Booking (Logged In)
1. Login first
2. Search bus → Select seat → Book
3. Complete payment
4. Check "My Bookings" → Should see booking

### Test Case 4: Profile Update
1. Login → Go to Profile
2. Click "Edit Profile"
3. Change name or phone
4. Save → Should update successfully

### Test Case 5: View Bookings
1. Login with user who has bookings
2. Click "My Bookings"
3. Filter by Upcoming/Completed
4. Click "View Ticket" on any booking

## Future Enhancements
- Password reset functionality
- Email verification
- Social login (Google, Facebook)
- Two-factor authentication
- Remember me option
- Session timeout
- Backend API integration
- Real-time booking updates
- Booking cancellation
- Download ticket as PDF
