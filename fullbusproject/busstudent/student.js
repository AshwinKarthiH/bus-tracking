import { db } from "./firebase.js";
import { ref, onValue, set, get, update, push } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";




// ================== Element References ==================
// Wait for DOM to be ready (modules run after DOM is parsed, but adding safety check)
const frontPage = document.getElementById("frontPage");
const signUpPage = document.getElementById("signUpPage");
const loginUpPage = document.getElementById("loginUpPage");

// Buttons
const signUpBtn = document.getElementById("signUp");
const loginUpBtn = document.getElementById("loginUp");
const backSignUpBtn = document.getElementById("backSignUp");
const backLoginBtn = document.getElementById("backLogin");
const submitSignUpBtn = document.getElementById("submitSignUp");
const submitLoginBtn = document.getElementById("submitLogin");

// Debug: Check if buttons are found
if (!signUpBtn) console.error("Sign Up button not found!");
if (!loginUpBtn) console.error("Login button not found!");

// Sign Up Inputs
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const errorName = document.getElementById("errormessage1");
const errorPassword = document.getElementById("errormessage2");
const submitError = document.getElementById("submit-error");

// Login Inputs
const loginNameInput = document.getElementById("names");
const loginPasswordInput = document.getElementById("passwords");
const errorLoginName = document.getElementById("errormsg1");
const errorLoginPassword = document.getElementById("errormsg2");
const successMsg = document.getElementById("success");

//Dashboard
const dashBoard = document.getElementById("dashBoard");
let dashBoardUserName = document.getElementById("dashBoardUserName");
const dashboardLogOut = document.getElementById("dashboardLogOut");
let welcomeStudent = document.getElementById("studentName");
let options = document.getElementById("options");
let busName = document.getElementById("busName");
let route = document.getElementById("route");
let trackBusBtn = document.getElementById("trackBusBtn");
let mapBox = document.getElementById("mapBox");
let mapFrame = document.getElementById("mapFrame");
let locationText = document.getElementById("locationText");
let busAlert = document.getElementById("busAlert");

// Booking Section Elements
const busesList = document.getElementById("busesList");
const bookingStatus = document.getElementById("bookingStatus");
const myBookings = document.getElementById("myBookings");
let currentStudentName = ""; // Will be set after login
let selectedSeatNumber = null; // Currently selected seat
let currentBusForBooking = null; // Bus being booked
let currentRouteForBooking = null; // Route for current booking
// ================== Navigation ==================
// Ensure elements exist before adding event listeners
if (signUpBtn) {
    signUpBtn.addEventListener("click", () => {
        console.log("Sign Up button clicked");
        if (frontPage) frontPage.classList.add("d-none");
        if (signUpPage) signUpPage.classList.remove("d-none");
    });
} else {
    console.error("Sign Up button not found! Check HTML.");
}

if (loginUpBtn) {
    loginUpBtn.addEventListener("click", () => {
        console.log("Login button clicked");
        if (frontPage) frontPage.classList.add("d-none");
        if (loginUpPage) loginUpPage.classList.remove("d-none");
    });
} else {
    console.error("Login button not found! Check HTML.");
}

if (backSignUpBtn) {
    backSignUpBtn.addEventListener("click", () => {
        if (signUpPage) signUpPage.classList.add("d-none");
        if (frontPage) frontPage.classList.remove("d-none");
        if (nameInput) nameInput.value = "";
        if (passwordInput) passwordInput.value = "";
    });
}

if (backLoginBtn) {
    backLoginBtn.addEventListener("click", () => {
        if (loginUpPage) loginUpPage.classList.add("d-none");
        if (frontPage) frontPage.classList.remove("d-none");
        if (loginNameInput) loginNameInput.value = "";
        if (loginPasswordInput) loginPasswordInput.value = "";
    });
}

// ================== Validation Helpers ==================
function validateField(input, errorElement) {
    if (input.value.trim() === "") {
        errorElement.textContent = "*Required";
        return false;
    } else {
        errorElement.textContent = "";
        return true;
    }
}

// ================== Sign Up ==================
if (nameInput) {
nameInput.addEventListener("blur", () => validateField(nameInput, errorName));
}
if (passwordInput) {
passwordInput.addEventListener("blur", () => validateField(passwordInput, errorPassword));
}

if (submitSignUpBtn) {
submitSignUpBtn.addEventListener("click", () => {
    const validName = validateField(nameInput, errorName);
    const validPassword = validateField(passwordInput, errorPassword);

    if (!validName || !validPassword) {
            if (submitError) submitError.textContent = "Please fill the form completely";
        return;
    }

    // Save credentials in localStorage
    localStorage.setItem("name", nameInput.value.trim());
    localStorage.setItem("password", passwordInput.value.trim());

    // Redirect to login page
        if (signUpPage) signUpPage.classList.add("d-none");
        if (loginUpPage) loginUpPage.classList.remove("d-none");
        if (submitError) submitError.textContent = "";
    });
}
// ================== dashBoard ==================
let DashBoard = function() {
    loginUpPage.classList.add("d-none");
    dashBoard.classList.remove("d-none");
}

if (dashboardLogOut) {
dashboardLogOut.addEventListener("click", () => {
        if (dashBoard) dashBoard.classList.add("d-none");
        if (frontPage) frontPage.classList.remove("d-none");
        currentStudentName = ""; // Clear student name on logout
        // Clear booking UI
        if (busesList) busesList.innerHTML = "";
        if (myBookings) myBookings.innerHTML = "";
        if (bookingStatus) bookingStatus.classList.add("d-none");
    });
}

//===============Selection=========
if (options) {
    options.addEventListener("change", function(event) {
        console.log("Bus selection changed to:", event.target.value);
        console.log("busName element:", busName);
        console.log("route element:", route);
        
        if (!busName || !route) {
            console.error("Bus detail elements not found!");
            return;
        }
        
        if (event.target.value === "Bus2") {
            // Clear and set new content
            busName.textContent = "";
            route.textContent = "";
            busName.textContent = "Bus Number: Bus2";
            route.textContent = "Route: Pournamiram → Ramapuram";
            mapBox.classList.add("d-none");
            console.log("Updated to Bus2 - busName text:", busName.textContent);
        } else if (event.target.value === "SRM-42") {
            // Clear and set new content
            busName.textContent = "";
            route.textContent = "";
            busName.textContent = "Bus Number: SRM-42";
            route.textContent = "Route: Tambaram → Ramapuram";
            mapBox.classList.add("d-none");
            console.log("Updated to SRM-42 - busName text:", busName.textContent);
        }
    });
} else {
    console.error("Options dropdown not found!");
}

