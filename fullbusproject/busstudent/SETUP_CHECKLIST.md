# ✅ Bus Booking System - Setup Checklist

## Quick Setup Steps

### 1. Initialize Firebase Data
- [ ] Open `initialize-buses.html` in browser
- [ ] Click "Initialize Buses" button
- [ ] Verify in Firebase Console that `buses` node is created

### 2. Test Student Login
- [ ] Open `student.html.html` in browser
- [ ] Click "Sign Up" and create a test student account
- [ ] Login with the credentials
- [ ] Verify dashboard loads correctly

### 3. Test Booking System
- [ ] Scroll to "🚌 Book Your Seat" section
- [ ] Verify buses are displayed with route, seats, and timing
- [ ] Click "Book Seat" on any available bus
- [ ] Verify success message appears
- [ ] Check "My Bookings" section shows your booking
- [ ] Verify seat count decreased by 1

### 4. Test Double Booking Prevention
- [ ] Try to book another seat (different or same bus)
- [ ] Verify error message: "You already have a booking for bus [X]"
- [ ] Confirm only one booking exists

### 5. Test Seat Full Scenario
- [ ] Book all available seats (or manually set availableSeats to 0 in Firebase)
- [ ] Verify button shows "🚫 Seats Full" and is disabled
- [ ] Verify booking is blocked with "Seats Full" message

### 6. Test Cancellation
- [ ] Click "Cancel Booking" button
- [ ] Confirm cancellation dialog
- [ ] Verify booking is removed
- [ ] Verify seat count increased by 1
- [ ] Verify "My Bookings" shows "No active bookings"

### 7. Test Real-time Updates
- [ ] Open booking page in two different browsers (or incognito)
- [ ] Login as different students
- [ ] Book a seat in one browser
- [ ] Verify seat count updates in real-time in other browser

## Firebase Structure Verification

Check in Firebase Console → Realtime Database:

```
✅ buses/
  ✅ SRM-42/
    ✅ route: "Tambaram → Ramapuram"
    ✅ totalSeats: 50
    ✅ availableSeats: [number]
    ✅ timing: "8:00 AM"
  ✅ Bus2/
    ✅ route: "Pour → Ramapuram"
    ✅ totalSeats: 40
    ✅ availableSeats: [number]
    ✅ timing: "8:30 AM"

✅ bookings/
  ✅ [studentName]/
    ✅ studentName: "[name]"
    ✅ busNumber: "[bus]"
    ✅ route: "[route]"
    ✅ timestamp: "[ISO date]"
```

## Common Issues & Solutions

### Issue: Buses not showing
**Solution**: 
- Check Firebase Console → Realtime Database → buses node exists
- Verify each bus has: route, totalSeats, availableSeats, timing
- Check browser console for errors (F12)

### Issue: Booking button not working
**Solution**:
- Verify student is logged in (check localStorage)
- Check browser console for Firebase errors
- Verify Firebase write permissions

### Issue: Seat count not updating
**Solution**:
- Refresh the page
- Check Firebase Console to verify data updated
- Verify Firebase connection (check network tab)

### Issue: Double booking allowed
**Solution**:
- Check `bookings/[studentName]` in Firebase
- Verify booking exists before allowing new booking
- Check browser console for errors

## Browser Testing

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Edge
- [ ] Mobile browser (if applicable)

## Performance Check
- [ ] Page loads without delay
- [ ] Buses list loads quickly
- [ ] Booking completes within 2 seconds
- [ ] Real-time updates are instant

## Security Check (Optional)
- [ ] Verify Firebase rules are set (if implemented)
- [ ] Test with invalid data (negative seats, etc.)
- [ ] Verify only logged-in students can book

---

**All checks complete? Your booking system is ready! 🎉**
