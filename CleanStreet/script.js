// =====================================
// CLEANSTREET PROTOTYPE
// All functions are simulated for demo.
// =====================================

const app = document.getElementById("app");

const GPS = "3.063281, 101.617062";

let selectedPhoto = "";
let selectedAfterPhoto = "";
let reportNumber = 1043;
let currentTicketId = "T-07";
let selectedTrash = "Household";

let reports = [
    { id: 1042, type: "Household", status: "In Progress" },
    { id: 1038, type: "Overflowing bin", status: "Cleaned" },
    { id: 1026, type: "Other", status: "Rejected" }
];

let tickets = [
    {
        id: "T-07",
        desc: "Large pile, 3 reports",
        distance: "0.4 km away",
        priority: "High",
        trash: "Household",
        size: "Large",
        count: 3,
        status: "Assigned"
    },
    {
        id: "T-03",
        desc: "Medium pile, 2 reports",
        distance: "0.9 km away",
        priority: "Medium",
        trash: "Garden waste",
        size: "Medium",
        count: 2,
        status: "Assigned"
    },
    {
        id: "T-09",
        desc: "Small pile, 1 report",
        distance: "1.6 km away",
        priority: "Low",
        trash: "Other",
        size: "Small",
        count: 1,
        status: "Assigned"
    }
];

const pageTitles = {
    home: "Home",
    photo: "New report",
    type: "New report",
    location: "New report",
    submitted: "Report sent",
    offline: "Offline",
    reports: "My reports",
    points: "Eco-Points",
    notifications: "Notifications",
    tickets: "Active tickets",
    ticket: "Ticket details",
    after: "After photo",
    verifying: "AI verification",
    returned: "Ticket returned",
    mapFailure: "Map directions",
    closed: "Ticket closed",
    emptyTickets: "My tickets",
    emptyReports: "No reports"
};

// =====================================
// LOGIN
// =====================================

function renderLogin() {
    app.innerHTML = `
        <main class="login-page">
            <section class="login-card">

                <header class="login-header">
                    CleanStreet
                </header>

                <div class="login-tabs">
                    <button class="login-tab active">
                        Log in
                    </button>

                    <button class="login-tab"
                        onclick="showRegisterNotice()">
                        Register
                    </button>
                </div>

                <div class="login-content">

                    <form onsubmit="login(event)">

                        <label class="field-label">
                            Email
                        </label>

                        <input
                            class="field"
                            type="email"
                            placeholder="name@example.com"
                            required
                        >

                        <label class="field-label">
                            Password
                        </label>

                        <input
                            class="field"
                            type="password"
                            placeholder="********"
                            required
                        >

                        <button class="btn full" type="submit">
                            Log in
                        </button>

                    </form>

                    <div id="loginError" class="login-error">
                        Incorrect email or password.
                        Try again.
                    </div>

                    <div class="login-instructions">
                        Citizens: tap Register to create an account.<br>
                        Cleaners: use the account given to you.
                    </div>

                    <div class="test-shortcut">
                        Prototype testing: press Ctrl + Alt + C
                        to open Cleaner screens.
                    </div>

                </div>
            </section>
        </main>
    `;
}

function login(event) {
    event.preventDefault();

    renderShell();
    go("home");
}

function showRegisterNotice() {
    toast("The Register form is not included in the supplied wireframe.");
}

// =====================================
// MAIN WEBSITE LAYOUT
// =====================================