//===========Map=========
// Variables for tracking
let studentWatchId = null;
let currentBusCoordinates = { lat: null, lng: null };
let currentStudentCoordinates = { lat: null, lng: null };
let mapInstance = null; // Leaflet map instance
let busMarker = null; // Leaflet marker
let studentMarker = null; // Leaflet marker
let routeLine = null; // Leaflet polyline

trackBusBtn.addEventListener("click", () => {
    mapBox.classList.remove("d-none");

    const busNumber = options.value;

    if (busNumber === "") {
        alert("Please select a bus");
        return;
    }

    if (!currentStudentName) {
        alert("Please login first");
        return;
    }

    locationText.textContent = "🟡 Connecting to live tracking...";

    // Don't initialize map yet - wait for coordinates
    // Map will be initialized when we have both student and bus locations

    startLiveTracking(busNumber);
    startAlertListener(busNumber);
    startStudentLocationTracking(); // Start tracking student location
});

function startLiveTracking(busNumber) {
    const busRef = ref(db, `buses/${busNumber}/location`);

    onValue(busRef, (snapshot) => {
        const data = snapshot.val();

        // 🔍 Debug (keep this for now)
       // console.log("Firebase data:", data);

        if (
            !data ||
            typeof data.lat !== "number" ||
            typeof data.lng !== "number"
        ) {
            locationText.textContent = "❌ Bus not started yet";
            return;
        }

        const lat = parseFloat(data.lat);
        const lng = parseFloat(data.lng);

        // Use exact same coordinate values for both display and map
        const latStr = lat.toFixed(5);
        const lngStr = lng.toFixed(5);

        // Store bus coordinates for distance calculation
        currentBusCoordinates = { lat, lng };

        // Display coordinates (same values used in map URL below)
        locationText.textContent =
            `🟢 ${busNumber} Live Location: ${latStr}, ${lngStr}`;
            

        // Update map with both bus and student locations (properly await the async function)
        updateMapWithBothMarkers(lat, lng).catch(error => {
            console.error("Error updating map:", error);
        });
        console.log(mapFrame.src);
    });
    
}

/**
 * Start tracking student location
 * NEW: Collects student GPS coordinates and stores in Firebase
 */
function startStudentLocationTracking() {
    if (!navigator.geolocation) {
        console.error("Geolocation not supported");
        alert("Geolocation is not supported on this device");
        return;
    }

    // Request permission and get initial location
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            currentStudentCoordinates = { lat, lng };

            console.log(`Student Location: ${lat}, ${lng}`);

            // Save to Firebase
            saveStudentLocation(lat, lng);

            // Start watching for changes
            studentWatchId = navigator.geolocation.watchPosition(
                (position) => {
                    const newLat = position.coords.latitude;
                    const newLng = position.coords.longitude;

                    currentStudentCoordinates = { lat: newLat, lng: newLng };

                    // Update Firebase with new location
                    saveStudentLocation(newLat, newLng);

                    // Update map
                    if (currentBusCoordinates.lat && currentBusCoordinates.lng) {
                        updateMapWithBothMarkers(currentBusCoordinates.lat, currentBusCoordinates.lng);
                    }
                },
                (error) => {
                    console.error("Student location error:", error);
                    if (error.code === 1) {
                        locationText.textContent = "❌ Location permission denied";
                    }
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
        },
        (error) => {
            console.error("Initial location error:", error);
            alert("Unable to get your location. Please check location permissions.");
        }
    );
}

/**
 * Save student location to Firebase
 */
function saveStudentLocation(lat, lng) {
    if (!currentStudentName) return;

    const timestamp = new Date().toISOString();

    try {
        const studentLocationRef = ref(db, `bookings/${currentStudentName}/location`);
        set(studentLocationRef, {
            lat: lat,
            lng: lng,
            timestamp: timestamp
        });
    } catch (error) {
        console.error("Error saving student location:", error);
    }
}

/**
 * Decode Google/OSRM encoded polyline to array of { lat, lng }
 * Precision 5 = 1e5 (OSRM default)
 */
function decodePolyline(encoded, precision = 5) {
    const factor = Math.pow(10, precision);
    const len = encoded.length;
    let i = 0;
    const out = [];
    let lat = 0, lng = 0;
    while (i < len) {
        let b, shift = 0, result = 0;
        do {
            b = encoded.charCodeAt(i++) - 63;
            result |= (b & 0x1f) << shift;
            shift += 5;
        } while (b >= 0x20);
        const dlat = (result & 1) ? ~(result >>> 1) : (result >>> 1);
        lat += dlat;
        shift = 0;
        result = 0;
        do {
            b = encoded.charCodeAt(i++) - 63;
            result |= (b & 0x1f) << shift;
            shift += 5;
        } while (b >= 0x20);
        const dlng = (result & 1) ? ~(result >>> 1) : (result >>> 1);
        lng += dlng;
        out.push({ lat: lat / factor, lng: lng / factor });
    }
    return out;
}

/**
 * Get OSRM route: actual road distance (km) + route geometry for drawing.
 * Bus = start, Student = destination. Returns { distanceKm, path }.
 */
