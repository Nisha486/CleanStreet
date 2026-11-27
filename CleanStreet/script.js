// CleanStreet complete interactive coursework prototype.
// All records, map visuals, and AI outcomes are simulated locally for demonstration.

const app = document.getElementById('app');
const GPS = '3.063281, 101.617062';

const state = {
  current: 'login',
  mode: 'citizen',
  reportId: 1043,
  selectedTrash: 'Household',
  reportPhoto: '',
  afterPhoto: '',
  currentTicket: 'T-07',
  aiAttempt: 0,

  reports: [
    { id: 1042, type: 'Household', status: 'In Progress' },
    { id: 1038, type: 'Overflowing bin', status: 'Cleaned' },
    { id: 1026, type: 'Other', status: 'Rejected' }
  ],

  tickets: [
    {
      id: 'T-07',
      priority: 'High',
      desc: 'Large pile, 3 reports',
      distance: '0.4 km away',
      trash: 'Household',
      size: 'Large',
      count: 3,
      status: 'Assigned'
    },
    {
      id: 'T-03',
      priority: 'Medium',
      desc: 'Medium pile, 2 reports',
      distance: '0.9 km away',
      trash: 'Garden waste',
      size: 'Medium',
      count: 2,
      status: 'Assigned'
    },
    {
      id: 'T-09',
      priority: 'Low',
      desc: 'Small pile, 1 report',
      distance: '1.6 km away',
      trash: 'Other',
      size: 'Small',
      count: 1,
      status: 'Assigned'
    }
  ]
};

/* ALL 24 WIREFRAME PANELS */

const screenNames = [
  ['afterPhoto', 'After photo'],
  ['reportTimeline', 'Trash type – Report #1042 timeline'],
  ['rejectedDetail', 'Report detail (Rejected)'],
  ['notifications', 'Notifications'],
  ['aiChecking', 'After-photo – AI checking'],
  ['ticketClosed', 'Ticket closed – Cleaned'],
  ['ticketReturned', 'Ticket closed – Not cleaned yet'],
  ['noReports', 'No reports yet'],
  ['emptyActiveMap', 'Eco-Points – No active tickets map'],
  ['emptyQueue', 'Empty queue'],
  ['mapFailure', 'No map app found'],
  ['ticketClosedCopy', 'Ticket closed – Cleaned (duplicate)'],
  ['login', 'Log in / Register'],
  ['reportSent', 'Report sent'],
  ['offlineDraft', 'Ticket details – Offline draft'],
  ['home', 'Home'],
  ['photo', 'Photo'],
  ['trashType', 'Trash type'],
  ['location', 'Location'],
  ['myReports', 'My reports'],
  ['ecoPoints', 'Eco-Points'],
  ['activeMap', 'Eco-Points – Active tickets map'],
  ['assignedTickets', 'Assigned tickets'],
  ['ticketDetails', 'Ticket details – T-07']
];

const pageTitle = Object.fromEntries(screenNames);

const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

/* APPLICATION SHELL */

