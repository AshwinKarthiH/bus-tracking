import { db } from "./firebase.js";
import { ref, set, get, update, push, onValue } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

// ================== Element References ==================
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
let options = document.getElementById("options");
let busName = document.getElementById("busName");

// Alerts & GPS
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");
const overcrowdedBtn = document.getElementById("overcrowdedBtn"); // Fixed ID selection
const delayedBtn = document.getElementById("delayedBtn");         // Fixed ID selection

let watchId = null;

// ================== Navigation ==================
if (signUpBtn) {
    signUpBtn.addEventListener("click", () => {
        if (frontPage) frontPage.classList.add("d-none");
        if (signUpPage) signUpPage.classList.remove("d-none");
    });
} else {
    console.error("Sign Up button not found!");
}

if (loginUpBtn) {
    loginUpBtn.addEventListener("click", () => {
        if (frontPage) frontPage.classList.add("d-none");
        if (loginUpPage) loginUpPage.classList.remove("d-none");
    });
} else {
    console.error("Login button not found!");
}

if (backSignUpBtn) {
    backSignUpBtn.addEventListener("click", () => {
        if (signUpPage) signUpPage.classList.add("d-none");
        if (frontPage) frontPage.classList.remove("d-none");
        if (nameInput) nameInput.value = "";
        if (passwordInput) passwordInput.value = "";
        if (submitError) submitError.textContent = "";
    });
}

if (backLoginBtn) {
    backLoginBtn.addEventListener("click", () => {
        if (loginUpPage) loginUpPage.classList.add("d-none");
        if (frontPage) frontPage.classList.remove("d-none");
        if (loginNameInput) loginNameInput.value = "";
        if (loginPasswordInput) loginPasswordInput.value = "";
        if (successMsg) successMsg.textContent = "";
    });
}

// ================== Dashboard Logic ==================
function showDashboard() {
    if (loginUpPage) loginUpPage.classList.add("d-none");
    if (dashBoard) dashBoard.classList.remove("d-none");
}

if (dashboardLogOut) {
    dashboardLogOut.addEventListener("click", () => {
        if (dashBoard) dashBoard.classList.add("d-none");
        if (frontPage) frontPage.classList.remove("d-none");
        // Clear tracking if logged out
        if (watchId !== null) {
            navigator.geolocation.clearWatch(watchId);
            watchId = null;
            if (statusText) statusText.textContent = "Status: Idle";
        }
    });
}

// ================== Bus Selection ==================
if (options) {
    options.addEventListener("change", function(event) {
        const selectedBus = event.target.value;
        if (busName) {
            busName.textContent = "Selected Bus: " + selectedBus;
        }
    });
}

// ================== Tracking ==================
if (startBtn) {
    startBtn.addEventListener("click", () => {
        if (statusText) statusText.textContent = "🟡 Starting GPS...";

        if (!navigator.geolocation) {
            if (statusText) statusText.textContent = "❌ GPS not supported";
            return;
        }

        if (!options) {
            if (statusText) statusText.textContent = "❌ Bus selection not available";
            return;
        }

        const selectedBus = options.value;
        if (!selectedBus) {
            if (statusText) statusText.textContent = "❌ Please select a bus first";
            return;
        }

        if (watchId !== null) {
            navigator.geolocation.clearWatch(watchId);
        }
        
        watchId = navigator.geolocation.watchPosition(
            (position) => {
                console.log("GPS POSITION:", position);

                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                console.log("BUS:", selectedBus, lat, lng);
        
                set(ref(db, `buses/${selectedBus}/location`), {
                    lat,
                    lng,
                    timestamp: Date.now()
                }).catch((error) => {
                    console.error("Firebase write error:", error);
                    if (statusText) statusText.textContent = "❌ Failed to update location";
                });
        
                if (statusText) statusText.textContent = `🟢 ${selectedBus} Live tracking ON`;
            },
            (error) => {
                console.error("GPS ERROR:", error);
                if (statusText) {
                    if (error.code === 1) {
                        statusText.textContent = "❌ GPS permission denied";
                    } else if (error.code === 2) {
                        statusText.textContent = "📡 GPS signal lost… retrying";
                    } else if (error.code === 3) {
                        statusText.textContent = "⏳ GPS timeout… waiting";
                    } else {
                        statusText.textContent = "❌ GPS error occurred";
                    }
                }
            },
            { enableHighAccuracy: true }
        );
    });
}

if (stopBtn) {
    stopBtn.addEventListener("click", () => {
        if (watchId !== null) {
            navigator.geolocation.clearWatch(watchId);
            watchId = null;
            if (statusText) statusText.textContent = "🔴 Tracking stopped";
        }
    });
}