async function getOSRMRouteAndDistance(busLat, busLng, studentLat, studentLng) {
    try {
        if (!busLat || !busLng || !studentLat || !studentLng) return { distanceKm: null, path: null };
        // OSRM: lon,lat. Origin = bus (start), destination = student.
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${busLng},${busLat};${studentLng},${studentLat}?overview=full&geometries=polyline`;
        const response = await fetch(osrmUrl, { signal: AbortSignal.timeout(8000) });
        if (!response.ok) return { distanceKm: null, path: null };
        const data = await response.json();
        if (data.code !== "Ok" || !data.routes?.length) return { distanceKm: null, path: null };
        const r = data.routes[0];
        const distanceKm = (r.distance || 0) / 1000;
        let path = [];
        if (r.geometry) {
            path = decodePolyline(r.geometry, 5);
            if (path.length < 2) path = [];
        }
        return { distanceKm, path };
    } catch (e) {
        console.error("OSRM route error:", e);
        return { distanceKm: null, path: null };
    }
}

/**
 * Format distance for display
 */
function formatDistance(distanceKm) {
    if (!distanceKm) return "Calculating...";
    if (distanceKm < 1) {
        return `${(distanceKm * 1000).toFixed(0)}m`;
    }
    return `${distanceKm.toFixed(2)}km`;
}

/**
 * Initialize Leaflet Map at specific coordinates (Open Source - No API Key Required)
 */
function initializeMap(lat, lng) {
    const mapContainer = document.getElementById("mapFrame");
    if (!mapContainer) {
        console.error("Map container not found");
        return;
    }
    
    // Check if Leaflet is loaded, retry if not
    if (typeof L === 'undefined') {
        console.warn("Leaflet library not loaded yet, retrying...");
        let retries = 0;
        const checkInterval = setInterval(() => {
            retries++;
            if (typeof L !== 'undefined') {
                clearInterval(checkInterval);
                initializeMap(lat, lng);
            } else if (retries > 20) {
                clearInterval(checkInterval);
                console.error("Leaflet failed to load after 10 seconds");
                if (mapContainer) {
                    mapContainer.innerHTML = `
                        <div style="padding: 20px; text-align: center; color: #666;">
                            <p><strong>⚠️ Map library failed to load</strong></p>
                            <p>Please check your internet connection and refresh the page.</p>
                            <p><small>Using Leaflet (OpenStreetMap) - no API key required</small></p>
                        </div>
                    `;
                }
            }
        }, 500);
        return;
    }
    
    try {
        // Clear container
        mapContainer.innerHTML = '';
        
        // Create Leaflet map
        mapInstance = L.map(mapContainer, {
            center: [lat, lng],
            zoom: 14,
            zoomControl: true,
            attributionControl: true
        });
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(mapInstance);
        
        console.log("Leaflet map initialized successfully");
    } catch (error) {
        console.error("Error initializing Leaflet map:", error);
        if (mapContainer) {
            mapContainer.innerHTML = `<div style="padding: 20px; text-align: center; color: #d32f2f;"><strong>Error loading map:</strong> ${error.message}</div>`;
        }
    }
}

/**
 * Update map with both bus (with bus icon) and student (with location icon) markers
 */
async function updateMapWithBothMarkers(busLat, busLng) {
    if (!currentStudentCoordinates.lat || !currentStudentCoordinates.lng) {
        console.warn("Student coordinates not available yet");
        return;
    }

    const studentLat = currentStudentCoordinates.lat;
    const studentLng = currentStudentCoordinates.lng;

    console.log("Updating map with Bus:", busLat, busLng, "Student:", studentLat, studentLng);

    // Initialize map on first call
    if (!mapInstance) {
        const centerLat = (busLat + studentLat) / 2;
        const centerLng = (busLng + studentLng) / 2;
        initializeMap(centerLat, centerLng);
    }

    // Fetch road distance + route geometry from OSRM (bus = start, student = destination)
    let actualTravelDistance = null;
    let travelDistanceText = "Calculating...";
    let routePath = [];

    try {
        const { distanceKm, path } = await getOSRMRouteAndDistance(busLat, busLng, studentLat, studentLng);
        actualTravelDistance = distanceKm;
        routePath = path || [];
        if (actualTravelDistance != null && actualTravelDistance > 0) {
            travelDistanceText = formatDistance(actualTravelDistance);
        } else {
            travelDistanceText = "Unable to calculate road distance";
        }
    } catch (err) {
        console.error("Error getting route:", err);
        travelDistanceText = "Unable to calculate road distance";
    }

    // Remove old markers and route line (Leaflet)
    if (busMarker && mapInstance) mapInstance.removeLayer(busMarker);
    if (studentMarker && mapInstance) mapInstance.removeLayer(studentMarker);
    if (routeLine && mapInstance) mapInstance.removeLayer(routeLine);

    // Bus = start (red), Student = destination (blue) - Leaflet markers
    const busIcon = L.divIcon({
        className: 'custom-bus-marker',
        html: '<div style="background: #ff6b6b; border: 3px solid white; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; font-size: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">🚌</div>',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
    
    busMarker = L.marker([busLat, busLng], { icon: busIcon })
        .addTo(mapInstance)
        .bindPopup(`🚌 Bus (Start)<br>${busLat.toFixed(6)}, ${busLng.toFixed(6)}`);

    const studentIcon = L.divIcon({
        className: 'custom-student-marker',
        html: '<div style="background: #4ecdc4; border: 3px solid white; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; font-size: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">📍</div>',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
    
    studentMarker = L.marker([studentLat, studentLng], { icon: studentIcon })
        .addTo(mapInstance)
        .bindPopup(`📍 You (Destination)<br>${studentLat.toFixed(6)}, ${studentLng.toFixed(6)}`);

    // Draw road route (OSRM path) if available; otherwise straight line fallback
    const linePath = routePath.length >= 2
        ? routePath.map(p => [p.lat, p.lng])
        : [[busLat, busLng], [studentLat, studentLng]];

    routeLine = L.polyline(linePath, {
        color: '#667eea',
        weight: 4,
        opacity: 0.9,
        smoothFactor: 1
    }).addTo(mapInstance);

    // Create bounds to fit both markers with padding
    const bounds = L.latLngBounds([[busLat, busLng], [studentLat, studentLng]]);
    mapInstance.fitBounds(bounds, { padding: [50, 50] });

    // Update display text
    const busLatStr = busLat.toFixed(6);
    const busLngStr = busLng.toFixed(6);
    const studentLatStr = studentLat.toFixed(6);
    const studentLngStr = studentLng.toFixed(6);

    // Get Directions: origin = bus (start), destination = student
    const mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${busLat},${busLng}&destination=${studentLat},${studentLng}&travelmode=driving`;

    locationText.innerHTML = `
        <div class="tracking-info">
            <p><strong>🚌 Bus (Start):</strong> ${busLatStr}, ${busLngStr}</p>
            <p><strong>📍 You (Destination):</strong> ${studentLatStr}, ${studentLngStr}</p>
            <p class="distance-info"><strong>🛣️ Road Distance:</strong> <span class="distance-value">${travelDistanceText}</span></p>
            <p class="mt-2">
                <small style="color: #fff; opacity: 0.9;">Road distance via OSRM (not straight line)</small>
            </p>
            <p class="mt-2">
                <a href="${mapUrl}" target="_blank" class="btn btn-sm btn-info">
                    🗺️ Get Directions & ETA
                </a>
            </p>
        </div>
    `;
}
function startAlertListener(busNumber) {
    // Matches path set by driver: buses/[busNumber]/alerts
    const alertRef = ref(db, `buses/${busNumber}/alerts`);

    onValue(alertRef, (snapshot) => {
        const data = snapshot.val();
        
        // Hide if no data or data is old (e.g., > 1 hour)
        if (!data || (Date.now() - data.timestamp > 3600000)) {
             busAlert.classList.add("d-none");
             return;
        }

        displayAlertBanner(data);
    });
}

function displayAlertBanner(data) {
    busAlert.className = "alert-banner"; 
    
    let icon = "";
    let message = "";

    if (data.type === "Overcrowded") {
        busAlert.classList.add("alert-overcrowded");
        message = `<strong>DRIVER ALERT:</strong> ⚠️Bus Overcrowded (${data.standingPassengers} standing)`;
    } else if (data.type === "Delayed") {
        busAlert.classList.add("alert-delayed");
        message = `<strong>DRIVER ALERT:</strong> ⚠️Bus Delayed (${data.delayMinutes} mins)`;
    } else {
        busAlert.classList.add("d-none");
        return;
    }

    busAlert.innerHTML = `<span>${icon}   ${message}</span>`;
    busAlert.classList.remove("d-none");
}





// ================== Login ==================
if (loginNameInput) {
loginNameInput.addEventListener("blur", () => validateField(loginNameInput, errorLoginName));
}
if (loginPasswordInput) {
loginPasswordInput.addEventListener("blur", () => validateField(loginPasswordInput, errorLoginPassword));
}

if (submitLoginBtn) {
submitLoginBtn.addEventListener("click", () => {
    const storedName = localStorage.getItem("name");
    const storedPassword = localStorage.getItem("password");

    if (
            loginNameInput && loginNameInput.value.trim() === storedName &&
            loginPasswordInput && loginPasswordInput.value.trim() === storedPassword
        ) {
            if (successMsg) successMsg.textContent = "";
            if (loginNameInput) loginNameInput.value = "";
            if (loginPasswordInput) loginPasswordInput.value = "";
            if (nameInput) nameInput.value = "";
            if (passwordInput) passwordInput.value = "";
            if (dashBoardUserName) dashBoardUserName.textContent = storedName;
            if (welcomeStudent) welcomeStudent.textContent = storedName;
            currentStudentName = storedName; // Store student name for booking
        DashBoard();
            // Load buses and bookings after login
            loadAvailableBuses();
            loadMyBookings();
            initLostFound();
    } else {
            if (successMsg) {
        successMsg.textContent = "Invalid Credentials";
        successMsg.style.color = "red";
    }
        }
    });
}

// ================== Bus Booking System ==================

/**
 * Load available buses from Firebase and display them
 * Each bus has exactly 30 seats
 */
function loadAvailableBuses() {
    console.log("Loading available buses...");
    
    // Check if busesList element exists
    if (!busesList) {
        console.error("busesList element not found!");
        return;
    }
    
    const busesRef = ref(db, "buses");
    
    onValue(busesRef, (snapshot) => {
        const busesData = snapshot.val();
        console.log("Buses data from Firebase:", busesData);
        
        if (!busesData) {
            console.warn("No buses data in Firebase. Please initialize buses first.");
            busesList.innerHTML = `
                <div class="alert alert-warning">
                    <strong>⚠️ No buses available!</strong><br>
                    Please initialize buses first by opening <a href="initialize-buses.html" target="_blank">initialize-buses.html</a> and clicking "Initialize Buses".
                </div>
            `;
            return;
        }
        
        // Clear previous content
        busesList.innerHTML = "";
        
        let busesFound = 0;
        
        // Convert object to array and display each bus
        Object.keys(busesData).forEach(busNumber => {
            const bus = busesData[busNumber];
            console.log(`Processing bus: ${busNumber}`, bus);
            
            // Skip if bus doesn't have booking-related data
            if (!bus.route) {
                console.log(`Skipping ${busNumber} - no route data`);
                return;
            }
            
            // Calculate available seats from seats data (30 total seats)
            const totalSeats = 30;
            const seats = bus.seats || {};
            const bookedSeatsCount = Object.keys(seats).filter(seatNum => {
                const seat = seats[seatNum];
                return seat && seat.booked === true;
            }).length;
            const availableSeats = totalSeats - bookedSeatsCount;
            
            const timing = bus.timing || "Not specified";
            const route = bus.route || "Route not set";
            
            // Create bus card
            const busCard = document.createElement("div");
            busCard.className = "bus-card mb-3";
            busCard.innerHTML = `
                <div class="bus-card-header">
                    <h5 class="mb-1">🚌 ${busNumber}</h5>
                </div>
                <div class="bus-card-body">
                    <p class="mb-2"><strong>Route:</strong> ${route}</p>
                    <p class="mb-2"><strong>Available Seats:</strong> 
                        <span class="seat-count ${availableSeats > 0 ? 'text-success' : 'text-danger'}">${availableSeats}</span> / ${totalSeats}
                    </p>
                    <p class="mb-3"><strong>⏰ Timing:</strong> ${timing}</p>
                    <button class="btn btn-book btn-primary w-100" 
                            data-bus-number="${busNumber}" 
                            data-route="${route}"
                            ${availableSeats === 0 ? 'disabled' : ''}>
                        ${availableSeats === 0 ? '🚫 Seats Full' : '📝 Select Seat'}
                    </button>
                </div>
            `;
            
            busesList.appendChild(busCard);
            busesFound++;
        });
        
        if (busesFound === 0) {
            busesList.innerHTML = `
                <div class="alert alert-info">
                    <strong>ℹ️ No buses with route information found.</strong><br>
                    Please make sure buses are initialized with route data.
                </div>
            `;
            return;
        }
        
        console.log(`Successfully loaded ${busesFound} bus(es)`);
        
        // Add event listeners to all book buttons
        const bookButtons = busesList.querySelectorAll(".btn-book");
        bookButtons.forEach(button => {
            button.addEventListener("click", function() {
                const busNumber = this.getAttribute("data-bus-number");
                const route = this.getAttribute("data-route");
                openSeatSelectionModal(busNumber, route);
            });
        });
    }, (error) => {
        console.error("Error loading buses:", error);
        if (busesList) {
            busesList.innerHTML = `
                <div class="alert alert-danger">
                    <strong>❌ Error loading buses!</strong><br>
                    ${error.message || "Please check your Firebase connection and try again."}
                </div>
            `;
        }
    });
}

/**
 * Open seat selection modal
 */
async function openSeatSelectionModal(busNumber, route) {
    if (!currentStudentName) {
        showBookingStatus("Please login first", "danger");
        return;
    }
    
    // Check if student already has a booking
    const bookingRef = ref(db, `bookings/${currentStudentName}`);
    const bookingSnapshot = await get(bookingRef);
    
    if (bookingSnapshot.exists()) {
        const existingBooking = bookingSnapshot.val();
        showBookingStatus(`❌ You already have a booking for bus ${existingBooking.busNumber}, Seat ${existingBooking.seatNumber}. Only one booking allowed per student.`, "danger");
        return;
    }
    
    currentBusForBooking = busNumber;
    currentRouteForBooking = route;
    selectedSeatNumber = null;
    
    // Update modal header
    document.getElementById("modalBusNumber").textContent = busNumber;
    document.getElementById("modalRoute").textContent = route;
    
    // Load and display seats
    await loadSeatMap(busNumber);
    
    // Show modal
    $('#seatSelectionModal').modal('show');
}

/**
 * Load and display seat map (30 seats)
 */
async function loadSeatMap(busNumber) {
    try {
        const busRef = ref(db, `buses/${busNumber}`);
        const busSnapshot = await get(busRef);
        
        if (!busSnapshot.exists()) {
            showBookingStatus("❌ Bus not found", "danger");
            return;
        }
        
        const busData = busSnapshot.val();
        const seats = busData.seats || {};
        
        // Calculate available seats
        const bookedSeatsCount = Object.keys(seats).filter(seatNum => seats[seatNum] && seats[seatNum].booked).length;
        const availableSeats = 30 - bookedSeatsCount;
        
        document.getElementById("modalAvailableSeats").textContent = availableSeats;
        
        // Generate seat map (30 seats in 2 columns, 15 rows each side)
        const seatMap = document.getElementById("seatMap");
        seatMap.innerHTML = "";
        
        // Create 30 seats (arranged in 2 columns of 15 seats each)
        for (let seatNum = 1; seatNum <= 30; seatNum++) {
            const seatDiv = document.createElement("div");
            seatDiv.className = "seat";
            seatDiv.dataset.seatNumber = seatNum;
            
            // Check if seat is booked
            const seatData = seats[seatNum];
            const isBooked = seatData && seatData.booked === true;
            
            if (isBooked) {
                seatDiv.className += " seat-booked";
                seatDiv.textContent = seatNum;
                seatDiv.title = `Seat ${seatNum} - Booked`;
            } else {
                seatDiv.className += " seat-available";
                seatDiv.textContent = seatNum;
                seatDiv.title = `Seat ${seatNum} - Available`;
                
                // Add click handler for available seats
                seatDiv.addEventListener("click", () => selectSeat(seatNum));
            }
            
            seatMap.appendChild(seatDiv);
        }
        
        // Reset confirm button
        const confirmBtn = document.getElementById("confirmBookingBtn");
        confirmBtn.disabled = true;
        document.getElementById("selectedSeatInfo").textContent = "";
        
    } catch (error) {
        console.error("Error loading seat map:", error);
        showBookingStatus("❌ Error loading seats. Please try again.", "danger");
    }
}

/**
 * Select a seat
 */
function selectSeat(seatNumber) {
    // Remove previous selection
    const previousSelected = document.querySelector(".seat-selected");
    if (previousSelected) {
        previousSelected.classList.remove("seat-selected");
        if (!previousSelected.classList.contains("seat-booked")) {
            previousSelected.classList.add("seat-available");
        }
    }
    
    // Mark new seat as selected
    const seatElement = document.querySelector(`[data-seat-number="${seatNumber}"]`);
    if (seatElement && !seatElement.classList.contains("seat-booked")) {
        seatElement.classList.remove("seat-available");
        seatElement.classList.add("seat-selected");
        selectedSeatNumber = seatNumber;
        
        // Update UI
        document.getElementById("selectedSeatInfo").textContent = `Selected: Seat ${seatNumber}`;
        document.getElementById("confirmBookingBtn").disabled = false;
    }
}

/**
 * Confirm booking with selected seat
 */
async function confirmBooking() {
    if (!selectedSeatNumber || !currentBusForBooking || !currentStudentName) {
        showBookingStatus("❌ Please select a seat first", "danger");
        return;
    }
    
    // Disable button to prevent double clicks
    const confirmBtn = document.getElementById("confirmBookingBtn");
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Processing...";
    
    try {
        // Check if seat is still available (race condition protection)
        const busRef = ref(db, `buses/${currentBusForBooking}`);
        const busSnapshot = await get(busRef);
        
        if (!busSnapshot.exists()) {
            showBookingStatus("❌ Bus not found", "danger");
            $('#seatSelectionModal').modal('hide');
            return;
        }
        
        const busData = busSnapshot.val();
        const seats = busData.seats || {};
        const seatData = seats[selectedSeatNumber];
        
        // Check if seat is already booked
        if (seatData && seatData.booked === true) {
            showBookingStatus(`❌ Seat ${selectedSeatNumber} is already booked. Please select another seat.`, "danger");
            await loadSeatMap(currentBusForBooking); // Refresh seat map
            confirmBtn.disabled = false;
            confirmBtn.textContent = "Confirm Booking";
            return;
        }
        
        // Check if student already has a booking
        const bookingRef = ref(db, `bookings/${currentStudentName}`);
        const bookingSnapshot = await get(bookingRef);
        
        if (bookingSnapshot.exists()) {
            showBookingStatus(`❌ You already have a booking. Only one booking allowed per student.`, "danger");
            $('#seatSelectionModal').modal('hide');
            return;
        }
        
        // Perform booking transaction
        const timestamp = new Date().toISOString();
        
        // Update seat status and create booking record
        const updates = {};
        updates[`buses/${currentBusForBooking}/seats/${selectedSeatNumber}`] = {
            booked: true,
            studentName: currentStudentName,
            bookedAt: timestamp
        };
        
        // Update availableSeats count
        const bookedSeatsCount = Object.keys(seats).filter(seatNum => {
            if (parseInt(seatNum) === selectedSeatNumber) return true;
            return seats[seatNum] && seats[seatNum].booked === true;
        }).length;
        updates[`buses/${currentBusForBooking}/availableSeats`] = 30 - bookedSeatsCount;
        
        // Create booking record
        updates[`bookings/${currentStudentName}`] = {
            studentName: currentStudentName,
            busNumber: currentBusForBooking,
            route: currentRouteForBooking,
            seatNumber: selectedSeatNumber,
            timestamp: timestamp
        };
        
        await update(ref(db), updates);
        
        // Success!
        showBookingStatus(`✅ Booking Successful! You have booked Seat ${selectedSeatNumber} on ${currentBusForBooking} (${currentRouteForBooking})`, "success");
        
        // Close modal
        $('#seatSelectionModal').modal('hide');
        
        // Refresh buses list and my bookings
        setTimeout(() => {
            loadAvailableBuses();
            loadMyBookings();
        }, 500);
        
    } catch (error) {
        console.error("Booking error:", error);
        showBookingStatus("❌ Error processing booking. Please try again.", "danger");
        confirmBtn.disabled = false;
        confirmBtn.textContent = "Confirm Booking";
    }
}

// Add event listener for confirm booking button
// Use event delegation since modal is created dynamically
document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "confirmBookingBtn") {
        confirmBooking();
    }
});

