// AutoResQ App Controller & Interactions

// Initialize Lenis Smooth Scroll
const lenis = (typeof Lenis !== 'undefined') ? new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
}) : null;

if (lenis) {
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// Global state
let currentScreen = 'landing';
let currentDoctorMode = 'photo';
let chatHistory = [
  { sender: 'ai', text: 'Hello! I am your AutoResQ AI Doctor. I have live access to your vehicle\'s telemetry stream. How can I assist you with your vehicle\'s performance today?' },
  { sender: 'user', text: 'My bike is not starting.' },
  { sender: 'ai', text: 'Is the headlight turning on?', tag: 'Telemetry Check Initiated' },
  { sender: 'user', text: 'Yes, but the light is very dim and I hear a clicking noise.' },
  { sender: 'ai', text: 'Possible battery failure detected.', tag: 'Confidence: 87%' }
];
let activeMechanic = null;
let activeTrack = null;
let telemetryTimer = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  showScreen('login');
});

// ------------------- LOGIN SCREEN CONTROLLER -------------------
function handleLogin() {
  const email = document.getElementById('signin-email');
  const password = document.getElementById('signin-password');

  if (!email || !password) return;

  if (!email.value.trim()) {
    shakeInput(email); return;
  }
  if (!password.value.trim()) {
    shakeInput(password); return;
  }

  const btn = document.querySelector('.login-submit-btn');
  if (btn) {
    btn.textContent = 'Authenticating...';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  }

  setTimeout(() => {
    showScreen('landing');
  }, 1200);
}

function handleSignUp() {
  const fname = document.getElementById('signup-fname');
  const email = document.getElementById('signup-email');
  const password = document.getElementById('signup-password');
  const terms = document.getElementById('agree-terms');

  if (!fname || !email || !password) return;

  if (!fname.value.trim()) { shakeInput(fname); return; }
  if (!email.value.trim()) { shakeInput(email); return; }
  if (!password.value || password.value.length < 8) { shakeInput(password); return; }
  if (terms && !terms.checked) {
    terms.closest('.checkbox-label').style.color = 'var(--accent-red)';
    setTimeout(() => { terms.closest('.checkbox-label').style.color = ''; }, 1500);
    return;
  }

  const btn = document.querySelector('.login-submit-btn');
  if (btn) {
    btn.textContent = 'Creating Account...';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  }

  setTimeout(() => {
    showScreen('landing');
  }, 1400);
}

function switchAuthTab(tab) {
  const signinForm = document.getElementById('form-signin');
  const signupForm = document.getElementById('form-signup');
  const tabSignin = document.getElementById('tab-signin');
  const tabSignup = document.getElementById('tab-signup');

  if (!signinForm || !signupForm) return;

  if (tab === 'signin') {
    signinForm.style.display = 'block';
    signupForm.style.display = 'none';
    tabSignin.classList.add('active');
    tabSignup.classList.remove('active');
  } else {
    signinForm.style.display = 'none';
    signupForm.style.display = 'block';
    tabSignup.classList.add('active');
    tabSignin.classList.remove('active');
  }
}

function togglePwdVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

function handleSocialLogin(provider) {
  const btn = event.currentTarget;
  btn.textContent = `Connecting to ${provider}...`;
  btn.disabled = true;
  setTimeout(() => {
    showScreen('landing');
  }, 1000);
}

function shakeInput(el) {
  el.style.borderColor = 'var(--accent-red)';
  el.style.animation = 'shakeInput 0.4s ease';
  el.focus();
  setTimeout(() => {
    el.style.borderColor = '';
    el.style.animation = '';
  }, 1500);
}


