// === Firebase Configuration ===
const firebaseConfig = {
  apiKey: "AIzaSyDokhWXLtnvx18nb8wPF8L1BbVD_DG4wlQ",
  authDomain: "ultrasonic-c1db6.firebaseapp.com",
  databaseURL: "https://ultrasonic-c1db6-default-rtdb.firebaseio.com",
  projectId: "ultrasonic-c1db6",
  storageBucket: "ultrasonic-c1db6.appspot.com",
  messagingSenderId: "5416318045",
  appId: "1:5416318045:web:757ff08515faae2f1649b4"
};

firebase.initializeApp(firebaseConfig);

// === Firebase References ===
const database = firebase.database();
const refs = {
  turbidity: database.ref("turbidity"),
  ph: database.ref("ph"),
  tds: database.ref("tds"),
  ultrasonic: database.ref("ultrasonic"),
  temperature: database.ref("temperature"),
  pumps: database.ref("pumps"),
  feeder: database.ref("feeder")
};

// === Audio Configuration ===
const audioMap = {
  temperature: './sounds/temp_alert.mp3',
  ph: './sounds/ph_drop.mp3',
  tds: './sounds/tds_beep.mp3',
  ultrasonic: './sounds/ultra_alarm.mp3',
  turbidity: './sounds/turbidity_alert.mp3'
};

// === State Management ===
let previousStates = {
  turbidity: null,
  ph: null,
  tds: null,
  temperature: null,
  ultrasonic: null
};

// Define which statuses should trigger alarms (only problematic ones)
const alarmTriggers = {
  turbidity: ['dirty'],
  ph: ['acidic', 'alkaline'],
  tds: ['low', 'high'],
  temperature: ['cold', 'hot'],
  ultrasonic: ['warning', 'critical', 'overflow', 'low']
};

// === Utility Functions ===
const getCurrentTime = () => new Date().toLocaleTimeString();

function updateChart(chart, value) {
  if (!chart) return;
  const currentTime = getCurrentTime();
  const maxDataPoints = 5;
  
  if (chart.data.labels.length >= maxDataPoints) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  
  chart.data.labels.push(currentTime);
  chart.data.datasets[0].data.push(value);
  chart.update();
}

const updateElement = (id, content, isHtml = false) => {
  const element = document.getElementById(id);
  if (element) {
    element[isHtml ? 'innerHTML' : 'textContent'] = content;
  }
};

function playAlert(sensorType, status) {
  // Only play alert if status is in alarm triggers and different from previous
  if (alarmTriggers[sensorType]?.includes(status.toLowerCase()) && 
      status !== previousStates[sensorType]) {
    
    const audioSrc = audioMap[sensorType];
    if (audioSrc) {
      const audio = new Audio(audioSrc);
      audio.play().catch(e => console.log(`Audio play failed for ${sensorType}:`, e));
    }
  }
}

// === Status Icon Mapping ===
const statusIcons = {
  clean: '<i class="bi bi-check-circle-fill text-success"></i>',
  dirty: '<i class="bi bi-x-circle-fill text-danger"></i>',
  neutral: '<i class="bi bi-check-circle-fill text-success"></i>',
  acidic: '<i class="bi bi-droplet-fill text-info"></i>',
  alkaline: '<i class="bi bi-droplet-half text-warning"></i>',
  normal: '<i class="bi bi-check-circle-fill text-success"></i>',
  low: '<i class="bi bi-arrow-down-circle-fill text-info"></i>',
  high: '<i class="bi bi-arrow-up-circle-fill text-danger"></i>',
  full: '<i class="bi bi-check-circle-fill text-success"></i>',
  warning: '<i class="bi bi-exclamation-triangle-fill text-warning"></i>',
  critical: '<i class="bi bi-exclamation-octagon-fill text-danger"></i>',
  overflow: '<i class="bi bi-exclamation-diamond-fill text-danger"></i>',
  cold: '<i class="bi bi-thermometer-snow text-info"></i>',
  optimal: '<i class="bi bi-thermometer-half text-success"></i>',
  hot: '<i class="bi bi-thermometer-sun text-danger"></i>',
  unknown: '<i class="bi bi-question-circle text-secondary"></i>'
};