function renderShell() {
  app.innerHTML = `
    <div class="app-shell">

      <aside class="sidebar">

        <div class="brand">
          <span>CleanStreet</span>
        </div>

        <p class="tagline">
          SMART TRASH AND ILLEGAL DUMPING ROSTER
        </p>

        <div class="role-switch">
          <button class="role-btn active" data-mode="citizen">
            Citizen
          </button>

          <button class="role-btn" data-mode="cleaner">
            Cleaner
          </button>
        </div>

        <div class="nav-label">Main screens</div>

        <button class="nav-btn" data-screen="home">
          Home
        </button>

        <button class="nav-btn" data-screen="photo">
          New report
        </button>

        <button class="nav-btn" data-screen="myReports">
          My reports
        </button>

        <button class="nav-btn" data-screen="ecoPoints">
          Eco-Points
        </button>

        <button class="nav-btn" data-screen="notifications">
          Notifications
        </button>

        <div class="nav-label">Cleaner screens</div>

        <button class="nav-btn" data-screen="assignedTickets">
          Assigned tickets
        </button>

        <button class="nav-btn" data-screen="ticketDetails">
          Ticket details
        </button>

        <div class="nav-label">All wireframe screens</div>

        <details class="screen-index">
          <summary>Open screen index (24)</summary>
          <div id="screenIndex"></div>
        </details>

        <button class="nav-btn logout-btn" data-screen="login">
          Log out / Login
        </button>

        <small class="sidebar-note">
          Interactive coursework prototype<br>
          Sample data only · No real reports are submitted.
        </small>

      </aside>

      <main class="main">

        <div class="topbar">
          <div>
            <p class="eyebrow">CLEANSTREET PROTOTYPE</p>
            <h1 id="pageTitle">Home</h1>
          </div>

          <span class="prototype-pill">Demo preview</span>
        </div>

        <div id="screens"></div>

      </main>
    </div>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `;

  document.querySelectorAll('[data-screen]').forEach(button => {
    button.addEventListener('click', () => {
      show(button.dataset.screen);
    });
  });

  document.querySelectorAll('[data-mode]').forEach(button => {
    button.addEventListener('click', () => {
      setMode(button.dataset.mode);
    });
  });

  document.getElementById('screenIndex').innerHTML =
    screenNames.map(([id, name], i) => `
      <button class="index-btn" data-screen="${id}">
        <span>${String(i + 1).padStart(2, '0')}</span>
        ${esc(name)}
      </button>
    `).join('');

  document.querySelectorAll('.index-btn').forEach(button => {
    button.addEventListener('click', () => {
      show(button.dataset.screen);
    });
  });

  renderScreens();
  show('home');
}

/* REPORT CARD */

function reportCard(id, type, status) {
  const cls =
    status === 'Cleaned' ? 'green' :
    status === 'Rejected' ? 'red' :
    status === 'In Progress' ? 'blue' : '';

  return `
    <button class="report-card" onclick="openReport(${id})">

      <span>
        <b>Report #${id}</b>
        <small>${esc(type)}</small>
      </span>

      <span class="status ${cls}">
        ${status}
      </span>

    </button>
  `;
}

/* ALL SCREENS */

