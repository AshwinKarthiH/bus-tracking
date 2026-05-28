# 🚌 How to Run Bus Driver Application

## Quick Start Guide

### Step 1: Start the Server

1. **Open Command Prompt:**
   - Press `Windows Key + R`
   - Type: `cmd`
   - Press Enter

2. **Navigate to busdriver folder:**
   ```bash
   cd C:\Users\prave\OneDrive\Apps\fullbusproject\fullbusproject\busdriver
   ```
   (Press Enter)

3. **Start the server:**
   ```bash
   python -m http.server 8001
   ```
   (Press Enter - using port 8001 so it doesn't conflict with student app)

4. **You should see:**
   ```
   Serving HTTP on :: port 8001 (http://[::]:8001/) ...
   ```

5. **Keep this window open!** Don't close it.

---

### Step 2: Open Driver Page

1. **Open your browser** (Chrome, Firefox, or Edge)

2. **Type this address:**
   ```
   http://localhost:8001/htmlfordriver.html
   ```

3. **Press Enter**

4. **The driver dashboard should load!**

---

## 📋 Complete URLs

Once server is running on port 8001:

- **Driver Page:** `http://localhost:8001/htmlfordriver.html`
- **Student Page:** `http://localhost:8000/student.html.html` (if server is running on 8000)

---

## 🔄 Running Both Student and Driver Apps

### Option 1: Two Different Ports (Recommended)

**Terminal 1 - Student App:**
```bash
cd C:\Users\prave\OneDrive\Apps\fullbusproject\fullbusproject\busstudent
python -m http.server 8000
```

**Terminal 2 - Driver App:**
```bash
cd C:\Users\prave\OneDrive\Apps\fullbusproject\fullbusproject\busdriver
python -m http.server 8001
```

**Then access:**
- Student: `http://localhost:8000/student.html.html`
- Driver: `http://localhost:8001/htmlfordriver.html`

---

### Option 2: Same Port (One at a Time)

1. Start server in busstudent folder on port 8000
2. Use student app
3. When done, stop server (Ctrl+C)
4. Start server in busdriver folder on port 8000
5. Use driver app

---

## 🚗 Driver App Features

The driver app allows you to:
- ✅ Login as driver
- ✅ Select your bus number
- ✅ Start GPS tracking
- ✅ Send alerts (Overcrowded, Delayed)
- ✅ Update bus location in real-time

---

## ⚠️ Important Notes

- **Keep the server window open** while using the app
- If you close it, the app will stop working
- To stop the server, press `Ctrl + C` in the server window
- Make sure you have internet connection for Firebase

---

## 🔍 Troubleshooting

### Problem: "python is not recognized"
**Solution:**
- Try: `py -m http.server 8001`
- Or: `python3 -m http.server 8001`

### Problem: "Port 8001 is already in use"
**Solution:**
- Use a different port: `python -m http.server 8002`
- Then access: `http://localhost:8002/htmlfordriver.html`

### Problem: "ERR_CONNECTION_REFUSED"
**Solution:**
- Make sure server is running
- Check if you're in the correct folder
- Verify the port number matches

---

## ✅ Quick Checklist

- [ ] Opened Command Prompt
- [ ] Navigated to busdriver folder
- [ ] Started server: `python -m http.server 8001`
- [ ] See "Serving HTTP..." message
- [ ] Kept server window open
- [ ] Opened browser: `http://localhost:8001/htmlfordriver.html`
- [ ] Driver page loads successfully!

---

**You're all set! The driver app is now running!** 🎉