# 🧭 Lost & Found (Advanced) – Implementation Guide

## Overview

Lost & Found is integrated into both the **Student** and **Driver** apps. Students report lost items and browse found items; drivers report found items on their bus. The system suggests **potential matches** (same bus, date, category) and lets students **claim** a found item against a lost report.

---

## Features

| Feature | Student App | Driver App |
|--------|-------------|------------|
| Report lost item | ✅ | — |
| My lost reports | ✅ | — |
| Browse found items (with filters) | ✅ | — |
| Potential matches (smart match) | ✅ | — |
| Claim & link (lost ↔ found) | ✅ | — |
| Report found item | — | ✅ |
| View found items (by bus) | — | ✅ |

---

## Firebase Structure

All Lost & Found data lives under `lostFound/`. Each record has a unique ID (Firebase `push`).

```
lostFound/
  {id}/
    type: "lost" | "found"
    category: "Bag" | "Phone" | "Wallet" | "Keys" | "Water Bottle" | "Books/Notes" | "ID Card" | "Earphones" | "Umbrella" | "Other"
    busNumber: "SRM-42" | "Bus2"
    route: string (e.g. "Tambaram → Ramapuram")
    date: "YYYY-MM-DD"
    description: string
    contact: string (optional, for lost)
    foundAt: string (optional, for found – e.g. "Ramapuram stop, Seat 12")
    reporterName: string
    reporterId: string (same as reporterName for now)
    status: "pending" | "matched" | "claimed" | "resolved"
    matchedWith: string (id of linked lost/found, when claimed)
    createdAt: timestamp
    updatedAt: timestamp
```

---

## Smart Matching

- **When we match:** A *potential match* is shown when:
  - **Lost** and **Found** have the **same** `busNumber`, `date`, and `category`.
  - Lost `status` is `pending`.
  - Found `status` is `pending` (not yet `claimed` or `resolved`).

- **Claim flow:** When a student clicks **Claim & link**:
  - Both lost and found are set to `status: "claimed"`.
  - `matchedWith` on each points to the other’s id.
  - Student can then coordinate with the driver/finder to collect the item.

---

## How to Use

### Students

1. **Report Lost:** Dashboard → Lost & Found → **Report Lost**. Fill category, bus, route, date, description. Optional: contact preference.
2. **My Reports:** View your lost reports and their status (pending / claimed / resolved).
3. **Browse Found:** Filter by bus, category, date. View all found items.
4. **Potential Matches:** See found items that match your pending lost reports. Click **Claim & link** to link a lost report to a found item.

### Drivers

1. **Report Found:** Dashboard → Lost & Found → **Report Found Item**. Fill category, bus, route, “Found at”, date, description.
2. **View Found Items:** List updates in real time. Change the **Select Bus** dropdown to filter by bus.

---

## Categories

- Bag, Phone, Wallet, Keys, Water Bottle, Books/Notes, ID Card, Earphones, Umbrella, Other.

---

## Optional Extensions

- **Mark resolved:** Add a “Mark resolved” button on claimed items (driver or student) and set both lost and found to `status: "resolved"` when the item is returned.
- **Image URL:** Add an optional `imageUrl` field and Firebase Storage upload for photos.
- **Notifications:** When a new found item matches a user’s lost report, trigger an in-app or push notification.

---

## Files Touched

- **Student:** `student.html.html` (Lost & Found section), `student.js` (Lost & Found logic), `student.css` (L&F styles).
- **Driver:** `htmlfordriver.html` (L&F section + Report Found modal), `javascriptfordriver.js` (L&F logic), `cssfordriver.css` (L&F styles).

---

**Last updated:** January 2026