function renderScreens() {
  const root = document.getElementById('screens');

  root.innerHTML = `

  <!-- HOME -->

  <section class="screen" id="home">

    <div class="panel home-panel">

      <div class="hero">

        <div>
          <h2 class="gradient-text">CleanStreet</h2>

          <h3>Smart Trash and Illegal Dumping Roster</h3>

          <p class="muted">
            Report waste locations, follow progress and support
            a cleaner community.
          </p>

          <button class="btn green" onclick="startReport()">
            Start Report
          </button>
        </div>

        <div class="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=85"
            alt="Green city environment"
          >
        </div>

      </div>

      <h3 class="section-title">Features</h3>

      <div class="features">

        <div class="feature">
          <span class="feature-icon">📍</span>
          GPS location and map pin
        </div>

        <div class="feature">
          <span class="feature-icon">📷</span>
          AI photo verification
        </div>

        <div class="feature">
          <span class="feature-icon">♻️</span>
          Eco points
        </div>

      </div>

      <p class="feature-footer">and many more...</p>

      <div class="about">

        <div>
          <h3>About</h3>

          <p>
            CleanStreet is an initiative for a Smart Environment
            that uses digital sensing, connectivity and data
            processing to monitor the condition of the environment
            and respond to it.
          </p>
        </div>

        <div class="about-photo">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85"
            alt="Green forest environment"
          >
        </div>

      </div>

    </div>
  </section>


  <!-- PHOTO UPLOAD -->

  <section class="screen" id="photo">

    <div class="panel">

      <div class="panel-head">New report</div>

      <div class="step-label">Step 1 of 3</div>

      <div class="progress">
        <i class="done"></i>
        <i></i>
        <i></i>
      </div>

      <h3>Upload photo</h3>

      <div class="upload-box">

        <div class="upload-symbol">▣</div>

        <p>Camera preview</p>

        <input
          id="reportPhotoInput"
          type="file"
          accept="image/*"
          hidden
        >

        <div class="button-row">

          <button
            class="btn green"
            onclick="chooseFile('reportPhotoInput')"
          >
            Take photo
          </button>

          <button
            class="btn soft"
            onclick="chooseFile('reportPhotoInput')"
          >
            Choose from gallery
          </button>

        </div>

        <img
          id="reportPhotoPreview"
          class="upload-preview"
          alt="Selected report photo"
          hidden
        >

      </div>

      <p class="note">Photo is compressed to 2MB or less</p>

      <div class="button-row">
        <button class="btn" onclick="show('trashType')">
          Next
        </button>
      </div>

    </div>
  </section>


  <!-- TRASH TYPE -->

  <section class="screen" id="trashType">

    <div class="panel">

      <div class="panel-head">New report</div>

      <div class="step-label">Step 2 of 3</div>

      <div class="progress">
        <i class="done"></i>
        <i class="done"></i>
        <i></i>
      </div>

      <h3>Trash type</h3>

      <div class="choice-list" id="trashChoices">

        ${[
          'Household',
          'Construction debris',
          'Garden waste',
          'Overflowing bin',
          'Other'
        ].map((value, index) => `
          <label class="choice ${index === 0 ? 'selected' : ''}">
            <input
              type="radio"
              name="trashType"
              value="${value}"
              ${index === 0 ? 'checked' : ''}
            >
            <span>${value}</span>
          </label>
        `).join('')}

      </div>

      <div class="button-row">

        <button class="btn soft" onclick="show('photo')">
          Back
        </button>

        <button class="btn" onclick="saveTrashType()">
          Next
        </button>

      </div>

    </div>
  </section>


  <!-- LOCATION -->

  <section class="screen" id="location">

    <div class="panel">

      <div class="panel-head">New report</div>

      <div class="step-label">Step 3 of 3</div>

      <div class="progress">
        <i class="done"></i>
        <i class="done"></i>
        <i class="done"></i>
      </div>

      <h3>Location</h3>

      <div class="map-art large-map">
        <div class="map-roads"></div>
        <span class="map-pin">📍</span>
      </div>

      <p class="muted">
        GPS detected: <b>${GPS}</b>
      </p>

      <p class="note">Drag the pin to adjust</p>

      <button class="btn full" onclick="submitReport()">
        Submit report
      </button>

      <p class="note">You get a report ID after submitting</p>

      <button class="btn soft full" onclick="show('trashType')">
        Back
      </button>

    </div>
  </section>


  <!-- REPORT SENT -->

  <section class="screen" id="reportSent">

    <div class="panel">

      <div class="panel-head">New report</div>

      <div class="success-state">

        <div class="success-icon">✓</div>

        <h2>Report sent</h2>

        <h3 id="newReportId">Report ID #1043</h3>

        <span class="status green">Status: Submitted</span>

        <p>
          We are checking your photo. You will be notified
          when the status changes.
        </p>

      </div>

      <div class="button-row">

        <button class="btn" onclick="show('myReports')">
          View my reports
        </button>

        <button class="btn green" onclick="startReport()">
          Report another pile
        </button>

      </div>

    </div>
  </section>


  <!-- OFFLINE DRAFT -->

  <section class="screen" id="offlineDraft">

    <div class="panel">

      <div class="panel-head">My reports</div>

      <div class="notice warning">
        Offline: report saved as a draft
      </div>

      <div class="draft-card">

        <div class="photo-placeholder">photo 1</div>

        <div>
          <b>Draft report</b>
          <p>Household</p>
          <span class="status orange">Waiting to send</span>
        </div>

      </div>

      <button class="btn green full" onclick="retryDraft()">
        Retry now
      </button>

      <p class="note">
        The draft is sent automatically when the connection returns.
        You will get a report ID once it is sent.
      </p>

    </div>
  </section>


  <!-- MY REPORTS -->

  <section class="screen" id="myReports">

    <div class="panel">

      <div class="panel-head">My reports</div>

      <div class="report-banner">
        Report #1042 is now In Progress
      </div>

      <div class="segmented">

        <button
          class="active"
          onclick="setReportView('list', this)"
        >
          List
        </button>

        <button onclick="setReportView('map', this)">
          Map
        </button>

      </div>

      <div id="reportsList" class="item-list"></div>

      <p class="note">
        Rejected: no trash detected in photo.
      </p>

    </div>
  </section>


  <!-- ECO POINTS -->

  <section class="screen" id="ecoPoints">

    <div class="panel">

      <div class="panel-head">Eco-Points</div>

      <div class="points-balance">
        <p>Your balance</p>
        <strong>30 points</strong>
      </div>

      <h3>Earning History</h3>

      <div class="history-row">
        <span>Report #1038, 11 Nov 2026</span>
        <b class="points-plus">+10</b>
      </div>

      <div class="history-row">
        <span>Report #1032, 03 Nov 2026</span>
        <b class="points-plus">+10</b>
      </div>

      <div class="history-row">
        <span>Report #0993, 30 Oct 2026</span>
        <b class="points-plus">+10</b>
      </div>

      <p class="note">
        Points are earned and shown only; redeeming rewards
        is out of scope.
      </p>

    </div>
  </section>


  <!-- NOTIFICATIONS -->

  <section class="screen" id="notifications">

    <div class="panel">

      <div class="panel-head">Notifications</div>

      <div class="notification-list">

        <article>
          ● <b>Report #1042 is now In Progress</b>
          <small>Today 10:20</small>
        </article>

        <article>
          ● <b>Report #1038 is Cleaned +10 Eco-Points</b>
          <small>11 Nov</small>
        </article>

        <article>
          ● <b>Report #1026 was rejected: no trash detected</b>
          <small>09 Nov</small>
        </article>

        <article>
          ● <b>Report #1032 is now Assigned</b>
          <small>03 Nov</small>
        </article>

      </div>

      <div class="notice warning">
        Messages sent while you were offline appear when you reconnect.
      </div>

    </div>
  </section>


  <!-- ASSIGNED TICKETS -->

  <section class="screen" id="assignedTickets">

    <div class="panel">

      <div class="panel-head">My reports</div>

      <p class="muted">Sorted by priority, High first</p>

      <div id="ticketList" class="item-list"></div>

    </div>
  </section>


  <!-- ACTIVE TICKETS MAP -->

  <section class="screen" id="activeMap">

    <div class="panel">

      <div class="panel-head">Active tickets</div>

      <div class="map-art ticket-map">

        <span class="pin high p1">●</span>
        <span class="pin low p2">●</span>
        <span class="pin high p3">●</span>
        <span class="pin medium p4">●</span>
        <span class="pin medium p5">●</span>

      </div>

      <div class="map-legend">
        <span class="high">● High</span>
        <span class="medium">● Medium</span>
        <span class="low">● Low</span>
      </div>

      <p class="note">
        Pin colour = priority. Tap a pin to see its status.
        No names or emails are shown.
      </p>

    </div>
  </section>


  <!-- EMPTY ACTIVE TICKETS MAP -->

  <section class="screen" id="emptyActiveMap">

    <div class="panel">

      <div class="panel-head">Active tickets</div>

      <div class="map-art ticket-map empty-map">
        <p>No active tickets<br>right now</p>
      </div>

      <p>
        The map shows tickets that are not yet cleaned.
      </p>

    </div>
  </section>


  <!-- TICKET DETAILS -->

  <section class="screen" id="ticketDetails">

    <div class="panel">

      <div class="panel-head" id="ticketPanelTitle">
        Ticket T-07
      </div>

      <div class="photo-pair">
        <div class="photo-placeholder">photo 1</div>
        <div class="photo-placeholder">photo 2</div>
      </div>

      <div class="detail-grid">

        <span>GPS</span>
        <b>${GPS}</b>

        <span>Trash type</span>
        <b id="ticketTrash">Household</b>

        <span>Estimated size</span>
        <b id="ticketSize">Large</b>

        <span>Priority</span>
        <b id="ticketPriority">High</b>

        <span>Reports</span>
        <b id="ticketCount">3 merged</b>

      </div>

      <button
        class="btn soft full"
        onclick="show('mapFailure')"
      >
        Open directions in map app
      </button>

      <div class="button-row">

        <button class="btn green" onclick="acceptTicket()">
          Accept
        </button>

        <button class="btn danger" onclick="startWork()">
          Start work
        </button>

      </div>

      <p class="note">
        If no map app opens, the GPS coordinates can be copied.
      </p>

    </div>
  </section>


  <!-- AFTER PHOTO -->

  <section class="screen" id="afterPhoto">

    <div class="panel">

      <div class="panel-head">After photo: T-07</div>

      <div class="upload-box">

        <div class="upload-symbol">▣</div>

        <p>Camera preview</p>

        <input
          id="afterPhotoInput"
          type="file"
          accept="image/*"
          hidden
        >

        <button
          class="btn green"
          onclick="chooseFile('afterPhotoInput')"
        >
          Take after-photo
        </button>

        <img
          id="afterPhotoPreview"
          class="upload-preview"
          alt="After photo preview"
          hidden
        >

      </div>

      <button class="btn full" onclick="verifyAfter()">
        Submit for AI check
      </button>

      <div class="notice warning">
        Trash still visible? Ticket returned.
        Upload a new after-photo.
      </div>

    </div>
  </section>


  <!-- AI CHECKING -->

  <section class="screen" id="aiChecking">

    <div class="panel">

      <div class="panel-head">After photo: T-07</div>

      <div class="checking-state">

        <div class="photo-placeholder wide">photo 1</div>

        <div class="spinner"></div>

        <h3>Checking your photo...</h3>

        <p>
          This takes up to 10 seconds. Please wait.
        </p>

        <button class="btn green" disabled>
          Submit for AI check (disabled)
        </button>

      </div>

    </div>
  </section>


  <!-- TICKET RETURNED -->

  <section class="screen" id="ticketReturned">

    <div class="panel">

      <div class="panel-head">Ticket T-07</div>

      <div class="status-hero returned">

        <div class="status-symbol">!</div>

        <h2>Not cleaned yet</h2>

        <span class="status orange">Status: In Progress</span>

        <div class="notice warning">
          Trash is still visible in the photo.
          The ticket is returned to you. Finish cleaning
          and upload a new after-photo.
        </div>

      </div>

      <button class="btn full" onclick="show('afterPhoto')">
        Take a new after-photo
      </button>

      <button
        class="btn green full"
        onclick="show('ticketDetails')"
      >
        Back to ticket details
      </button>

    </div>
  </section>


  <!-- TICKET CLOSED -->

  <section class="screen" id="ticketClosed">

    <div class="panel">

      <div class="panel-head">Ticket T-07</div>

      <div class="status-hero">

        <div class="success-icon">✓</div>

        <h2>Ticket closed</h2>

        <span class="status green">Status: Cleaned</span>

        <p>
          The AI check confirmed that the trash has been removed.
          The citizens who reported this spot have been notified
          and received their Eco-Points.
        </p>

        <button
          class="btn full"
          onclick="show('assignedTickets')"
        >
          Back to my tickets
        </button>

      </div>

    </div>
  </section>


  <!-- DUPLICATE TICKET CLOSED PANEL -->

  <section class="screen" id="ticketClosedCopy">

    <div class="panel">

      <div class="panel-head">Ticket T-07</div>

      <div class="status-hero">

        <div class="success-icon">✓</div>

        <h2>Ticket closed</h2>

        <span class="status green">Status: Cleaned</span>

        <p>
          The AI check confirmed that the trash has been removed.
          The citizens who reported this spot have been notified
          and received their Eco-Points.
        </p>

        <button
          class="btn full"
          onclick="show('assignedTickets')"
        >
          Back to my tickets
        </button>

        <p class="note">
          Duplicate wireframe panel retained for the 24-screen reference.
        </p>

      </div>

    </div>
  </section>


  <!-- REPORT TIMELINE -->

  <section class="screen" id="reportTimeline">

    <div class="panel">

      <div class="panel-head">Report #1042</div>

      <div class="report-summary">

        <div class="photo-placeholder">photo 1</div>

        <div>
          <b>Household</b>
          <p>3 reports at this spot</p>
        </div>

      </div>

      <ol class="timeline">

        <li class="complete">
          <span>Submitted</span>
          <time>09:01</time>
        </li>

        <li class="complete">
          <span>Verified</span>
          <time>09:01</time>
        </li>

        <li class="complete">
          <span>Assigned</span>
          <time>09:05</time>
        </li>

        <li class="complete">
          <span>In Progress</span>
          <time>09:25</time>
        </li>

        <li>
          <span>Cleaned</span>
        </li>

      </ol>

      <div class="map-art small-map">
        <span class="map-pin">📍</span>
      </div>

    </div>
  </section>


  <!-- REJECTED REPORT DETAIL -->

  <section class="screen" id="rejectedDetail">

    <div class="panel">

      <div class="panel-head">Report #1026</div>

      <div class="report-summary">

        <div class="photo-placeholder">photo 1</div>

        <div>
          <b>Other</b>
          <span class="status red">Rejected</span>
        </div>

      </div>

      <div class="notice">

        <b>Reason</b><br>

        No trash detected in the photo.
        Please take a clear photo of the pile.

      </div>

      <button class="btn full" onclick="startReport()">
        Submit a new report
      </button>

      <p class="note">
        Rejected reports stay in My reports so you can see why.
      </p>

    </div>
  </section>


  <!-- NO REPORTS YET -->

  <section class="screen" id="noReports">

    <div class="panel">

      <div class="panel-head">My reports</div>

      <div class="empty-state">

        <div class="empty-plus">＋</div>

        <h3>You have not reported anything yet</h3>

        <button class="btn" onclick="startReport()">
          Report trash
        </button>

      </div>

    </div>
  </section>


  <!-- EMPTY QUEUE -->

  <section class="screen" id="emptyQueue">

    <div class="panel">

      <div class="panel-head">My tickets</div>

      <div class="empty-state">

        <div class="success-icon">✓</div>

        <h3>No tickets are assigned to you right now</h3>

        <p>New tickets appear here automatically.</p>

      </div>

    </div>
  </section>


  <!-- MAP FAILURE -->

  <section class="screen" id="mapFailure">

    <div class="panel">

      <div class="panel-head">Ticket T-07</div>

      <div class="map-failure">

        <h3>Could not open a map app</h3>

        <p>
          Copy the coordinates and open them in any map app:
        </p>

        <strong>${GPS}</strong>

        <button class="btn full" onclick="copyCoordinates()">
          Copy coordinates
        </button>

      </div>

    </div>
  </section>


  <!-- LOGIN / REGISTER -->

  <section class="screen" id="login">

    <div class="login-wrap">

      <div class="login-card">

        <header class="login-header">
          CleanStreet
        </header>

        <div class="login-tabs">

          <button
            class="login-tab active"
            id="loginTab"
            onclick="switchAuth('login')"
          >
            Log in
          </button>

          <button
            class="login-tab"
            id="registerTab"
            onclick="switchAuth('register')"
          >
            Register
          </button>

        </div>

        <form
          class="login-content"
          id="authForm"
          onsubmit="authenticate(event)"
        >

          <label class="field-label" for="authEmail">
            Email
          </label>

          <input
            class="field"
            id="authEmail"
            type="email"
            placeholder="name@example.com"
            required
          >

          <label class="field-label" for="authPassword">
            Password
          </label>

          <input
            class="field"
            id="authPassword"
            type="password"
            placeholder="********"
            required
          >

          <div id="registerFields" hidden>

            <label class="field-label" for="authName">
              Full name
            </label>

            <input
              class="field"
              id="authName"
              type="text"
              placeholder="Your name"
            >

            <label class="field-label" for="authConfirm">
              Confirm password
            </label>

            <input
              class="field"
              id="authConfirm"
              type="password"
              placeholder="Repeat password"
            >

          </div>

          <button
            class="btn full"
            id="authSubmit"
            type="submit"
          >
            Log in
          </button>

          <div class="login-error" id="authError"></div>

          <p class="login-instructions">
            Citizens: tap Register to create an account.<br>
            Cleaners: use the account given to you.
          </p>

        </form>

      </div>
    </div>
  </section>

  `;

  document.querySelectorAll('input[name="trashType"]').forEach(input => {
    input.addEventListener('change', () => {
      state.selectedTrash = input.value;

      document.querySelectorAll('.choice').forEach(choice => {
        choice.classList.toggle(
          'selected',
          choice.querySelector('input').checked
        );
      });
    });
  });

  renderReports();
  renderTickets();
}

