# AbhiBus Clone - Feature Documentation

## Overview
A complete bus booking application clone of AbhiBus with authentic branding and comprehensive features.

## Design
- **Color Scheme**: Authentic AbhiBus colors
  - Primary Red: #C22126 (Fire Engine Red)
  - Secondary Brown: #551615 (Chocolate Cosmos)
- **UI Framework**: React with Shadcn/ui components
- **Responsive Design**: Mobile-first approach

## Features Implemented

### 1. Home Page
- **Search Widget**: 
  - Source and destination city autocomplete
  - Date picker for journey date
  - City swap functionality
  - Validation before search
- **Features Section**: Trust indicators (Security, 24/7 Support, Best Price, Easy Booking)
- **Popular Routes**: Quick access to frequently searched routes
- **Professional Header & Footer**

### 2. Bus Listing Page
- **Advanced Filters**:
  - Bus Type (AC Sleeper, AC Seater, Non-AC Sleeper, AC Semi Sleeper)
  - Departure Time (Morning, Afternoon, Evening, Night)
  - Price Range Slider (₹0 - ₹1000)
  - Amenities (WiFi, Charging Port, Water Bottle, Blanket)
  - Rating Filter (3.0+ to 4.5+ stars)
- **Sorting Options**: Price, Departure Time, Duration, Rating
- **Bus Cards Display**:
  - Operator name and bus type
  - Departure/arrival times with duration
  - Price and available seats
  - Rating and reviews
  - Amenities icons
  - Expandable details (boarding/dropping points, cancellation policy)
  - "Brand New" badge for new buses
- **Real-time Filter Results**: Dynamic filtering with instant updates

### 3. Seat Selection Page
- **Visual Seat Layout**:
  - Interactive seat map (Seater: 4x12 grid, Sleeper: Upper/Lower berth layout)
  - Color-coded seats:
    - White: Available
    - Red: Selected
    - Gray: Booked
    - Pink: Ladies-only seats
  - Real-time seat selection
  - Seat number display
- **Boarding & Dropping Points**:
  - Radio button selection
  - Time display for each point
- **Booking Summary Sidebar**:
  - Selected seats display
  - Per-seat pricing breakdown
  - Total amount calculation
  - Abhi Assured badge

### 4. Booking Page (Passenger Details)
- **Contact Information**:
  - Email validation
  - Phone number (10-digit validation)
- **Passenger Forms**:
  - Dynamic forms based on selected seats
  - Name, Age, Gender fields
  - Seat number assignment
  - Individual validation
- **Terms & Conditions**: Checkbox agreement
- **Trip Summary Sidebar**: Complete journey overview

### 5. Payment Page
- **Multiple Payment Methods**:
  - Credit/Debit Card (with form validation)
  - UPI (UPI ID input)
  - Net Banking (Bank selection)
  - Wallets (Paytm, PhonePe, Google Pay, Amazon Pay)
- **Card Payment Form**:
  - Card number formatting (16 digits with spaces)
  - Cardholder name
  - Expiry date (MM/YY format)
  - CVV (3-digit, masked input)
- **Payment Summary**: Final amount breakdown
- **Security Badge**: Encryption assurance
- **Mock Processing**: 2.5-second simulation with loader

### 6. Booking Success Page
- **Success Confirmation**:
  - Animated success icon
  - Unique booking ID generation
  - Complete ticket details
- **Ticket Information**:
  - Journey details (from/to/date)
  - Bus operator and type
  - Boarding/dropping points with times
  - All passenger details with seat assignments
  - Payment method and total paid
- **Action Buttons**:
  - Download Ticket
  - Share Ticket
  - Back to Home
- **Important Information Card**: Travel guidelines and policies

## Mock Data Structure

### Cities
- 10 major Indian cities with state information

### Buses
- 5 different bus operators
- Various bus types (AC/Non-AC, Sleeper/Seater/Semi-Sleeper)
- Price range: ₹550 - ₹900
- Ratings: 3.8 - 4.7 stars
- Multiple amenities
- Multiple boarding/dropping points
- Cancellation policies

### Dynamic Seat Generation
- Seater layout: A, B, C, D columns with 12 rows
- Sleeper layout: Lower (L) and Upper (U) berths with 10 rows
- Random booking status simulation
- Ladies-only seat allocation
- Variable pricing based on seat type

## User Flow
1. **Search**: Enter source, destination, date → Click Search
2. **Filter & Select**: View buses → Apply filters → Select seats
3. **Passenger Info**: Fill passenger details → Proceed to payment
4. **Payment**: Choose method → Complete mock payment
5. **Confirmation**: View booking success → Download/Share ticket

## Technical Features
- **React Router**: Seamless navigation
- **Local Storage**: Booking data persistence
- **Form Validation**: Comprehensive input validation
- **Toast Notifications**: User feedback system
- **Responsive Grid**: Adapts to all screen sizes
- **Component Reusability**: Shadcn/ui components throughout

## Data Storage (Client-side)
- `bookingData`: Initial booking selection
- `completeBookingData`: With passenger details
- `bookingSuccess`: Confirmed booking with ID

## Notes
- All payment processing is **MOCKED** (no real transactions)
- All bus data is **MOCKED** (static mock data)
- Booking IDs are randomly generated (format: AB + 8 characters)
- No backend integration yet (frontend-only implementation)