function renderShell() {
    app.innerHTML = `
        <div class="app-shell">

            <aside class="sidebar">

                <div class="brand">
                    <span>CleanStreet</span>
                </div>

                <div class="tagline">
                    SMART TRASH AND ILLEGAL DUMPING ROSTER
                </div>

                <div class="nav-label">Citizen</div>

                <button class="nav-btn active" data-go="home">
                    Home
                </button>

                <button class="nav-btn" data-go="photo">
                    New report
                </button>

                <button class="nav-btn" data-go="reports">
                    My reports
                </button>

                <button class="nav-btn" data-go="points">
                    Eco-Points
                </button>

                <button class="nav-btn" data-go="notifications">
                    Notifications
                </button>

                <div class="nav-label">Cleaner</div>

                <button class="nav-btn" data-go="tickets">
                    Active tickets
                </button>

                <small class="sidebar-note">
                    Interactive coursework prototype<br>
                    Sample data only.
                </small>

            </aside>

            <main class="main">

                <div class="topbar">
                    <h1 id="pageTitle">Home</h1>
                    <span class="prototype-pill">
                        Prototype preview
                    </span>
                </div>

                <div id="screens"></div>

            </main>
        </div>

        <div class="toast" id="toast"></div>
    `;

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.addEventListener("click", () => {
            go(button.dataset.go);
        });
    });

    renderScreens();
}

// =====================================
// ALL PROTOTYPE SCREENS
// =====================================