// Routing Engine
function showScreen(screenId) {
  // Clear any active polling timers
  if (telemetryTimer) {
    clearInterval(telemetryTimer);
    telemetryTimer = null;
  }

  currentScreen = screenId;
  const appContainer = document.getElementById('app');
  
  if (screenId === 'landing' || screenId === 'login') {
    appContainer.innerHTML = `
      <div class="main-wrapper full-width">
        ${window.AutoResQScreens[screenId]}
      </div>
    `;
    init3DParallax();
  } else {
    appContainer.innerHTML = `
      <!-- Sidebar Navigation -->
      <aside class="app-sidebar" id="sidebar">
        <div class="sidebar-logo" onclick="showScreen('landing')">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" style="vertical-align: middle;">
            <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="url(#sideLogoGrad)" stroke="#00E5FF" stroke-width="1.5"/>
            <circle cx="14" cy="14" r="3" fill="#00E5FF"/>
            <defs>
              <linearGradient id="sideLogoGrad" x1="2" y1="2" x2="26" y2="26">
                <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#0080FF" stop-opacity="0.1"/>
              </linearGradient>
            </defs>
          </svg>
          <span>AutoResQ <span class="highlight">AI</span></span>
        </div>

        <nav class="sidebar-menu">
          <div class="menu-category">Main Console</div>
          <a class="menu-item ${screenId === 'dashboard' ? 'active' : ''}" onclick="showScreen('dashboard')">
            <span class="sb-icon">⚡</span> Dashboard
          </a>
          <a class="menu-item ${screenId === 'ai-doctor' ? 'active' : ''}" onclick="showScreen('ai-doctor')">
            <span class="sb-icon">🔬</span> AI Doctor
          </a>
          <a class="menu-item ${screenId === 'chat' ? 'active' : ''}" onclick="showScreen('chat')">
            <span class="sb-icon">💬</span> AI Chat
          </a>
          <a class="menu-item ${screenId === 'analytics' ? 'active' : ''}" onclick="showScreen('analytics')">
            <span class="sb-icon">📊</span> Analytics
          </a>

          <div class="menu-category">Vehicle Diagnostics</div>
          <a class="menu-item ${screenId === 'twin' ? 'active' : ''}" onclick="showScreen('twin')">
            <span class="sb-icon">🚗</span> Digital Twin
          </a>
          <a class="menu-item ${screenId === 'maintenance' ? 'active' : ''}" onclick="showScreen('maintenance')">
            <span class="sb-icon">🔧</span> Maintenance
          </a>
          <a class="menu-item ${screenId === 'safety' ? 'active' : ''}" onclick="showScreen('safety')">
            <span class="sb-icon">🛡️</span> Safety Score
          </a>
          <a class="menu-item ${screenId === 'ev' ? 'active' : ''}" onclick="showScreen('ev')">
            <span class="sb-icon">🔋</span> EV Assist
          </a>

          <div class="menu-category">Safety & Rescue</div>
          <a class="menu-item sos-item ${screenId === 'sos' ? 'active' : ''}" onclick="showScreen('sos')">
            <span class="sb-icon">🚨</span> SOS Emergency
          </a>
          <a class="menu-item ${screenId === 'mechanic' ? 'active' : ''}" onclick="showScreen('mechanic')">
            <span class="sb-icon">🔩</span> Find Mechanic
          </a>
          <a class="menu-item ${screenId === 'tracking' ? 'active' : ''}" onclick="showScreen('tracking')">
            <span class="sb-icon">📍</span> Live Tracking
          </a>
          <a class="menu-item ${screenId === 'night' ? 'active' : ''}" onclick="showScreen('night')">
            <span class="sb-icon">🌙</span> Night Safety
          </a>
        </nav>

        <div class="sidebar-user" onclick="showScreen('profile')">
          <div class="user-avatar">AS</div>
          <div class="user-info">
            <div class="user-name">Aryan Sharma</div>
            <div class="user-role">Premium Active ✦</div>
          </div>
        </div>
      </aside>

      <!-- Main Layout Wrapper -->
      <div class="main-wrapper">
        <!-- Top App Header -->
        <header class="app-header">
          <div class="header-title">
            <button class="sidebar-toggle" onclick="toggleSidebar()">☰</button>
            <span id="page-title-label">${getPageTitle(screenId)}</span>
          </div>
          <div class="header-actions">
            <button class="btn btn-secondary" onclick="showScreen('night')" style="padding: 10px 18px; font-size:12px;">🌙 Night Mode</button>
            <button class="btn btn-sos" onclick="showScreen('sos')" style="padding: 10px 18px; font-size:12px;">🚨 SOS Emergency</button>
          </div>
        </header>

        <!-- Main Screen Body Content -->
        <main class="screen">
          ${window.AutoResQScreens[screenId]}
        </main>
      </div>
    `;

    initScreenControllers(screenId);
    init3DParallax();
  }
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.classList.toggle('mobile-open');
  }
}