/**
 * Load and display student's current booking
 */
function loadMyBookings() {
    if (!currentStudentName) {
        return;
    }
    
    const bookingRef = ref(db, `bookings/${currentStudentName}`);
    
    onValue(bookingRef, (snapshot) => {
        const bookingData = snapshot.val();
        
        if (!bookingData) {
            myBookings.innerHTML = '<p class="text-muted">No active bookings</p>';
            return;
        }
        
        // Format timestamp
        const bookingDate = new Date(bookingData.timestamp);
        const formattedDate = bookingDate.toLocaleString();
        
        const seatNumber = bookingData.seatNumber || "N/A";
        
        myBookings.innerHTML = `
            <div class="booking-card p-3">
                <p><strong>Bus Number:</strong> ${bookingData.busNumber}</p>
                <p><strong>Route:</strong> ${bookingData.route}</p>
                <p><strong>Seat Number:</strong> <span class="badge badge-primary">${seatNumber}</span></p>
                <p><strong>Booked On:</strong> ${formattedDate}</p>
                <button class="btn btn-danger btn-sm mt-2" id="cancelBookingBtn">Cancel Booking</button>
            </div>
        `;
        
        // Add cancel booking listener
        const cancelBtn = document.getElementById("cancelBookingBtn");
        if (cancelBtn) {
            cancelBtn.addEventListener("click", () => {
                cancelBooking(bookingData.busNumber, bookingData.seatNumber);
            });
        }
    }, (error) => {
        console.error("Error loading bookings:", error);
        myBookings.innerHTML = '<p class="text-danger">Error loading bookings</p>';
    });
}

