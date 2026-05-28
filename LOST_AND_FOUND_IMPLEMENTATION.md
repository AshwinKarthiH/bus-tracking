# Lost & Found Feature Implementation

## Overview
A comprehensive Lost & Found system has been implemented for the SRM Bus Tracking application that allows both students and bus drivers to report and manage lost/found items.

## Features Implemented

### Student Side (busstudent/student.js)
- **Report Lost Items**: Students can report items they've lost on the bus with:
  - Item category (Bag, Phone, Wallet, Keys, etc.)
  - Bus number
  - Route information
  - Date lost
  - Item description
  - Contact information (optional)
  - Status tracking (pending/matched/claimed/resolved)

- **Browse Found Items**: Students can view items found by drivers on their bus routes
- **Potential Matches**: Smart matching between lost and found items
- **Track Claim Status**: Monitor if their lost items have been claimed

### Driver Side (busdriver/javascriptfordriver.js)
- **View Lost Items Dashboard**: New tab showing all lost items reported by students
  - Filtered by selected bus
  - Displays item details, status, and student contact info
  - Real-time updates as students report new items

- **Report Found Items**: Drivers can report items found on their bus with:
  - Item category
  - Bus number
  - Route information
  - Location found (seat number, area, etc.)
  - Date found
  - Item description

## Data Structure (Firebase)

All data is stored in `lostFound` node in Firebase with the following structure:

```javascript
{
  type: "lost" | "found",          // Type of report
  category: "Bag" | "Phone" | ..., // Item category
  busNumber: "SRM-42" | "Bus2",    // Bus ID
  route: string,                    // Route description
  date: string,                     // Date in YYYY-MM-DD format
  description: string,              // Item description
  contact: string,                  // Contact info (lost items only)
  foundAt: string,                  // Location found (found items only)
  reporterName: string,             // Reporter's name
  reporterId: string,               // Reporter's unique ID
  status: "pending" | "matched" | "claimed" | "resolved",
  createdAt: timestamp,             // Creation time
  updatedAt: timestamp              // Last update time
}
```

## UI Changes

### Driver Dashboard
- Added **Lost & Found** section with two tabs:
  - **Lost Items Reported**: Shows all lost items from students on the selected bus
    - Yellow left border (#ffc107)
    - Light beige background (#fffbf0)
  - **Found Items on Bus**: Shows items found by driver
    - Blue left border (#17a2b8)
    - Light blue background (#f0f8fb)

### Student Dashboard
- Existing Lost & Found section with tabs:
  - Report Lost Items
  - My Lost Reports
  - Browse Found Items
  - Potential Matches

## How to Use

### For Students:
1. Navigate to "Lost & Found" section on dashboard
2. Click "Report Lost" tab
3. Fill in category, bus, date, and description
4. Optionally add contact information
5. Submit report
6. Check "Potential Matches" tab for matching found items
7. View your reports in "My Reports" tab

### For Bus Drivers:
1. Navigate to "Lost & Found" section on dashboard
2. **View Lost Items**:
   - Go to "Lost Items Reported" tab
   - All items reported by students on your bus will be displayed
   - Items update in real-time
3. **Report Found Items**:
   - Go to "Found Items on Bus" tab
   - Click "Report Found Item"
   - Fill in item details and where it was found
   - Submit

## Real-Time Sync
- Both student and driver apps listen to Firebase database in real-time
- Changes are immediately reflected across all users
- Lost items from students appear instantly on driver dashboard
- Bus selection filters items to show only relevant ones

## Status Tracking
- **Pending**: Newly reported item
- **Matched**: Found item matches a lost report
- **Claimed**: Student claimed the found item
- **Resolved**: Item has been handed over/resolved

## Visual Indicators
- **Badges**: Display item status and category
- **Color Coding**: 
  - Yellow for lost items (student-reported)
  - Blue for found items (driver-reported)
- **Timestamps**: All items show date in localized format

## Files Modified
1. `busdriver/htmlfordriver.html` - Added Lost & Found section with tabs
2. `busdriver/javascriptfordriver.js` - Added functions to load and display lost items
3. `busdriver/cssfordriver.css` - Added styling for lost/found cards
4. `busstudent/student.js` - Existing lost & found functionality
5. `busstudent/student.html.html` - Existing lost & found UI
6. `busstudent/student.css` - Existing lost & found styling

## Future Enhancements
- Add image upload for items
- SMS/Email notifications for matches
- Location map showing where items were found
- Automatic matching algorithm improvements
- Integration with security cameras
- Item handover tracking log
