# 🚀 Running Bus Booking System on Localhost

## Quick Start

### Option 1: Python HTTP Server (Recommended)

1. **Open Terminal/Command Prompt**
2. **Navigate to the project folder:**
   ```bash
   cd fullbusproject/busstudent
   ```

3. **Start the server:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # OR Python 2
   python -m SimpleHTTPServer 8000
   ```

4. **Open in browser:**
   ```
   http://localhost:8000/student.html.html
   ```

### Option 2: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click on `student.html.html`
3. Select "Open with Live Server"

### Option 3: Node.js http-server

1. **Install http-server globally:**
   ```bash
   npm install -g http-server
   ```

2. **Navigate to folder and start:**
   ```bash
   cd fullbusproject/busstudent
   http-server -p 8000
   ```

3. **Open in browser:**
   ```
   http://localhost:8000/student.html.html
   ```

## Setup Steps

### Step 1: Initialize Firebase Data

1. Open `http://localhost:8000/initialize-buses.html`
2. Click "Initialize Buses" button
3. This creates 2 buses (SRM-42 and Bus2) with 30 seats each

### Step 2: Test the System

1. Open `http://localhost:8000/student.html.html`
2. Click "Sign Up" and create a test account
3. Login with your credentials
4. Scroll to "🚌 Book Your Seat" section
5. Click "Select Seat" on any bus
6. Choose a seat from the visual map
7. Click "Confirm Booking"

## Features

✅ **30 Seats Per Bus** - Each bus has exactly 30 seats  
✅ **Visual Seat Map** - See available/booked seats at a glance  
✅ **Individual Seat Selection** - Choose your preferred seat  
✅ **Real-time Updates** - Seat availability updates instantly  
✅ **Double Booking Prevention** - Can't book same seat twice  
✅ **My Bookings** - View and cancel your bookings  
✅ **GPS Tracking** - Existing tracking system still works  

## Firebase Structure

```
buses/
  SRM-42/
    route: "Tambaram → Ramapuram"
    availableSeats: 30
    timing: "8:00 AM"
    seats/
      1/ { booked: true, studentName: "...", bookedAt: "..." }
      5/ { booked: true, studentName: "...", bookedAt: "..." }
      ...

bookings/
  [studentName]/
    studentName: "..."
    busNumber: "SRM-42"
    route: "..."
    seatNumber: 5
    timestamp: "..."
```

## Troubleshooting

### Port Already in Use
If port 8000 is busy, use a different port:
```bash
python -m http.server 8080
```

### CORS Errors
Make sure you're accessing via `http://localhost:8000` not `file://`

### Firebase Connection Issues
- Check your internet connection
- Verify Firebase config in `firebase.js`
- Check browser console (F12) for errors

### Seats Not Showing
- Make sure you initialized buses using `initialize-buses.html`
- Check Firebase Console to verify data structure

## Testing Checklist

- [ ] Server starts without errors
- [ ] Can access student.html.html
- [ ] Can sign up and login
- [ ] Buses are displayed
- [ ] Seat selection modal opens
- [ ] Can select an available seat
- [ ] Booking is successful
- [ ] Seat shows as booked after booking
- [ ] "My Bookings" shows correct info
- [ ] Can cancel booking
- [ ] GPS tracking still works

---

**Server is running! Open http://localhost:8000/student.html.html** 🎉