function getPageTitle(screenId) {
  const titles = {
    dashboard: '⚡ Telemetry Control Center',
    'ai-doctor': '🔬 AI Vehicle Doctor Diagnostics',
    chat: '💬 AI Core Diagnostic Assistant',
    sos: '🚨 Emergency Dispatch SOS',
    mechanic: '🔩 Smart Mechanic Marketplace',
    tracking: '📍 Live Dispatch Tracker',
    twin: '🚗 Vehicle Digital Twin Matrix',
    maintenance: '🔧 Predictive Maintenance Planner',
    safety: '🛡️ Safety Credits & Score Card',
    night: '🌙 Night Road Assist Mode',
    ev: '🔋 EV Intelligence & Charging',
    profile: '👤 Profile & Vehicle Linkages',
    analytics: '📊 Multi-layered Analytics Engine'
  };
  return titles[screenId] || 'AutoResQ AI';
}

function initScreenControllers(screenId) {
  if (screenId === 'dashboard') {
    renderDashboardTelemetryChart();
    animateDashboardCounters();
  } else if (screenId === 'ai-doctor') {
    setupDoctorListeners();
  } else if (screenId === 'chat') {
    renderChatHistory();
  } else if (screenId === 'safety') {
    renderSafetyRadarChart();
  } else if (screenId === 'analytics') {
    renderAnalyticsCharts();
  } else if (screenId === 'tracking') {
    renderTrackingDetails();
  }
}

// ------------------- 2. DASHBOARD CONTROLLER -------------------
function animateDashboardCounters() {
  const scoreVal = document.getElementById('dash-main-score');
  if (!scoreVal) return;
  
  let currentVal = 0;
  const targetVal = 92;
  const interval = setInterval(() => {
    currentVal++;
    scoreVal.textContent = currentVal;
    if (currentVal >= targetVal) {
      clearInterval(interval);
    }
  }, 15);
}

function renderDashboardTelemetryChart() {
  const ctx = document.getElementById('telemetryChart');
  if (!ctx) return;

  const dataPoints = [38, 40, 42, 41, 39, 42, 43];
  const labelPoints = ['12:35', '12:36', '12:37', '12:38', '12:39', '12:40', '12:41'];

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labelPoints,
      datasets: [
        {
          label: 'Inverter Temp (°C)',
          data: dataPoints,
          borderColor: '#00E5FF',
          backgroundColor: 'rgba(0, 229, 255, 0.05)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointBackgroundColor: '#00E5FF'
        },
        {
          label: 'Cell Voltage Integrity (%)',
          data: [98.2, 98.1, 98.2, 98.4, 98.3, 98.2, 98.3],
          borderColor: '#0066FF',
          backgroundColor: 'rgba(0, 102, 255, 0.05)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointBackgroundColor: '#0066FF'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#9EAFCE', font: { family: 'Inter', size: 12 } } }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#9EAFCE' } },
        y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#9EAFCE' } }
      }
    }
  });

  // Simulate real-time streaming data updates
  telemetryTimer = setInterval(() => {
    if (currentScreen !== 'dashboard') {
      clearInterval(telemetryTimer);
      return;
    }
    const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const nextTemp = Math.floor(40 + Math.random() * 6);
    const nextVolt = parseFloat((98.0 + Math.random() * 0.5).toFixed(1));

    chart.data.labels.shift();
    chart.data.labels.push(nextTime);
    chart.data.datasets[0].data.shift();
    chart.data.datasets[0].data.push(nextTemp);
    chart.data.datasets[1].data.shift();
    chart.data.datasets[1].data.push(nextVolt);
    chart.update();
  }, 3000);
}

// ------------------- 3. AI DOCTOR CONTROLLER -------------------
function setupDoctorListeners() {
  const dragZone = document.getElementById('diagnostic-drag-zone');
  const fileInput = document.getElementById('doctor-file-input');
  
  if (dragZone && fileInput) {
    dragZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        simulateDoctorAnalysis(e.target.files[0].name);
      }
    });
  }
}