function renderScreens() {

    document.getElementById("screens").innerHTML = `

    <!-- HOME -->

    <section class="screen active" id="home">

        <div class="panel">

            <div class="hero">

                <div>

                    <h2 class="gradient-text">
                        CleanStreet
                    </h2>

                    <h3>
                        Smart Trash and Illegal Dumping Roster
                    </h3>

                    <button class="btn green"
                        onclick="startReport()">
                        Start Report
                    </button>

                </div>

                <div class="hero-photo">
                    <img
                        src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=85"
                        alt="Green city environment">
                </div>

            </div>

            <h3 class="section-title">Features</h3>

            <div class="features">

                <div class="feature">
                    <span class="feature-icon">📍</span>
                    <span>GPS location and map pin</span>
                </div>

                <div class="feature">
                    <span class="feature-icon">📷</span>
                    <span>AI photo verification</span>
                </div>

                <div class="feature">
                    <span class="feature-icon">♻️</span>
                    <span>Eco points</span>
                </div>

            </div>

            <p class="feature-footer">
                and many more...
            </p>

            <div class="about">

                <div>

                    <h3>About</h3>

                    <p>
                        CleanStreet is an initiative for a Smart
                        Environment that uses digital sensing,
                        connectivity and data processing to monitor
                        the condition of the environment and to
                        respond to it.
                    </p>

                </div>

                <div class="about-photo">
                    <img
                        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85"
                        alt="Green forest environment">
                </div>

            </div>

        </div>

    </section>


    <!-- NEW REPORT: STEP 1 -->

    <section class="screen" id="photo">

        <div class="panel">

            <div class="panel-head">
                New report
            </div>

            <p class="muted">Step 1 of 3</p>

            <div class="progress">
                <span class="done"></span>
                <span></span>
                <span></span>
            </div>

            <h3>Upload photo</h3>

            <div class="upload-box">

                <div class="upload-symbol">📷</div>

                <p>Choose a photo of the trash</p>

                <input
                    id="photoInput"
                    type="file"
                    accept="image/*"
                    hidden
                >

                <div class="button-row">

                    <button class="btn green"
                        onclick="document.getElementById('photoInput').click()">
                        Take photo
                    </button>

                    <button class="btn soft"
                        onclick="document.getElementById('photoInput').click()">
                        Choose from gallery
                    </button>

                </div>

                <img
                    id="photoPreview"
                    class="upload-preview"
                    alt="Selected report photo"
                    hidden
                >

            </div>

            <p class="note">
                Photo is compressed to 2MB or less
            </p>

            <div class="button-row">
                <button class="btn"
                    onclick="go('type')">
                    Next
                </button>
            </div>

        </div>

    </section>


    <!-- NEW REPORT: STEP 2 -->

    <section class="screen" id="type">

        <div class="panel">

            <div class="panel-head">
                New report
            </div>

            <p class="muted">Step 2 of 3</p>

            <div class="progress">
                <span class="done"></span>
                <span class="done"></span>
                <span></span>
            </div>

            <h3>Trash type</h3>

            <div class="choice-list" id="trashChoices">

                ${[
                    "Household",
                    "Construction debris",
                    "Garden waste",
                    "Overflowing bin",
                    "Other"
                ].map((v, i) => `
                    <label class="choice ${i === 0 ? "selected" : ""}">
                        <input
                            type="radio"
                            name="trashType"
                            value="${v}"
                            ${i === 0 ? "checked" : ""}
                        >
                        <span>${v}</span>
                    </label>
                `).join("")}

            </div>

            <div class="button-row">

                <button class="btn soft"
                    onclick="go('photo')">
                    Back
                </button>

                <button class="btn"
                    onclick="saveTrashType()">
                    Next
                </button>

            </div>

        </div>

    </section>


    <!-- NEW REPORT: STEP 3 -->

    <section class="screen" id="location">

        <div class="panel">

            <div class="panel-head">
                New report
            </div>

            <p class="muted">Step 3 of 3</p>

            <div class="progress">
                <span class="done"></span>
                <span class="done"></span>
                <span class="done"></span>
            </div>

            <h3>Location</h3>

            <div class="map-preview">
                <div>
                    <div style="font-size:35px">📍</div>
                    <strong>Map pin</strong>
                    <p class="note">Drag the pin to adjust</p>
                </div>
            </div>

            <div class="coordinate-card">

                <span class="muted">GPS detected:</span>
                <br>

                <strong>${GPS}</strong>

            </div>

            <button class="btn green full"
                onclick="submitReport()">
                Submit report
            </button>

            <p class="note">
                You get a report ID after submitting
            </p>

            <button class="btn soft full"
                onclick="go('type')">
                Back
            </button>

        </div>

    </section>


    <!-- REPORT SUBMITTED -->

    <section class="screen" id="submitted">

        <div class="panel">

            <div class="panel-head">
                Report sent
            </div>

            <div class="empty-state">

                <div style="font-size:45px">✓</div>

                <h2>Report sent</h2>

                <h3 id="submittedId">
                    Report ID #1043
                </h3>

                <p>Status: Submitted</p>

                <p>
                    We are checking your photo.
                    You will be notified when the status changes.
                </p>

            </div>

            <div class="button-row">

                <button class="btn green"
                    onclick="go('reports')">
                    View my reports
                </button>

                <button class="btn soft"
                    onclick="startReport()">
                    Report another pile
                </button>

            </div>

        </div>

    </section>


    <!-- OFFLINE DRAFT -->

    <section class="screen" id="offline">

        <div class="panel">

            <div class="panel-head">
                Offline: report saved as a draft
            </div>

            <div class="notice warning">

                <h3>Draft report</h3>

                <p>Household</p>

                <strong>Waiting to send</strong>

            </div>

            <button class="btn green full"
                onclick="retryDraft()">
                Retry now
            </button>

            <p class="note">
                The draft is sent automatically when the
                connection returns. You will get a report ID
                once it is sent.
            </p>

        </div>

    </section>


    <!-- MY REPORTS -->

    <section class="screen" id="reports">

        <div class="panel">

            <h3>My reports</h3>

            <div class="button-row">

                <button class="btn soft"
                    onclick="toast('List view selected.')">
                    List
                </button>

                <button class="btn soft"
                    onclick="toast('Map view selected (sample map).')">
                    Map
                </button>

            </div>

            <div class="item-list"
                id="reportsList"
                style="margin-top:16px">
            </div>

            <p class="note">
                Rejected: no trash detected in photo.
            </p>

        </div>

    </section>


    <!-- ECO POINTS -->

    <section class="screen" id="points">

        <div class="panel">

            <h3>Eco-Points</h3>

            <div class="stat-card">

                <p class="muted">Your balance</p>

                <div class="stat-number" id="pointBalance">
                    30
                </div>

                <strong>points</strong>

            </div>

            <h3 style="margin-top:25px">
                Earning History
            </h3>

            <div id="pointsHistory"></div>

        </div>

    </section>


    <!-- NOTIFICATIONS -->

    <section class="screen" id="notifications">

        <div class="panel">

            <h3>Notifications</h3>

            <div class="item-list">

                <div class="item">
                    <div>
                        <strong>Report #1042 is now In Progress</strong>
                        <p>Today 10:20</p>
                    </div>
                </div>

                <div class="item">
                    <div>
                        <strong>Report #1038 is Cleaned +10 Eco-Points</strong>
                        <p>11 Nov</p>
                    </div>
                </div>

                <div class="item">
                    <div>
                        <strong>Report #1026 was rejected: no trash detected</strong>
                        <p>09 Nov</p>
                    </div>
                </div>

                <div class="item">
                    <div>
                        <strong>Report #1032 is now Assigned</strong>
                        <p>03 Nov</p>
                    </div>
                </div>

            </div>

            <p class="note">
                Messages sent while offline appear when reconnect.
            </p>

        </div>

    </section>


    <!-- CLEANER ACTIVE TICKETS -->

    <section class="screen" id="tickets">

        <div class="panel">

            <div class="panel-head">
                Active tickets
            </div>

            <p class="muted">
                My reports · Sorted by priority, High first
            </p>

            <div class="map-preview"
                style="height:170px;margin-bottom:16px">

                <div>
                    Map pins
                    <br>

                    <span style="color:#ff9cae">● High</span>
                    &nbsp;
                    <span style="color:#ffc18c">● Medium</span>
                    &nbsp;
                    <span style="color:#a8edb9">● Low</span>

                    <p class="note">
                        Tap a pin to see status.
                    </p>
                </div>

            </div>

            <div class="item-list" id="ticketsList"></div>

        </div>

    </section>


    <!-- TICKET DETAILS -->

    <section class="screen" id="ticket">

        <div class="panel">

            <div class="panel-head" id="ticketHeading">
                Ticket T-07
            </div>

            <div class="photo-pair">

                <div class="photo-placeholder">
                    Photo
                </div>

                <div class="photo-placeholder">
                    Location
                </div>

            </div>

            <div class="detail-grid">

                <span>GPS</span>
                <strong>${GPS}</strong>

                <span>Trash type</span>
                <strong id="ticketTrash">Household</strong>

                <span>Estimated size</span>
                <strong id="ticketSize">Large</strong>

                <span>Priority</span>
                <strong id="ticketPriority">High</strong>

                <span>Reports</span>
                <strong id="ticketReports">3 merged</strong>

            </div>

            <button class="btn soft full"
                onclick="go('mapFailure')">
                Open directions in map app
            </button>

            <div class="button-row">

                <button class="btn green"
                    onclick="acceptTicket()">
                    Accept
                </button>

                <button class="btn"
                    onclick="startWork()">
                    Start work
                </button>

            </div>

            <p class="note">
                If no map app opens, GPS coordinates can be copied.
            </p>

        </div>

    </section>


    <!-- AFTER PHOTO -->

    <section class="screen" id="after">

        <div class="panel">

            <div class="panel-head">
                After photo: <span id="afterTicketId">T-07</span>
            </div>

            <div class="upload-box">

                <div class="upload-symbol">📷</div>

                <p>Take after-photo</p>

                <input
                    id="afterInput"
                    type="file"
                    accept="image/*"
                    hidden
                >

                <button class="btn green"
                    onclick="document.getElementById('afterInput').click()">
                    Take after-photo
                </button>

                <img
                    id="afterPreview"
                    class="upload-preview"
                    alt="Selected after-photo"
                    hidden
                >

            </div>

            <button class="btn full"
                onclick="verifyAfter()">
                Submit for AI check
            </button>

            <p class="note">
                The AI check is simulated for this prototype.
            </p>

            <div class="button-row">

                <button class="btn soft"
                    onclick="go('ticket')">
                    Back to ticket details
                </button>

            </div>

        </div>

    </section>


    <!-- AI VERIFICATION -->

    <section class="screen" id="verifying">

        <div class="panel">

            <div class="panel-head">
                Ticket T-07
            </div>

            <div class="empty-state">

                <div style="font-size:35px">◌</div>

                <h3>Checking your photo...</h3>

                <p>
                    This takes up to 10 seconds.
                    Please wait.
                </p>

                <button class="btn" disabled>
                    Submit for AI check
                </button>

            </div>

        </div>

    </section>


    <!-- TICKET RETURNED -->

    <section class="screen" id="returned">

        <div class="panel">

            <div class="panel-head">
                Ticket T-07
            </div>

            <div class="notice warning">

                <h3>Not cleaned yet</h3>

                <strong>Status: In Progress</strong>

                <p>
                    Trash is still visible in the photo.
                    The ticket is returned to you.
                </p>

                <p>
                    Finish cleaning and upload a new after-photo.
                </p>

            </div>

            <button class="btn green full"
                onclick="go('after')">
                Take a new after-photo
            </button>

            <button class="btn soft full"
                onclick="go('ticket')">
                Back to ticket details
            </button>

        </div>

    </section>


    <!-- MAP FAILURE -->

    <section class="screen" id="mapFailure">

        <div class="panel">

            <div class="panel-head">
                Ticket T-07
            </div>

            <div class="empty-state">

                <h3>Could not open a map app</h3>

                <p>
                    Copy the coordinates and open them in any map app:
                </p>

                <strong>${GPS}</strong>

                <button class="btn green full"
                    onclick="copyCoordinates()">
                    Copy coordinates
                </button>

            </div>

        </div>

    </section>


    <!-- TICKET CLOSED -->

    <section class="screen" id="closed">

        <div class="panel">

            <div class="panel-head">
                Ticket T-07
            </div>

            <div class="empty-state">

                <div style="font-size:44px">✓</div>

                <h2>Ticket closed</h2>

                <p>Status: Cleaned</p>

                <p>
                    The AI check confirmed trash removed.
                    Citizens who reported this spot have been
                    notified and received their Eco-Points.
                </p>

                <button class="btn green"
                    onclick="go('tickets')">
                    Back to my tickets
                </button>

            </div>

        </div>

    </section>


    <!-- EMPTY MY TICKETS -->

    <section class="screen" id="emptyTickets">

        <div class="panel">

            <div class="panel-head">
                My tickets
            </div>

            <div class="empty-state">

                <h3>
                    No tickets are assigned to you right now
                </h3>

                <p>
                    New tickets appear here automatically.
                </p>

            </div>

        </div>

    </section>


    <!-- EMPTY REPORTS -->

    <section class="screen" id="emptyReports">

        <div class="panel">

            <div class="panel-head">
                No reports
            </div>

            <div class="empty-state">

                <h3>No active tickets right now</h3>

                <p>You have not reported anything yet.</p>

                <button class="btn green"
                    onclick="go('photo')">
                    Report trash
                </button>

                <p>
                    The map shows tickets that are not yet cleaned.
                </p>

            </div>

        </div>

    </section>

    `;

    // Attach photo upload events

    document.getElementById("photoInput")
        .addEventListener("change", handlePhoto);

    document.getElementById("afterInput")
        .addEventListener("change", handleAfterPhoto);

    // Attach trash category selection events

    document.querySelectorAll('input[name="trashType"]')
        .forEach(input => {

            input.addEventListener("change", () => {

                selectedTrash = input.value;

                document.querySelectorAll(".choice")
                    .forEach(label => {

                        label.classList.toggle(
                            "selected",
                            label.querySelector("input").checked
                        );

                    });

            });

        });

    renderReports();
    renderPoints();
    renderTickets();
}