// === Control Functions ===
function togglePump(pumpKey) {
  const toggleElement = document.getElementById(`${pumpKey}Toggle`);
  if (toggleElement) {
    refs.pumps.child(pumpKey).set(toggleElement.checked);
  }
}

function toggleFeeder() {
  const toggleElement = document.getElementById("feederToggle");
  if (toggleElement) {
    const isActive = toggleElement.checked;
    refs.feeder.set(isActive);
    updateFeederLabel(isActive);
  }
}

const updateFeederLabel = (isActive) => {
  updateElement("feeder-label", isActive ? "Deactivate Feeder" : "Activate Feeder");
};

// === Firebase Listeners ===
refs.pumps.on("value", snapshot => {
  const data = snapshot.val() || {};
  const pumpInToggle = document.getElementById("pumpInToggle");
  const pumpOutToggle = document.getElementById("pumpOutToggle");
  
  if (pumpInToggle) pumpInToggle.checked = !!data.pumpIn;
  if (pumpOutToggle) pumpOutToggle.checked = !!data.pumpOut;
});

refs.feeder.on("value", snapshot => {
  const toggleElement = document.getElementById("feederToggle");
  if (toggleElement) {
    const value = !!snapshot.val();
    toggleElement.checked = value;
    updateFeederLabel(value);
  }
});

// Turbidity Listener
refs.turbidity.on("value", snapshot => {
  const data = snapshot.val();
  if (!data) return;
  
  const value = parseFloat(data.value || 0);
  const status = data.status || "Unknown";
  const statusLower = status.toLowerCase();
  const isClean = statusLower.includes("clean");
  const finalStatus = isClean ? "clean" : "dirty";
  const icon = isClean ? statusIcons.clean : statusIcons.dirty;
  
  updateElement("value", value.toFixed(2));
  updateElement("status-text", status);
  updateElement("status-icon", icon, true);
  updateElement("timestamp", getCurrentTime());
  
  updateChart(window.turbidityChart, value);
  
  // Smart alarm: only when changing TO a problematic state
  if (finalStatus !== previousStates.turbidity) {
    playAlert('turbidity', finalStatus);
    previousStates.turbidity = finalStatus;
  }
});

// pH Listener
refs.ph.on("value", snapshot => {
  const data = snapshot.val();
  if (!data) return;
  
  const value = parseFloat(data.value || 0);
  let status, icon;
  
  if (value < 6.5) {
    status = "Acidic";
    icon = statusIcons.acidic;
  } else if (value > 8.5) {
    status = "Alkaline";
    icon = statusIcons.alkaline;
  } else {
    status = "Neutral";
    icon = statusIcons.neutral;
  }
  
  updateElement("ph-value", value.toFixed(2));
  updateElement("ph-status-text", status);
  updateElement("ph-status-icon", icon, true);
  updateElement("ph-timestamp", getCurrentTime());
  
  if (status !== previousStates.ph) {
    playAlert('ph', status);
    previousStates.ph = status;
  }
});

// TDS Listener
refs.tds.on("value", snapshot => {
  const data = snapshot.val();
  if (!data) return;
  
  const value = parseFloat(data.value || 0);
  let status, icon;
  
  if (value < 1000) {
    status = "Low";
    icon = statusIcons.low;
  } else if (value > 3000) {
    status = "High";  
    icon = statusIcons.high;
  } else {
    status = "Normal";
    icon = statusIcons.normal;
  }
  
  updateElement("tds-value", value.toFixed(2));
  updateElement("tds-status-text", status);
  updateElement("tds-status-icon", icon, true);
  updateElement("tds-timestamp", getCurrentTime());
  
  updateChart(window.tdsChart, value);
  
  if (status !== previousStates.tds) {
    playAlert('tds', status);
    previousStates.tds = status;
  }
});