function setDoctorMode(mode, btn) {
  currentDoctorMode = mode;
  const btns = document.querySelectorAll('.option-select-btn');
  btns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Trigger sound recording simulation if selected
  if (mode === 'sound') {
    const dragZone = document.getElementById('diagnostic-drag-zone');
    if (dragZone) {
      dragZone.innerHTML = `
        <span class="drag-icon">🎙️</span>
        <h3 style="margin-bottom: 8px;">Tap to Record Engine Audio</h3>
        <p style="font-size: 13px; margin-bottom: 16px;">Our algorithm detects piston slap, valve ticks, and belt squeals.</p>
        <button class="btn btn-primary" onclick="startAudioRecordingSim(event)">Record 5s Sample</button>
      `;
    }
  } else {
    const dragZone = document.getElementById('diagnostic-drag-zone');
    if (dragZone) {
      dragZone.innerHTML = `
        <span class="drag-icon">📁</span>
        <h3 style="margin-bottom: 8px;">Drag & Drop File Here</h3>
        <p style="font-size: 13px; margin-bottom: 16px;">Supports PNG, JPEG, WAV, MP3 telemetry feeds (Max size: 30MB)</p>
        <button class="btn btn-secondary">Select File From Device</button>
      `;
    }
  }
}

function startAudioRecordingSim(event) {
  event.stopPropagation();
  const dragZone = document.getElementById('diagnostic-drag-zone');
  if (!dragZone) return;

  dragZone.innerHTML = `
    <span class="drag-icon" style="color: var(--accent-red); animation: pulseOuter 1.5s infinite alternate;">🎙️</span>
    <h3 style="margin-bottom: 8px; color: var(--accent-red);">RECORDING LIVE ENGINE SOUND...</h3>
    <p style="font-size: 13px; margin-bottom: 16px;">Please rev your vehicle engine lightly.</p>
    <div style="width: 100px; height: 4px; background: rgba(255,255,255,0.1); margin: 0 auto; border-radius: 2px; overflow: hidden;">
      <div style="width: 100%; height: 100%; background: var(--accent-red); animation: lineProgress 5s linear forwards;"></div>
    </div>
  `;

  setTimeout(() => {
    simulateDoctorAnalysis('engine_acoustic_log.wav');
  }, 5000);
}

function simulateDoctorAnalysis(filename) {
  const statusTag = document.getElementById('diagnostic-status-tag');
  const placeholder = document.getElementById('ai-diagnostic-placeholder');
  const results = document.getElementById('ai-diagnostic-results-content');
  
  if (!statusTag || !placeholder || !results) return;

  placeholder.style.display = 'none';
  results.style.display = 'none';
  statusTag.textContent = 'NEURAL ANALYZING...';
  statusTag.style.background = 'rgba(255, 214, 10, 0.15)';
  statusTag.style.color = '#FFD60A';

  setTimeout(() => {
    statusTag.textContent = 'ANALYSIS COMPLETE';
    statusTag.style.background = 'rgba(48, 209, 88, 0.15)';
    statusTag.style.color = '#30D158';

    results.style.display = 'block';

    const nameLabel = document.getElementById('predicted-issue-name');
    const descLabel = document.getElementById('predicted-issue-desc');
    const costLabel = document.getElementById('predicted-issue-cost');
    const riskLabel = document.getElementById('predicted-issue-risk');
    const fillBar = document.getElementById('severity-meter-fill');
    const scoreVal = document.getElementById('severity-score-val');

    if (currentDoctorMode === 'photo') {
      nameLabel.textContent = 'Alternator Drive Belt Wear';
      descLabel.textContent = `A subtle alignment issue spotted in visual telemetry from "${filename}". Rib cracks found on secondary pulley guides.`;
      costLabel.textContent = '₹10,000 - ₹15,500';
      riskLabel.textContent = 'Medium / 5k mi';
      fillBar.style.width = '60%';
      scoreVal.textContent = 'MODERATE (60%)';
      scoreVal.style.color = '#FFD60A';
    } else if (currentDoctorMode === 'warning') {
      nameLabel.textContent = 'Low Engine Coolant Temp / Pressure';
      descLabel.textContent = 'Warning indicator points to low coolant loop pressures. Thermostat check recommended immediately.';
      costLabel.textContent = '₹7,500 - ₹11,700';
      riskLabel.textContent = 'Immediate';
      fillBar.style.width = '85%';
      scoreVal.textContent = 'HIGH RISK (85%)';
      scoreVal.style.color = '#FF2D55';
    } else {
      nameLabel.textContent = 'Brake Pad Frictional Degrade';
      descLabel.textContent = 'Acoustic sample shows 2100Hz brake rotor squeal during low speed deceleration cycles.';
      costLabel.textContent = '₹18,400 - ₹29,200';
      riskLabel.textContent = 'Low / Mid Term';
      fillBar.style.width = '35%';
      scoreVal.textContent = 'LOW RISK (35%)';
      scoreVal.style.color = '#30D158';
    }
  }, 1800);
}