// =====================================
// NAVIGATION
// =====================================

function go(id) {

    document.querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.toggle(
                "active",
                screen.id === id
            );

        });

    document.querySelectorAll(".nav-btn")
        .forEach(button => {

            const active =
                button.dataset.go === id ||

                (
                    ["type", "location", "submitted", "offline"].includes(id) &&
                    button.dataset.go === "photo"
                ) ||

                (
                    [
                        "ticket",
                        "after",
                        "verifying",
                        "returned",
                        "mapFailure",
                        "closed",
                        "emptyTickets"
                    ].includes(id) &&
                    button.dataset.go === "tickets"
                );

            button.classList.toggle("active", active);

        });

    const title = document.getElementById("pageTitle");

    if (title) {
        title.textContent = pageTitles[id] || id;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (id === "reports") renderReports();
    if (id === "points") renderPoints();
    if (id === "tickets") renderTickets();
}

// =====================================
// NOTIFICATION MESSAGE
// =====================================

function toast(message) {

    const element = document.getElementById("toast");

    if (!element) return;

    element.textContent = message;
    element.style.display = "block";

    clearTimeout(window.cleanStreetToastTimer);

    window.cleanStreetToastTimer = setTimeout(() => {
        element.style.display = "none";
    }, 2600);

}

// =====================================
// CITIZEN REPORTING
// =====================================