/**
 * Cancel a booking
 */
async function cancelBooking(busNumber, seatNumber) {
    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }
    
    try {
        // Get current bus data
        const busRef = ref(db, `buses/${busNumber}`);
        const busSnapshot = await get(busRef);
        
        if (busSnapshot.exists()) {
            const busData = busSnapshot.val();
            const seats = busData.seats || {};
            
            // Calculate new available seats count
            const bookedSeatsCount = Object.keys(seats).filter(seatNum => {
                if (parseInt(seatNum) === seatNumber) return false; // Exclude this seat
                return seats[seatNum] && seats[seatNum].booked === true;
            }).length;
            
            // Update seat status and available seats count
            const updates = {};
            updates[`buses/${busNumber}/seats/${seatNumber}`] = null; // Remove seat booking
            updates[`buses/${busNumber}/availableSeats`] = 30 - bookedSeatsCount;
            updates[`bookings/${currentStudentName}`] = null; // Remove booking record
            
            await update(ref(db), updates);
            
            showBookingStatus("✅ Booking cancelled successfully", "success");
            
            // Refresh
            setTimeout(() => {
                loadAvailableBuses();
                loadMyBookings();
            }, 500);
        }
    } catch (error) {
        console.error("Error cancelling booking:", error);
        showBookingStatus("❌ Error cancelling booking", "danger");
    }
}