// ------------------- 4. AI CHAT CONTROLLER -------------------
function renderChatHistory() {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  container.innerHTML = chatHistory.map(msg => `
    <div class="chat-bubble ${msg.sender}">
      ${msg.text}
      ${msg.tag ? `<br/><span class="chat-confidence-badge">${msg.tag}</span>` : ''}
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById('chat-user-input');
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  chatHistory.push({ sender: 'user', text });
  input.value = '';
  renderChatHistory();

  // Simulate AI response
  setTimeout(() => {
    let reply = "Checking telemetry matrices. Can you check if the dash warning light is illuminated?";
    let confidence = "Confidence: 91%";

    if (text.toLowerCase().includes('battery')) {
      reply = "Our OBD logs display a 12.1V resting reading on your starter battery, indicating normal aging but low active charge cycles.";
      confidence = "OBD Telemetry Checked";
    } else if (text.toLowerCase().includes('tire') || text.toLowerCase().includes('pressure')) {
      reply = "Tire pressure metrics read 32 PSI front-right, which is within the 10% safety variance limits. No tire repairs predicted.";
      confidence = "Tire Sensors Active";
    } else if (text.toLowerCase().includes('start')) {
      reply = "Since you hear clicking and the light is dim, it strongly points to a starter relay malfunction or battery drop-off.";
      confidence = "87% match probability";
    }

    chatHistory.push({ sender: 'ai', text: reply, tag: confidence });
    renderChatHistory();
  }, 1000);
}

function handleChatKey(event) {
  if (event.key === 'Enter') {
    sendChatMessage();
  }
}

function simulateChatQuestion(question) {
  const input = document.getElementById('chat-user-input');
  if (input) {
    input.value = question;
    sendChatMessage();
  }
}

function resetChat() {
  chatHistory = [
    { sender: 'ai', text: 'Hello! I am your AutoResQ AI Doctor. I have live access to your vehicle\'s telemetry stream. How can I assist you with your vehicle\'s performance today?' }
  ];
  renderChatHistory();
}

// ------------------- 5. EMERGENCY SOS CONTROLLER -------------------
function triggerEmergencySOS() {
  // Play simulated sound/warning
  alert("🚨 Emergency SOS Activated! Routing you to local dispatcher queue and dispatching nearest certified mechanic...");
  showScreen('mechanic');
}

// ------------------- 6. MECHANICS & DISPATCH CONTROLLER -------------------
function dispatchMechanic(name, eta, dist, fee) {
  activeMechanic = { name, eta, dist, fee };
  alert(`Dispatch Match Confirmed with ${name}. Routing tracking link now.`);
  showScreen('tracking');
}

// ------------------- 7. LIVE TRACKING CONTROLLER -------------------
function renderTrackingDetails() {
  if (activeMechanic) {
    const nameEl = document.getElementById('dispatch-name');
    const etaEl = document.getElementById('dispatch-eta');
    const distEl = document.getElementById('dispatch-dist');
    if (nameEl) nameEl.textContent = activeMechanic.name;
    if (etaEl) etaEl.textContent = activeMechanic.eta;
    if (distEl) distEl.textContent = activeMechanic.dist;
  }

  // Animate marker on tracking map
  const marker = document.getElementById('map-mechanic-marker');
  if (marker) {
    let top = 188;
    let left = 320;
    
    const interval = setInterval(() => {
      if (currentScreen !== 'tracking') {
        clearInterval(interval);
        return;
      }
      if (top < 338) top += 2.5;
      if (left < 488) left += 2.8;
      
      marker.style.top = `${top}px`;
      marker.style.left = `${left}px`;
      
      if (top >= 330 && left >= 480) {
        clearInterval(interval);
        const etaEl = document.getElementById('dispatch-eta');
        if (etaEl) etaEl.textContent = 'Arrived';
      }
    }, 1200);
  }
}

// ------------------- 8. DIGITAL TWIN CONTROLLER -------------------
function showTwinSpec(title, status, desc) {
  const titleEl = document.getElementById('twin-spec-title');
  const statusEl = document.getElementById('twin-spec-status');
  const descEl = document.getElementById('twin-spec-desc');
  
  if (titleEl && statusEl && descEl) {
    titleEl.textContent = title;
    statusEl.textContent = `Status: ${status}`;
    statusEl.className = (status === 'Optimal' || status === 'Online' || status === '92%') ? 'text-green' : 'text-cyan';
    descEl.textContent = desc;
  }
}

// ------------------- 10. SAFETY RADAR CONTROLLER -------------------
function renderSafetyRadarChart() {
  const ctx = document.getElementById('safetyRadarChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Vehicle Age', 'Maintenance History', 'Battery Health', 'Brake Condition', 'Tire Wear', 'Sensor Calibration'],
      datasets: [{
        label: 'Safety Profile',
        data: [82, 95, 90, 83, 94, 88],
        borderColor: '#00E5FF',
        backgroundColor: 'rgba(0, 229, 255, 0.15)',
        borderWidth: 2,
        pointBackgroundColor: '#00E5FF'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          pointLabels: { color: '#9EAFCE', font: { family: 'Space Grotesk', size: 10 } },
          ticks: { display: false }
        }
      }
    }
  });
}

// ------------------- 11. NIGHT SAFETY CONTROLLER -------------------
function simulateNightNav(hubType) {
  alert(`Routing high-contrast, safe-lit navigation parameters to the closest ${hubType} station.`);
}

// ------------------- 14. ANALYTICS CONTROLLER -------------------
function renderAnalyticsCharts() {
  const healthCtx = document.getElementById('analyticsHealthChart');
  const riskCtx = document.getElementById('analyticsRiskChart');
  
  if (healthCtx) {
    new Chart(healthCtx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Prediction Precision (%)',
          data: [94.2, 93.8, 95.1, 94.9, 95.8, 96.1],
          backgroundColor: 'rgba(0, 229, 255, 0.4)',
          borderColor: 'var(--accent-cyan)',
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#9EAFCE' } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.01)' }, ticks: { color: '#9EAFCE' } },
          y: { grid: { color: 'rgba(255,255,255,0.01)' }, ticks: { color: '#9EAFCE' } }
        }
      }
    });
  }

  if (riskCtx) {
    new Chart(riskCtx, {
      type: 'line',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [{
          label: 'System Wear & Tear Factor',
          data: [0.12, 0.14, 0.15, 0.12, 0.11, 0.08],
          borderColor: 'var(--accent-red)',
          backgroundColor: 'rgba(255, 45, 85, 0.05)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#9EAFCE' } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.01)' }, ticks: { color: '#9EAFCE' } },
          y: { grid: { color: 'rgba(255,255,255,0.01)' }, ticks: { color: '#9EAFCE' } }
        }
      }
    });
  }
}

// ------------------- 15. 3D HOVER PARALLAX CONTROLLER -------------------
function init3DParallax() {
  const cards = document.querySelectorAll('.glass-card, .feature-card, .quick-nav-card, .vital-card, .testimonial-card');
  cards.forEach(card => {
    // Reset transforms to default
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    card.style.transition = 'transform 0.1s ease';
    card.style.transformStyle = 'preserve-3d';

    const inner = card.querySelector('.feature-icon-wrap, .vital-circle-container, .score-dial-wrap, .sos-button-glow-ring, img, svg, h3, h2');
    if (inner) {
      inner.style.transition = 'transform 0.1s ease';
      inner.style.transform = 'translate3d(0,0,0)';
    }

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const px = (x / rect.width) - 0.5; // -0.5 to 0.5
      const py = (y / rect.height) - 0.5; // -0.5 to 0.5
      
      const maxRotX = 12; // Max rotation X degrees
      const maxRotY = 12; // Max rotation Y degrees
      
      card.style.transform = `perspective(1000px) rotateX(${-py * maxRotX}deg) rotateY(${px * maxRotY}deg) translateY(-5px)`;
      
      if (inner) {
        inner.style.transform = `translate3d(${px * 20}px, ${py * 20}px, 30px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      
      if (inner) {
        inner.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        inner.style.transform = 'translate3d(0, 0, 0)';
      }
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
      if (inner) {
        inner.style.transition = 'transform 0.1s ease';
      }
    });
  });
}