/* NAVIGATION */

function show(id) {
  if (!document.getElementById(id)) return;

  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.toggle('active', screen.id === id);
  });

  state.current = id;

  const title = document.getElementById('pageTitle');

  if (title) {
    title.textContent = pageTitle[id] || id;
  }

  document.querySelectorAll('.nav-btn').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.screen === id
    );
  });

  document.querySelectorAll('.index-btn').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.screen === id
    );
  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  if (id === 'myReports') renderReports();
  if (id === 'assignedTickets') renderTickets();
}

function setMode(mode) {
  state.mode = mode;

  document.querySelectorAll('.role-btn').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.mode === mode
    );
  });

  if (mode === 'cleaner') {
    show('assignedTickets');
  } else {
    show('home');
  }
}

/* LOGIN AND REGISTER */

function switchAuth(mode) {
  const isRegister = mode === 'register';

  document
    .getElementById('loginTab')
    .classList.toggle('active', !isRegister);

  document
    .getElementById('registerTab')
    .classList.toggle('active', isRegister);

  document.getElementById('registerFields').hidden = !isRegister;

  document.getElementById('authSubmit').textContent =
    isRegister ? 'Register' : 'Log in';

  document.getElementById('authError').style.display = 'none';

  document.getElementById('authName').required = isRegister;
  document.getElementById('authConfirm').required = isRegister;
}