function startReport() {

    selectedPhoto = "";

    const input = document.getElementById("photoInput");

    if (input) input.value = "";

    const preview = document.getElementById("photoPreview");

    if (preview) preview.hidden = true;

    go("photo");
}

function handlePhoto(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        toast("Please choose an image file.");
        return;

    }

    selectedPhoto = URL.createObjectURL(file);

    const preview = document.getElementById("photoPreview");

    preview.src = selectedPhoto;
    preview.hidden = false;

    toast("Photo selected for the demo.");
}

function saveTrashType() {

    selectedTrash =
        document.querySelector('input[name="trashType"]:checked')?.value
        || "Household";

    go("location");
}

function submitReport() {

    const id = reportNumber++;

    reports.unshift({
        id: id,
        type: selectedTrash,
        status: "Submitted"
    });

    document.getElementById("submittedId").textContent =
        `Report ID #${id}`;

    go("submitted");
}

function retryDraft() {

    toast("Demo draft sent successfully.");

    const id = reportNumber++;

    reports.unshift({
        id: id,
        type: "Household",
        status: "Submitted"
    });

    document.getElementById("submittedId").textContent =
        `Report ID #${id}`;

    go("submitted");
}

// =====================================
// MY REPORTS
// =====================================

function renderReports() {

    const list = document.getElementById("reportsList");

    if (!list) return;

    list.innerHTML = reports.map(report => {

        const cls =
            report.status === "Cleaned" ? "green" :
            report.status === "Rejected" ? "red" : "";

        return `
            <div class="item">

                <div>
                    <strong>Report #${report.id}</strong>
                    <p>${report.type}</p>
                </div>

                <span class="status ${cls}">
                    ${report.status}
                </span>

            </div>
        `;

    }).join("");

}