/**
 * Show booking status message
 */
function showBookingStatus(message, type) {
    bookingStatus.textContent = message;
    bookingStatus.className = `alert alert-${type}`;
    bookingStatus.classList.remove("d-none");
    
    // Auto-hide after 5 seconds for success/info messages
    if (type === "success" || type === "info") {
        setTimeout(() => {
            bookingStatus.classList.add("d-none");
        }, 5000);
    }
}

// ================== Lost & Found (Advanced) ==================
const LOST_FOUND_CATEGORIES = ["Bag", "Phone", "Wallet", "Keys", "Water Bottle", "Books/Notes", "ID Card", "Earphones", "Umbrella", "Other"];
const LOST_FOUND_STATUS = { pending: "pending", matched: "matched", claimed: "claimed", resolved: "resolved" };

function showLostFoundStatus(msg, type) {
    const el = document.getElementById("lostFoundStatus");
    if (!el) return;
    el.textContent = msg;
    el.className = `alert alert-${type} mb-3`;
    el.classList.remove("d-none");
    if (type === "success" || type === "info") setTimeout(() => el.classList.add("d-none"), 5000);
}

function formatLFDate(ts) {
    if (!ts) return "—";
    const d = typeof ts === "number" ? new Date(ts) : new Date(ts);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

async function reportLost() {
    if (!currentStudentName) {
        showLostFoundStatus("Please log in first.", "danger");
        return;
    }
    const form = document.getElementById("reportLostForm");
    const cat = document.getElementById("lfCategory");
    const bus = document.getElementById("lfBus");
    const route = document.getElementById("lfRoute");
    const dateEl = document.getElementById("lfDate");
    const desc = document.getElementById("lfDescription");
    const contact = document.getElementById("lfContact");
    if (!cat || !bus || !dateEl || !desc) return;
    const category = cat.value ? cat.value.trim() : "";
    const busNumber = bus.value ? bus.value.trim() : "";
    const routeVal = (route && route.value.trim()) || "";
    const dateVal = dateEl.value;
    const description = desc.value.trim();
    const contactVal = (contact && contact.value.trim()) || "";
    
    // Validate required fields
    if (!category || category === "" || !busNumber || busNumber === "" || !dateVal || !description) {
        showLostFoundStatus("Please select category, bus, date, and enter description.", "warning");
        if (!category || category === "") cat.focus();
        else if (!busNumber || busNumber === "") bus.focus();
        return;
    }
    try {
        const newRef = push(ref(db, "lostFound"));
        const payload = {
            type: "lost",
            category,
            busNumber,
            route: routeVal,
            date: dateVal,
            description,
            contact: contactVal,
            reporterName: currentStudentName,
            reporterId: currentStudentName,
            status: LOST_FOUND_STATUS.pending,
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        await set(newRef, payload);
        showLostFoundStatus("Lost item reported successfully. We'll notify you of potential matches.", "success");
        
        // Reset form but keep date
        if (cat) {
            cat.selectedIndex = 0;
            cat.style.color = "#999";
            cat.classList.remove("is-valid");
        }
        if (bus) {
            bus.selectedIndex = 0;
            bus.style.color = "#999";
            bus.classList.remove("is-valid");
        }
        if (route) route.value = "";
        if (desc) desc.value = "";
        if (contact) contact.value = "";
        if (dateEl) dateEl.value = new Date().toISOString().slice(0, 10);
        
        loadMyLostReports();
        loadPotentialMatches();
    } catch (e) {
        console.error("reportLost error:", e);
        showLostFoundStatus("Failed to report. Please try again.", "danger");
    }
}

function renderLostReportCard(item, id, showClaim = false, foundItem = null) {
    const statusClass = item.status === "resolved" ? "success" : item.status === "claimed" ? "info" : "secondary";
    const canDelete = item.status === "resolved" || item.status === "claimed";
    return `
        <div class="lf-card mb-3" data-id="${id}">
            <div class="lf-card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <span class="badge badge-${statusClass}">${item.status}</span>
                        <span class="badge badge-light ml-1">${item.category}</span>
                    </div>
                    <div class="text-right">
                        <small class="text-muted d-block mb-2">${formatLFDate(item.createdAt)}</small>
                        ${canDelete ? `<button type="button" class="btn btn-sm btn-outline-danger delete-lost-btn" data-lost-id="${id}">Delete</button>` : ""}
                    </div>
                </div>
                <p class="mb-1 mt-2"><strong>Bus:</strong> ${item.busNumber}${item.route ? ` · ${item.route}` : ""}</p>
                <p class="mb-1"><strong>Date lost:</strong> ${item.date}</p>
                <p class="mb-2">${item.description}</p>
                ${showClaim && foundItem ? `
                    <p class="small text-success mb-2">Potential match: Found on same bus, same date.</p>
                    <button type="button" class="btn btn-sm btn-outline-success claim-found-btn" data-lost-id="${id}" data-found-id="${foundItem.id}">Claim this as mine</button>
                ` : ""}
            </div>
        </div>
    `;
}

function renderFoundCard(item, id, showClaim = false, lostItem = null) {
    const statusClass = item.status === "resolved" ? "success" : item.status === "claimed" ? "info" : "warning";
    return `
        <div class="lf-card lf-found mb-3" data-id="${id}">
            <div class="lf-card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <span class="badge badge-${statusClass}">${item.status}</span>
                        <span class="badge badge-light ml-1">${item.category}</span>
                    </div>
                    <small class="text-muted">${formatLFDate(item.createdAt)}</small>
                </div>
                <p class="mb-1 mt-2"><strong>Bus:</strong> ${item.busNumber}${item.route ? ` · ${item.route}` : ""}</p>
                <p class="mb-1"><strong>Date found:</strong> ${item.date}</p>
                ${item.foundAt ? `<p class="mb-1"><strong>Found at:</strong> ${item.foundAt}</p>` : ""}
                <p class="mb-2">${item.description}</p>
                ${item.reporterName ? `<p class="small text-muted mb-2">Reported by: ${item.reporterName}</p>` : ""}
                ${showClaim && lostItem ? `
                    <p class="small text-success mb-2">Matches your lost report (same bus, date, category).</p>
                    <button type="button" class="btn btn-sm btn-outline-success claim-found-btn" data-lost-id="${lostItem.id}" data-found-id="${id}">Claim this as mine</button>
                ` : ""}
            </div>
        </div>
    `;
}

function deleteLostReport(lostId) {
    if (!lostId) return;
    const confirmDelete = confirm("Are you sure you want to delete this lost item report? This action cannot be undone.");
    if (!confirmDelete) return;
    const itemRef = ref(db, `lostFound/${lostId}`);
    get(itemRef).then((snapshot) => {
        if (snapshot.exists()) {
            set(itemRef, null).then(() => {
                console.log(`Deleted lost item: ${lostId}`);
                showLostFoundStatus("Lost item report deleted successfully.", "success");
            }).catch((err) => {
                console.error("Error deleting lost report:", err);
                showLostFoundStatus("Failed to delete report. Please try again.", "danger");
            });
        }
    }).catch((err) => {
        console.error("Error checking item:", err);
        showLostFoundStatus("Error deleting report.", "danger");
    });
}

function loadMyLostReports() {
    const list = document.getElementById("myLostReportsList");
    if (!list) return;
    if (!currentStudentName) {
        list.innerHTML = "<p class=\"text-muted\">Log in to see your reports.</p>";
        return;
    }
    const lostRef = ref(db, "lostFound");
    onValue(lostRef, (snap) => {
        const data = snap.val() || {};
        const mine = Object.entries(data).filter(([_, v]) => v.type === "lost" && v.reporterId === currentStudentName);
        if (mine.length === 0) {
            list.innerHTML = "<p class=\"text-muted\">No lost reports yet.</p>";
            return;
        }
        list.innerHTML = mine.map(([id, v]) => renderLostReportCard(v, id)).join("");
        // Add delete event listeners
        document.querySelectorAll(".delete-lost-btn").forEach((btn) => {
            btn.addEventListener("click", function() {
                const lostId = this.getAttribute("data-lost-id");
                deleteLostReport(lostId);
            });
        });
    }, (err) => {
        console.error("loadMyLostReports:", err);
        list.innerHTML = "<p class=\"text-danger\">Error loading reports.</p>";
    });
}

function loadBrowseFound(filters = {}) {
    const list = document.getElementById("browseFoundList");
    if (!list) return;
    const lostRef = ref(db, "lostFound");
    onValue(lostRef, (snap) => {
        const data = snap.val() || {};
        let items = Object.entries(data).filter(([_, v]) => v.type === "found");
        if (filters.bus) items = items.filter(([_, v]) => v.busNumber === filters.bus);
        if (filters.category) items = items.filter(([_, v]) => v.category === filters.category);
        if (filters.date) items = items.filter(([_, v]) => v.date === filters.date);
        items.sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));
        if (items.length === 0) {
            list.innerHTML = "<p class=\"text-muted\">No found items match your filters.</p>";
            return;
        }
        list.innerHTML = items.map(([id, v]) => renderFoundCard({ ...v, id }, id)).join("");
        list.querySelectorAll(".claim-found-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const lostId = btn.getAttribute("data-lost-id");
                const foundId = btn.getAttribute("data-found-id");
                if (lostId && foundId) claimMatch(lostId, foundId);
            });
        });
    }, (err) => {
        console.error("loadBrowseFound:", err);
        list.innerHTML = "<p class=\"text-danger\">Error loading found items.</p>";
    });
}

