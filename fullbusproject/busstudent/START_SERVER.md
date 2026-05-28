# 🚀 How to Start the Localhost Server

## Problem
You're seeing "ERR_CONNECTION_REFUSED" or "This site can't be reached" error.

This means the server is not running!

---

## ✅ SOLUTION: Start the Server

### Method 1: Using Command Prompt (Windows)

1. **Open Command Prompt:**
   - Press `Windows Key + R`
   - Type: `cmd`
   - Press Enter

2. **Navigate to the project folder:**
   ```bash
   cd C:\Users\prave\OneDrive\Apps\fullbusproject\fullbusproject\busstudent
   ```
   (Press Enter after typing)

3. **Start the server:**
   ```bash
   python -m http.server 8000
   ```
   (Press Enter)

4. **You should see:**
   ```
   Serving HTTP on :: port 8000 (http://[::]:8000/) ...
   ```

5. **Keep this window open!** Don't close it.

6. **Now open your browser:**
   - Go to: `http://localhost:8000/initialize-buses.html`
   - It should work now!

---

### Method 2: Using PowerShell (Windows)

1. **Open PowerShell:**
   - Press `Windows Key + X`
   - Click "Windows PowerShell" or "Terminal"

2. **Navigate to folder:**
   ```powershell
   cd C:\Users\prave\OneDrive\Apps\fullbusproject\fullbusproject\busstudent
   ```

3. **Start server:**
   ```powershell
   python -m http.server 8000
   ```

4. **Keep window open and open browser**

---

### Method 3: If Python doesn't work

If you get error "python is not recognized":

1. **Try with `python3` instead:**
   ```bash
   python3 -m http.server 8000
   ```

2. **Or try `py`:**
   ```bash
   py -m http.server 8000
   ```

---

## 📋 Complete Step-by-Step Process

### Step 1: Start Server
1. Open Command Prompt
2. Type: `cd C:\Users\prave\OneDrive\Apps\fullbusproject\fullbusproject\busstudent`
3. Press Enter
4. Type: `python -m http.server 8000`
5. Press Enter
6. **Keep this window open!**

### Step 2: Open Browser
1. Open Chrome/Firefox/Edge
2. Type: `http://localhost:8000/initialize-buses.html`
3. Press Enter
4. Page should load!

### Step 3: Fix Buses
1. Click blue button: "Fix Existing Buses (Add Route Data)"
2. Wait for success message
3. Done!

---

## ⚠️ Important Notes

- **Keep the server window open** while using the website
- If you close it, the website will stop working
- To stop the server, press `Ctrl + C` in the server window
- The server must be running for localhost to work

---

## 🔍 Troubleshooting

### Problem: "python is not recognized"
**Solution:**
- Install Python from python.org
- Or try: `py -m http.server 8000`
- Or try: `python3 -m http.server 8000`

### Problem: "Port 8000 is already in use"
**Solution:**
- Use a different port: `python -m http.server 8080`
- Then access: `http://localhost:8080/initialize-buses.html`

### Problem: "Access is denied"
**Solution:**
- Make sure you're in the correct folder
- Check if another program is using port 8000
- Try a different port (8080, 3000, etc.)

---

## ✅ Quick Checklist

- [ ] Opened Command Prompt
- [ ] Navigated to busstudent folder
- [ ] Started server with `python -m http.server 8000`
- [ ] See "Serving HTTP on..." message
- [ ] Kept server window open
- [ ] Opened browser to localhost:8000
- [ ] Page loads successfully!

---

**Once server is running, you can access all your pages!** 🎉