// =====================================
// ECO POINTS
// =====================================

function renderPoints() {

    const history = document.getElementById("pointsHistory");

    if (!history) return;

    history.innerHTML = `

        <div class="history-row">
            <div>
                <strong>Report #1038</strong>
                <p class="note">11 Nov 2026</p>
            </div>
            <span class="points-plus">+10</span>
        </div>

        <div class="history-row">
            <div>
                <strong>Report #1032</strong>
                <p class="note">03 Nov 2026</p>
            </div>
            <span class="points-plus">+10</span>
        </div>

        <div class="history-row">
            <div>
                <strong>Report #0993</strong>
                <p class="note">30 Oct 2026</p>
            </div>
            <span class="points-plus">+10</span>
        </div>

    `;
}

// =====================================
// CLEANER TICKETS
// =====================================

function renderTickets() {

    const list = document.getElementById("ticketsList");

    if (!list) return;

    list.innerHTML = tickets.map(ticket => `

        <div class="item">

            <div>

                <strong>
                    ${ticket.id} · ${ticket.desc}
                </strong>

                <p>
                    ${ticket.distance} | ${ticket.status}
                </p>

                <button class="btn soft"
                    style="margin-top:10px"
                    onclick="openTicket('${ticket.id}')">
                    View ticket
                </button>

            </div>

            <span class="ticket-priority ${ticket.priority.toLowerCase()}">
                ${ticket.priority}
            </span>

        </div>

    `).join("");

}