// ================== Alert Logic (Added) ==================
if (overcrowdedBtn) {
    overcrowdedBtn.addEventListener("click", () => {
        if (!options) {
            alert("Bus selection not available");
            return;
        }

        const selectedBus = options.value;
        if (!selectedBus) {
            alert("Please select a bus first");
            return;
        }

        let standingPassengers = prompt("How many standing passengers?");
        
        // User pressed Cancel
        if (standingPassengers === null) return; 

        standingPassengers = standingPassengers.trim();
        if (standingPassengers === "" || isNaN(standingPassengers) || parseInt(standingPassengers) < 0) {
            alert("Please enter a valid number (0 or greater).");
            return;
        }

        if (confirm(`Report ${selectedBus} as OVERCROWDED with ${standingPassengers} standing?`)) {
            // Use SET to overwrite any previous alert status completely
            set(ref(db, `buses/${selectedBus}/alerts`), {
                type: "Overcrowded",
                standingPassengers: parseInt(standingPassengers),
                timestamp: Date.now()
            }).then(() => {
                alert(`✅ Overcrowded alert sent for ${selectedBus}!`);
            }).catch((err) => {
                console.error("Alert error:", err);
                alert("❌ Failed to send alert. Please check your connection and try again.");
            });
        }
    });
}

if (delayedBtn) {
    delayedBtn.addEventListener("click", () => {
        if (!options) {
            alert("Bus selection not available");
            return;
        }

        const selectedBus = options.value;
        if (!selectedBus) {
            alert("Please select a bus first");
            return;
        }

        let minutes = prompt("How many minutes is the delay?");
        
        if (minutes === null) return; 

        minutes = minutes.trim();
        if (minutes === "" || isNaN(minutes) || parseInt(minutes) < 0) {
            alert("Please enter a valid number (0 or greater).");
            return;
        }

        if (confirm(`Report ${selectedBus} as DELAYED by ${minutes} minutes?`)) {
            // Use SET to overwrite previous alert
            set(ref(db, `buses/${selectedBus}/alerts`), {
                type: "Delayed",
                delayMinutes: parseInt(minutes), 
                timestamp: Date.now()
            }).then(() => {
                alert(`✅ Delay alert sent for ${selectedBus}!`);
            }).catch((err) => {
                console.error("Alert error:", err);
                alert("❌ Failed to send alert. Please check your connection and try again.");
            });
        }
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
        if (!nameInput || !passwordInput) {
            if (submitError) submitError.textContent = "Form fields not available";
            return;
        }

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

// ================== Login ==================
if (loginNameInput) {
    loginNameInput.addEventListener("blur", () => validateField(loginNameInput, errorLoginName));
}
if (loginPasswordInput) {
    loginPasswordInput.addEventListener("blur", () => validateField(loginPasswordInput, errorLoginPassword));
}

if (submitLoginBtn) {
    submitLoginBtn.addEventListener("click", () => {
        if (!loginNameInput || !loginPasswordInput) {
            if (successMsg) {
                successMsg.textContent = "Login fields not available";
                successMsg.style.color = "red";
            }
            return;
        }

        const storedName = localStorage.getItem("name");
        const storedPassword = localStorage.getItem("password");

        if (
            loginNameInput.value.trim() === storedName &&
            loginPasswordInput.value.trim() === storedPassword
        ) {
            if (successMsg) successMsg.textContent = "";
            if (loginNameInput) loginNameInput.value = "";
            if (loginPasswordInput) loginPasswordInput.value = "";
            if (nameInput) nameInput.value = "";
            if (passwordInput) passwordInput.value = "";
            if (dashBoardUserName) dashBoardUserName.textContent = storedName;

            showDashboard();
            initDriverLostFound();
        } else {
            if (successMsg) {
                successMsg.textContent = "❌ Invalid Credentials";
                successMsg.style.color = "red";
            }
        }
    });
}

// ================== Lost & Found (Driver) ==================
function formatLFDateDriver(ts) {
    if (!ts) return "—";
    const d = typeof ts === "number" ? new Date(ts) : new Date(ts);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function renderDriverFoundCard(item, id) {
    const statusClass = item.status === "resolved" ? "success" : item.status === "claimed" ? "info" : "warning";
    const canDelete = item.status === "resolved" || item.status === "claimed";
    return `<div class="lf-card lf-found mb-2 small" data-id="${id}">
        <div class="lf-card-body p-2">
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <span class="badge badge-${statusClass}">${item.status}</span>
                    <span class="badge badge-light ml-1">${item.category}</span>
                </div>
                ${canDelete ? `<button type="button" class="btn btn-sm btn-outline-danger delete-found-btn" data-found-id="${id}" style="font-size:0.8em;">Delete</button>` : ""}
            </div>
            <p class="mb-1 mt-1"><strong>${item.busNumber}</strong> · ${item.date}</p>
            <p class="mb-0">${item.description}</p>
            ${item.foundAt ? `<p class="mb-0 text-muted" style="font-size:0.85em;">Found at: ${item.foundAt}</p>` : ""}
        </div>
    </div>`;
}

function deleteFoundItem(foundId) {
    if (!foundId) return;
    const confirmDelete = confirm("Delete this found item? This action cannot be undone.");
    if (!confirmDelete) return;
    const itemRef = ref(db, `lostFound/${foundId}`);
    set(itemRef, null).then(() => {
        console.log(`Deleted found item: ${foundId}`);
        alert("Found item deleted successfully.");
    }).catch((err) => {
        console.error("Error deleting found item:", err);
        alert("Failed to delete found item.");
    });
}

function loadDriverFoundItems() {
    const list = document.getElementById("driverFoundItemsList");
    if (!list) return;
    const selectedBus = options ? options.value : null;
    const lostRef = ref(db, "lostFound");
    onValue(lostRef, (snap) => {
        const data = snap.val() || {};
        let items = Object.entries(data).filter(([_, v]) => v.type === "found");
        if (selectedBus) items = items.filter(([_, v]) => v.busNumber === selectedBus);
        items.sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));
        if (items.length === 0) {
            list.innerHTML = "<p class=\"text-muted small\">No found items" + (selectedBus ? " on this bus" : "") + ".</p>";
            return;
        }
        list.innerHTML = items.map(([id, v]) => renderDriverFoundCard(v, id)).join("");
        // Add delete event listeners
        document.querySelectorAll(".delete-found-btn").forEach((btn) => {
            btn.addEventListener("click", function() {
                const foundId = this.getAttribute("data-found-id");
                deleteFoundItem(foundId);
            });
        });
    }, (err) => {
        console.error("loadDriverFoundItems:", err);
        if (list) list.innerHTML = "<p class=\"text-danger small\">Error loading.</p>";
    });
}

function deleteStudentLostItem(lostId) {
    if (!lostId) return;
    const confirmDelete = confirm("Delete this student's lost item report? This action cannot be undone.");
    if (!confirmDelete) return;
    const itemRef = ref(db, `lostFound/${lostId}`);
    set(itemRef, null).then(() => {
        console.log(`Deleted student lost item: ${lostId}`);
        alert("Lost item report deleted successfully.");
    }).catch((err) => {
        console.error("Error deleting student lost item:", err);
        alert("Failed to delete lost item report.");
    });
}

function loadStudentLostItems() {
    const list = document.getElementById("studentLostItemsList");
    if (!list) return;
    const selectedBus = options ? options.value : null;
    const lostRef = ref(db, "lostFound");
    
    onValue(lostRef, (snap) => {
        const data = snap.val() || {};
        // Filter for lost items (reported by students)
        let items = Object.entries(data).filter(([_, v]) => v.type === "lost" || !v.type);
        
        // Filter by selected bus if available
        if (selectedBus) {
            items = items.filter(([_, v]) => v.busNumber === selectedBus);
        }
        
        // Sort by most recent first
        items.sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));
        
        if (items.length === 0) {
            list.innerHTML = "<p class=\"text-muted small\">No lost items reported" + (selectedBus ? " on this bus" : "") + ".</p>";
            return;
        }
        
        list.innerHTML = items.map(([id, v]) => renderStudentLostCard(v, id)).join("");
        // Add delete event listeners
        document.querySelectorAll(".delete-student-lost-btn").forEach((btn) => {
            btn.addEventListener("click", function() {
                const lostId = this.getAttribute("data-lost-id");
                deleteStudentLostItem(lostId);
            });
        });
    }, (err) => {
        console.error("loadStudentLostItems:", err);
        if (list) list.innerHTML = "<p class=\"text-danger small\">Error loading lost items.</p>";
    });
}