function authenticate(event) {
  event.preventDefault();

  const isRegister =
    !document.getElementById('registerFields').hidden;

  const error = document.getElementById('authError');

  if (
    isRegister &&
    document.getElementById('authPassword').value !==
    document.getElementById('authConfirm').value
  ) {
    error.textContent = 'Passwords do not match.';
    error.style.display = 'block';
    return;
  }

  toast(
    isRegister
      ? 'Demo account created.'
      : 'Demo login successful.'
  );

  setMode('citizen');
}

/* NOTIFICATIONS */

function toast(message) {
  const element = document.getElementById('toast');

  if (!element) return;

  element.textContent = message;
  element.classList.add('show');

  clearTimeout(window.csToastTimer);

  window.csToastTimer = setTimeout(() => {
    element.classList.remove('show');
  }, 2800);
}

/* PHOTO UPLOAD */

function chooseFile(id) {
  document.getElementById(id).click();
}

function handleFile(inputId, previewId, which) {
  const input = document.getElementById(inputId);

  input.addEventListener('change', () => {
    const file = input.files && input.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast('Please choose an image file.');
      return;
    }

    const url = URL.createObjectURL(file);

    const image = document.getElementById(previewId);

    image.src = url;
    image.hidden = false;

    if (which === 'report') {
      state.reportPhoto = url;
    } else {
      state.afterPhoto = url;
    }

    toast('Photo selected for the demo.');
  });
}