function loadPotentialMatches() {
    const list = document.getElementById("potentialMatchesList");
    if (!list) return;
    if (!currentStudentName) {
        list.innerHTML = "<p class=\"text-muted\">Log in to see potential matches.</p>";
        return;
    }
    const lostRef = ref(db, "lostFound");
    onValue(lostRef, (snap) => {
        const data = snap.val() || {};
        const lost = Object.entries(data).filter(([_, v]) => v.type === "lost" && v.reporterId === currentStudentName && v.status === LOST_FOUND_STATUS.pending);
        const found = Object.entries(data).filter(([_, v]) => v.type === "found");
        const pairs = [];
        for (const [lid, lv] of lost) {
            for (const [fid, fv] of found) {
                if (fv.status === LOST_FOUND_STATUS.claimed || fv.status === LOST_FOUND_STATUS.resolved) continue;
                if (lv.busNumber !== fv.busNumber || lv.date !== fv.date) continue;
                if (lv.category !== fv.category) continue;
                pairs.push({ lostId: lid, lost: lv, foundId: fid, found: fv });
            }
        }
        if (pairs.length === 0) {
            list.innerHTML = "<p class=\"text-muted\">No potential matches yet. Report a lost item and we'll match it when something is found.</p>";
            return;
        }
        list.innerHTML = pairs.map(({ lostId, lost, foundId, found }) => {
            return `
                <div class="lf-match-pair mb-3 p-3 border rounded">
                    <p class="small text-success font-weight-bold mb-2"><i class="fas fa-link"></i> Match: same bus, date, category</p>
                    <div class="row">
                        <div class="col-md-6">${renderLostReportCard(lost, lostId)}</div>
                        <div class="col-md-6">${renderFoundCard({ ...found, id: foundId }, foundId, false, null)}</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-success claim-match-btn" data-lost-id="${lostId}" data-found-id="${foundId}">Claim & link</button>
                </div>
            `;
        }).join("");
        list.querySelectorAll(".claim-match-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const lostId = btn.getAttribute("data-lost-id");
                const foundId = btn.getAttribute("data-found-id");
                if (lostId && foundId) claimMatch(lostId, foundId);
            });
        });
    }, (err) => {
        console.error("loadPotentialMatches:", err);
        list.innerHTML = "<p class=\"text-danger\">Error loading matches.</p>";
    });
}