function renderStudentLostCard(item, id) {
    const statusClass = item.status === "matched" ? "success" : item.status === "claimed" ? "info" : "warning";
    const date = formatLFDateDriver(item.createdAt);
    const canDelete = item.status === "resolved" || item.status === "claimed";
    
    return `<div class="lf-card lf-lost mb-2 small" data-id="${id}">
        <div class="lf-card-body p-2">
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <span class="badge badge-${statusClass}">${item.status || "pending"}</span>
                    <span class="badge badge-light ml-1">${item.category}</span>
                </div>
                ${canDelete ? `<button type="button" class="btn btn-sm btn-outline-danger delete-student-lost-btn" data-lost-id="${id}" style="font-size:0.8em;">Delete</button>` : ""}
            </div>
            <p class="mb-1 mt-1"><strong>${item.busNumber || "Unknown Bus"}</strong> · ${date}</p>
            <p class="mb-0"><strong>Route:</strong> ${item.route || "Not specified"}</p>
            <p class="mb-0"><strong>Description:</strong> ${item.description}</p>
            ${item.contact ? `<p class="mb-0 text-muted" style="font-size:0.85em;">Contact: ${item.contact}</p>` : ""}
        </div>
    </div>`;
}

function initDriverLostFound() {
    const openBtn = document.getElementById("driverReportFoundBtn");
    const modal = document.getElementById("driverReportFoundModal");
    const form = document.getElementById("driverReportFoundForm");
    const statusEl = document.getElementById("driverReportFoundStatus");
    const dfBus = document.getElementById("dfBus");
    const dfDate = document.getElementById("dfDate");

    if (openBtn && modal) {
        openBtn.addEventListener("click", () => {
            if (dfBus) {
                dfBus.innerHTML = "";
                const buses = [{ v: "SRM-42", l: "SRM-42" }, { v: "Bus2", l: "Bus 2" }];
                if (options) {
                    const sel = options.value;
                    buses.forEach(b => {
                        const opt = document.createElement("option");
                        opt.value = b.v;
                        opt.textContent = b.l;
                        if (b.v === sel) opt.selected = true;
                        dfBus.appendChild(opt);
                    });
                } else buses.forEach(b => { const o = document.createElement("option"); o.value = b.v; o.textContent = b.l; dfBus.appendChild(o); });
            }
            if (dfDate) dfDate.value = new Date().toISOString().slice(0, 10);
            if (statusEl) { statusEl.classList.add("d-none"); statusEl.textContent = ""; }
            $(modal).modal("show");
        });
    }

    if (form && statusEl) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const storedName = localStorage.getItem("name");
            if (!storedName) {
                statusEl.textContent = "Please log in.";
                statusEl.className = "alert alert-danger mb-2";
                statusEl.classList.remove("d-none");
                return;
            }
            const cat = document.getElementById("dfCategory");
            const busEl = document.getElementById("dfBus");
            const routeEl = document.getElementById("dfRoute");
            const foundAt = document.getElementById("dfFoundAt");
            const dateEl = document.getElementById("dfDate");
            const desc = document.getElementById("dfDescription");
            if (!cat || !busEl || !dateEl || !desc) return;
            const category = cat.value.trim();
            const busNumber = busEl.value.trim();
            const route = (routeEl && routeEl.value.trim()) || "";
            const dateVal = dateEl.value;
            const description = desc.value.trim();
            const foundAtVal = (foundAt && foundAt.value.trim()) || "";
            if (!category || !busNumber || !dateVal || !description) {
                statusEl.textContent = "Fill category, bus, date, and description.";
                statusEl.className = "alert alert-warning mb-2";
                statusEl.classList.remove("d-none");
                return;
            }
            try {
                const newRef = push(ref(db, "lostFound"));
                await set(newRef, {
                    type: "found",
                    category,
                    busNumber,
                    route,
                    foundAt: foundAtVal,
                    date: dateVal,
                    description,
                    reporterName: storedName,
                    reporterId: storedName,
                    status: "pending",
                    createdAt: Date.now(),
                    updatedAt: Date.now(),
                });
                statusEl.textContent = "Found item reported. Students can view and claim.";
                statusEl.className = "alert alert-success mb-2";
                statusEl.classList.remove("d-none");
                form.reset();
                if (dfDate) dfDate.value = new Date().toISOString().slice(0, 10);
                loadDriverFoundItems();
                setTimeout(() => { $(modal).modal("hide"); }, 1500);
            } catch (err) {
                console.error("reportFound:", err);
                statusEl.textContent = "Failed to report. Try again.";
                statusEl.className = "alert alert-danger mb-2";
                statusEl.classList.remove("d-none");
            }
        });
    }

    if (options) options.addEventListener("change", () => {
        loadDriverFoundItems();
        loadStudentLostItems();
    });
    
    loadDriverFoundItems();
    loadStudentLostItems();
}

// ================== Session Persistence ==================
// Check if user is already logged in on page load
function checkSession() {
    const storedName = localStorage.getItem("name");
    const storedPassword = localStorage.getItem("password");
    
    // If credentials exist, auto-login
    if (storedName && storedPassword) {
        if (dashBoardUserName) dashBoardUserName.textContent = storedName;
        
        // Show dashboard
        if (frontPage) frontPage.classList.add("d-none");
        if (signUpPage) signUpPage.classList.add("d-none");
        if (loginUpPage) loginUpPage.classList.add("d-none");
        if (dashBoard) dashBoard.classList.remove("d-none");
        
        initDriverLostFound();
        console.log("Auto-logged in:", storedName);
    }
}

// Check session when page loads (after DOM is ready)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkSession);
} else {
    checkSession();
}