/* CITIZEN REPORTING */

function startReport() {
  state.reportPhoto = '';
  state.selectedTrash = 'Household';

  const input = document.getElementById('reportPhotoInput');

  if (input) input.value = '';

  const preview = document.getElementById('reportPhotoPreview');

  if (preview) preview.hidden = true;

  show('photo');
}

function saveTrashType() {
  state.selectedTrash =
    document.querySelector('input[name="trashType"]:checked')?.value ||
    'Household';

  show('location');
}

function submitReport() {
  const id = state.reportId++;

  state.reports.unshift({
    id,
    type: state.selectedTrash,
    status: 'Submitted'
  });

  document.getElementById('newReportId').textContent =
    `Report ID #${id}`;

  show('reportSent');
}

function retryDraft() {
  toast('Demo draft sent successfully.');

  const id = state.reportId++;

  state.reports.unshift({
    id,
    type: 'Household',
    status: 'Submitted'
  });

  document.getElementById('newReportId').textContent =
    `Report ID #${id}`;

  show('reportSent');
}

/* REPORT LIST */

function renderReports() {
  const list = document.getElementById('reportsList');

  if (!list) return;

  list.innerHTML = state.reports
    .map(report =>
      reportCard(report.id, report.type, report.status)
    )
    .join('');
}