async function claimMatch(lostId, foundId) {
    if (!currentStudentName) return;
    try {
        const updates = {};
        updates[`lostFound/${lostId}/status`] = LOST_FOUND_STATUS.claimed;
        updates[`lostFound/${lostId}/matchedWith`] = foundId;
        updates[`lostFound/${lostId}/updatedAt`] = Date.now();
        updates[`lostFound/${foundId}/status`] = LOST_FOUND_STATUS.claimed;
        updates[`lostFound/${foundId}/matchedWith`] = lostId;
        updates[`lostFound/${foundId}/updatedAt`] = Date.now();
        await update(ref(db), updates);
        showLostFoundStatus("Claim recorded. You can contact the finder/driver to collect your item.", "success");
        loadMyLostReports();
        loadBrowseFound(getBrowseFoundFilters());
        loadPotentialMatches();
    } catch (e) {
        console.error("claimMatch:", e);
        showLostFoundStatus("Failed to claim. Try again.", "danger");
    }
}

function getBrowseFoundFilters() {
    const bus = document.getElementById("filterFoundBus");
    const cat = document.getElementById("filterFoundCategory");
    const date = document.getElementById("filterFoundDate");
    return {
        bus: (bus && bus.value) || "",
        category: (cat && cat.value) || "",
        date: (date && date.value) || "",
    };
}

/**
 * Populate bus dropdowns in Lost & Found from Firebase buses
 */
function populateLostFoundBusDropdowns() {
    const lfBus = document.getElementById("lfBus");
    const filterFoundBus = document.getElementById("filterFoundBus");
    
    const busesRef = ref(db, "buses");
    get(busesRef).then((snapshot) => {
        const busesData = snapshot.val() || {};
        const busNumbers = Object.keys(busesData).filter(busNum => busesData[busNum].route);
        
        // Populate Report Lost bus dropdown
        if (lfBus) {
            const currentValue = lfBus.value;
            lfBus.innerHTML = '<option value="">Select bus</option>';
            busNumbers.forEach(busNum => {
                const opt = document.createElement("option");
                opt.value = busNum;
                opt.textContent = busNum;
                if (busNum === currentValue) opt.selected = true;
                lfBus.appendChild(opt);
            });
            // Ensure color is correct after update
            if (lfBus.value) {
                lfBus.style.color = "#333";
            }
        }
        
        // Populate Browse Found filter bus dropdown
        if (filterFoundBus) {
            const currentValue = filterFoundBus.value;
            filterFoundBus.innerHTML = '<option value="">All buses</option>';
            busNumbers.forEach(busNum => {
                const opt = document.createElement("option");
                opt.value = busNum;
                opt.textContent = busNum;
                if (busNum === currentValue) opt.selected = true;
                filterFoundBus.appendChild(opt);
            });
        }
    }).catch(err => {
        console.error("Error loading buses for Lost & Found:", err);
        // Fallback to static options
        if (lfBus && lfBus.children.length <= 1) {
            lfBus.innerHTML = '<option value="">Select bus</option><option value="SRM-42">SRM-42</option><option value="Bus2">Bus 2</option>';
        }
        if (filterFoundBus && filterFoundBus.children.length <= 1) {
            filterFoundBus.innerHTML = '<option value="">All buses</option><option value="SRM-42">SRM-42</option><option value="Bus2">Bus 2</option>';
        }
    });
}

function initLostFound() {
    const form = document.getElementById("reportLostForm");
    if (form) {
        form.addEventListener("submit", (e) => { 
            e.preventDefault(); 
            e.stopPropagation();
            reportLost(); 
        }, { capture: false });
    }
    
    const dateEl = document.getElementById("lfDate");
    if (dateEl && !dateEl.value) dateEl.value = new Date().toISOString().slice(0, 10);
    
    const applyBtn = document.getElementById("applyFoundFilters");
    if (applyBtn) applyBtn.addEventListener("click", () => loadBrowseFound(getBrowseFoundFilters()));
    
    // Fix dropdown display - ensure selected text shows
    const lfCategory = document.getElementById("lfCategory");
    const lfBus = document.getElementById("lfBus");
    
    if (lfCategory) {
        lfCategory.addEventListener("change", function(e) {
            console.log("Category changed to:", this.value);
        });
    }
    
    if (lfBus) {
        lfBus.addEventListener("change", function(e) {
            console.log("Bus changed to:", this.value);
        });
    }
    
    // Populate bus dropdowns from Firebase
    populateLostFoundBusDropdowns();
    
    // Also listen for bus changes to update dropdowns
    const busesRef = ref(db, "buses");
    onValue(busesRef, () => {
        populateLostFoundBusDropdowns();
    });
    
    loadMyLostReports();
    loadBrowseFound();
    loadPotentialMatches();
}

// ================== Session Persistence ==================
// Check if user is already logged in on page load
function checkSession() {
    const storedName = localStorage.getItem("name");
    const storedPassword = localStorage.getItem("password");
    
    // If credentials exist, auto-login
    if (storedName && storedPassword) {
        if (dashBoardUserName) dashBoardUserName.textContent = storedName;
        if (welcomeStudent) welcomeStudent.textContent = storedName;
        currentStudentName = storedName;
        
        // Show dashboard
        if (frontPage) frontPage.classList.add("d-none");
        if (signUpPage) signUpPage.classList.add("d-none");
        if (loginUpPage) loginUpPage.classList.add("d-none");
        if (dashBoard) dashBoard.classList.remove("d-none");
        
        // Load data
        loadAvailableBuses();
        loadMyBookings();
        initLostFound();
        
        console.log("Auto-logged in:", storedName);
    }
}

// Check session when page loads (after DOM is ready)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkSession);
} else {
    // DOM is already ready
    checkSession();
}