// Ultrasonic Listener
refs.ultrasonic.on("value", snapshot => {
  const data = snapshot.val();
  if (!data) return;
  
  const distance = parseFloat(data.distance || 0);
  let status, icon;
  
  if (distance > 11.5) {
    status = "Overflow";
    icon = statusIcons.overflow;  
  } else if (distance >= 8) {
    status = "Full";
    icon = statusIcons.full;
  } else if (distance >= 6) {
    status = "Warning";
    icon = statusIcons.warning;
  } else if (distance >= 0) {
    status = "Low";
    icon = statusIcons.low;
  } else {
    status = "Critical";
    icon = statusIcons.critical;
  }
  
  updateElement("ultrasonic-value", `${distance.toFixed(2)} cm`);
  updateElement("ultrasonic-status-text", status);
  updateElement("ultrasonic-status-icon", icon, true);
  updateElement("ultrasonic-timestamp", getCurrentTime());
  
  if (status !== previousStates.ultrasonic) {
    playAlert('ultrasonic', status);
    previousStates.ultrasonic = status;
  }
});

// Temperature Listener  
refs.temperature.on("value", snapshot => {
  const data = snapshot.val();
  if (!data) return;
  
  const value = parseFloat(data.value || 0);
  let status, icon;
  
  if (value < 20) {
    status = "Cold";
    icon = statusIcons.cold;
  } else if (value <= 30) {
    status = "Optimal";
    icon = statusIcons.optimal;
  } else {
    status = "Hot";
    icon = statusIcons.hot;
  }
  
  updateElement("temperature-value", `${value.toFixed(2)} °C`);
  updateElement("temperature-status-text", status);
  updateElement("temperature-status-icon", icon, true);
  updateElement("temperature-timestamp", getCurrentTime());
  
  updateChart(window.temperatureChart, value);
  
  if (status !== previousStates.temperature) {
    playAlert('temperature', status);
    previousStates.temperature = status;
  }
});

// === Chart Configuration ===
const chartOptions = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: { x: { display: false }, y: { beginAtZero: true } }
};

const createChart = (elementId, label, borderColor, backgroundColor) => {
  const ctx = document.getElementById(elementId);
  return ctx ? new Chart(ctx.getContext("2d"), {
    type: "line",
    data: {
      labels: [],
      datasets: [{
        label,
        data: [],
        borderColor,
        backgroundColor,
        fill: true,
        tension: 0.3
      }]
    },
    options: chartOptions
  }) : null;
};

// Initialize Charts
const turbidityChart = createChart("turbidityChart", "NTU", "#00f6ff", "rgba(0, 246, 255, 0.2)");
const phChart = createChart("phChart", "pH", "#ff00c8", "rgba(255, 0, 200, 0.2)");
const tdsChart = createChart("tdsChart", "ppm", "#ffbf00", "rgba(255, 191, 0, 0.2)");
const temperatureChart = createChart("temperatureChart", "°C", "#ff5733", "rgba(255, 87, 51, 0.2)");

// === Navigation Functions ===
const goToDashboard = () => window.location.href = "dashboard.html";
const logout = () => {
  // Clear both the pond and the login session
  localStorage.removeItem("activePond");
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";  
};
const enterPond = (pondName) => {
  localStorage.setItem("activePond", pondName);
  // Ensure we are logged in before entering the pond page
  localStorage.setItem("isLoggedIn", "true");
  window.location.href = "mobile.html";
};

// Make charts globally available
Object.assign(window, { turbidityChart, phChart, tdsChart, temperatureChart });

// === New Login Check Function ===
const checkLoginStatus = () => {
    // We don't want to run this check on the login page itself
    if (window.location.pathname.endsWith('index.html')) {
        return;
    }

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
        window.location.href = "index.html";
    }
};

document.addEventListener('DOMContentLoaded', () => {
  console.log('Firebase Water Monitoring System initialized');
  checkLoginStatus(); // Run the login check when the app loads
});