function openReport(id) {
  if (id === 1026) {
    show('rejectedDetail');
  } else {
    show('reportTimeline');
  }
}

function setReportView(view, button) {
  document.querySelectorAll('.segmented button').forEach(item => {
    item.classList.remove('active');
  });

  button.classList.add('active');

  const list = document.getElementById('reportsList');

  if (view === 'map') {
    list.innerHTML = `
      <div class="map-art report-map">
        <span class="pin high p1">●</span>
        <span class="pin low p2">●</span>
        <span class="pin medium p3">●</span>
      </div>

      <p class="note">Sample report locations.</p>
    `;
  } else {
    renderReports();
  }
}

/* CLEANER TICKETS */

function renderTickets() {
  const list = document.getElementById('ticketList');

  if (!list) return;

  list.innerHTML = state.tickets.map(ticket => `
    <button
      class="ticket-card"
      onclick="openTicket('${ticket.id}')"
    >

      <span>
        <b>Ticket ${ticket.id}</b>
        <small>${ticket.desc}</small>
        <small>${ticket.distance} | ${ticket.status}</small>
      </span>

      <span class="ticket-priority ${ticket.priority.toLowerCase()}">
        ${ticket.priority}
      </span>

    </button>
  `).join('');
}

function openTicket(id) {
  state.currentTicket = id;

  const ticket = state.tickets.find(item => item.id === id);

  if (!ticket) return;

  document.getElementById('ticketPanelTitle').textContent =
    `Ticket ${ticket.id}`;

  document.getElementById('ticketTrash').textContent =
    ticket.trash;

  document.getElementById('ticketSize').textContent =
    ticket.size;

  document.getElementById('ticketPriority').textContent =
    ticket.priority;

  document.getElementById('ticketCount').textContent =
    `${ticket.count} merged`;

  show('ticketDetails');
}

