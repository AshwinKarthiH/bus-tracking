# 🚌 Bus Booking System - Setup Guide

## Overview
The Bus Booking System allows students to view available buses and book seats. The system prevents double booking and automatically updates seat availability.

## Features
✅ View all available buses with route, seats, and timing  
✅ Book a seat with one click  
✅ Automatic seat count reduction  
✅ Double booking prevention  
✅ Real-time booking status  
✅ View and cancel your bookings  

## Firebase Database Structure

The system uses the following Firebase Realtime Database structure:

```
buses/
  ├── SRM-42/
  │   ├── route: "Tambaram → Ramapuram"
  │   ├── totalSeats: 50
  │   ├── availableSeats: 45
  │   └── timing: "8:00 AM"
  └── Bus2/
      ├── route: "Pour → Ramapuram"
      ├── totalSeats: 40
      ├── availableSeats: 40
      └── timing: "8:30 AM"

bookings/
  └── [studentName]/
      ├── studentName: "John Doe"
      ├── busNumber: "SRM-42"
      ├── route: "Tambaram → Ramapuram"
      └── timestamp: "2025-01-20T10:30:00.000Z"
```

## Setup Instructions

### Step 1: Initialize Bus Data

1. Open `initialize-buses.html` in your browser
2. Click the "Initialize Buses" button
3. This will create sample bus data in Firebase

**OR** manually add bus data to Firebase Console:

Go to Firebase Console → Realtime Database → Add:

```json
{
  "buses": {
    "SRM-42": {
      "route": "Tambaram → Ramapuram",
      "totalSeats": 50,
      "availableSeats": 50,
      "timing": "8:00 AM"
    },
    "Bus2": {
      "route": "Pour → Ramapuram",
      "totalSeats": 40,
      "availableSeats": 40,
      "timing": "8:30 AM"
    }
  }
}
```

### Step 2: Test the Booking System

1. Open `student.html.html` in your browser
2. Sign up with a student name
3. Login to access the dashboard
4. Scroll down to see the "🚌 Book Your Seat" section
5. Click "Book Seat" on any available bus
6. Check "My Bookings" section to see your booking

## How It Works

### Booking Process
1. Student clicks "Book Seat" on a bus
2. System checks:
   - Is student already booked? → Show "Already Booked" message
   - Are seats available? → Check availableSeats > 0
3. If valid:
   - Decrement `availableSeats` by 1
   - Create booking record under `bookings/[studentName]`
   - Show success message
4. UI automatically refreshes to show updated seat counts

### Double Booking Prevention
- Each student can have only ONE active booking
- The system checks `bookings/[studentName]` before allowing new booking
- If booking exists, shows: "You already have a booking for bus [X]"

### Seat Availability
- When seats = 0, button shows "🚫 Seats Full" and is disabled
- Real-time updates: Other students see updated seat counts immediately
- If bus becomes full, "Book Seat" button is automatically disabled

## Code Files Modified

1. **student.html.html** - Added booking section HTML
2. **student.js** - Added booking functions:
   - `loadAvailableBuses()` - Fetches and displays buses
   - `handleBooking()` - Processes booking request
   - `loadMyBookings()` - Shows student's booking
   - `cancelBooking()` - Cancels existing booking
   - `showBookingStatus()` - Displays status messages

3. **student.css** - Added styling for:
   - Bus cards
   - Booking buttons
   - Status messages
   - My bookings section

## Status Messages

- ✅ **Success**: "Booking Successful! You have booked a seat on [bus]"
- ❌ **Already Booked**: "You already have a booking for bus [X]"
- ❌ **Seats Full**: "Seats Full! No seats available for this bus"
- ❌ **Error**: "Error processing booking. Please try again"

## Firebase Security Rules (Recommended)

For production, add these rules in Firebase Console:

```json
{
  "rules": {
    "buses": {
      ".read": true,
      ".write": false  // Only admins should write
    },
    "bookings": {
      ".read": "auth != null",  // Only authenticated users
      ".write": "auth != null",
      "$userId": {
        ".write": "$userId === auth.uid"  // Users can only write their own bookings
      }
    }
  }
}
```

**Note**: For now, the system uses localStorage-based auth. Adjust rules accordingly.

## Troubleshooting

### Buses Not Showing
- Check if `buses` node exists in Firebase
- Ensure each bus has: `route`, `totalSeats`, `availableSeats`, `timing`

### Booking Not Working
- Open browser console (F12) to check for errors
- Verify Firebase connection
- Check if student is logged in (localStorage has "name")

### Seat Count Not Updating
- Refresh the page
- Check Firebase console to see if data is updating
- Verify Firebase permissions allow writes

## Future Enhancements

Potential improvements:
- Multiple bookings per student
- Booking cancellation refunds
- Seat number selection
- Booking history
- Email notifications
- Admin dashboard for managing buses

## Support

If you encounter any issues:
1. Check browser console for errors
2. Verify Firebase connection
3. Ensure bus data structure is correct
4. Check Firebase Realtime Database rules

---

**Created for SRM Bus Tracking & Booking System** 🚌