function openTicket(id) {

    currentTicketId = id;

    const ticket = tickets.find(item => item.id === id);

    if (!ticket) return;

    document.getElementById("ticketHeading").textContent =
        `Ticket ${ticket.id}`;

    document.getElementById("ticketTrash").textContent =
        ticket.trash;

    document.getElementById("ticketSize").textContent =
        ticket.size;

    document.getElementById("ticketPriority").textContent =
        ticket.priority;

    document.getElementById("ticketReports").textContent =
        `${ticket.count} merged`;

    document.getElementById("afterTicketId").textContent =
        ticket.id;

    go("ticket");
}

function acceptTicket() {

    const ticket = tickets.find(
        item => item.id === currentTicketId
    );

    if (ticket) {
        ticket.status = "Assigned";
    }

    toast("Ticket accepted (demo).");

    renderTickets();
}

function startWork() {
    go("after");
}

// =====================================
// CLEANER AFTER PHOTO
// =====================================

function handleAfterPhoto(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        toast("Please choose an image file.");
        return;

    }

    selectedAfterPhoto = URL.createObjectURL(file);

    const preview = document.getElementById("afterPreview");

    preview.src = selectedAfterPhoto;
    preview.hidden = false;

    toast("After-photo selected.");
}

function verifyAfter() {

    if (!selectedAfterPhoto) {

        toast("Please select an after-photo first.");
        return;

    }

    go("verifying");

    // Simulated AI outcome.
    // First submission returns the ticket.
    // Second submission closes the ticket.

    const wasReturned =
        sessionStorage.getItem("cleanStreetReturnedOnce") === "yes";

    setTimeout(() => {

        if (!wasReturned) {

            sessionStorage.setItem(
                "cleanStreetReturnedOnce",
                "yes"
            );

            go("returned");

        } else {

            go("closed");

        }

    }, 1500);

}

// =====================================
// MAP COORDINATES
// =====================================

function copyCoordinates() {

    if (navigator.clipboard?.writeText) {

        navigator.clipboard.writeText(GPS)
            .then(() => toast("Coordinates copied."))
            .catch(() => toast(GPS));

    } else {

        toast(GPS);

    }

}

// =====================================
// TESTING SHORTCUTS
// =====================================

// Ctrl + Alt + C = Cleaner tickets
// Ctrl + Alt + O = Offline draft
// Ctrl + Alt + T = Empty cleaner tickets
// Ctrl + Alt + N = Empty reports

document.addEventListener("keydown", event => {

    if (!(event.ctrlKey && event.altKey)) return;

    const key = event.key.toLowerCase();

    if (
        ["c", "o", "t", "n"].includes(key) &&
        !document.querySelector(".app-shell")
    ) {
        renderShell();
    }

    if (key === "c") {

        go("tickets");
        toast("Cleaner testing view opened.");

    } else if (key === "o") {

        go("offline");

    } else if (key === "t") {

        go("emptyTickets");

    } else if (key === "n") {

        go("emptyReports");

    }

});

// =====================================
// START WEBSITE
// =====================================

renderLogin();