function acceptTicket() {
  const ticket = state.tickets.find(
    item => item.id === state.currentTicket
  );

  if (ticket) {
    ticket.status = 'Assigned';
  }

  renderTickets();

  toast('Ticket accepted (demo).');
}

function startWork() {
  state.afterPhoto = '';

  const input = document.getElementById('afterPhotoInput');

  if (input) input.value = '';

  const preview = document.getElementById('afterPhotoPreview');

  if (preview) preview.hidden = true;

  show('afterPhoto');
}

/* AI VERIFICATION DEMO */

function verifyAfter() {
  if (!state.afterPhoto) {
    toast('Please select an after-photo first.');
    return;
  }

  show('aiChecking');

  setTimeout(() => {
    state.aiAttempt++;

    show(
      state.aiAttempt % 2 === 1
        ? 'ticketReturned'
        : 'ticketClosed'
    );

  }, 1700);
}

/* MAP COORDINATES */

function copyCoordinates() {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(GPS)
      .then(() => toast('Coordinates copied.'))
      .catch(() => toast(GPS));
  } else {
    toast(GPS);
  }
}

/* INITIALISE */

function init() {
  renderShell();

  handleFile(
    'reportPhotoInput',
    'reportPhotoPreview',
    'report'
  );

  handleFile(
    'afterPhotoInput',
    'afterPhotoPreview',
    'after'
  );
}

init();