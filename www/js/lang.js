let currentLang = 'en';

const translations = {
  en: {
    loginTitle: '<i class="bi bi-shield-lock"></i> SLU Fish Pond Control Room Entrance',
    username: "Username",
    password: "Password",
    login: "Login",
    error: '<i class="bi bi-x-circle"></i> Invalid credentials. Access denied.',
    turbidityTitle: '<i class="bi bi-water"></i> Pond Turbidity',
    phTitle: '<i class="bi bi-thermometer-half"></i> Pond pH',
    tdsTitle: '<i class="bi bi-droplet"></i> Pond TDS',
    temperatureTitle: '<i class="bi bi-thermometer"></i> Pond Temperature',
    signal: "Signal",
    updated: "Updated",
    status: "Status",
    welcome: "Welcome to SLU Smart Fish Pond",
    pumpTitle: "Pump Controller",
    pumpIn: "Pump In",
    pumpOut: "Pump Out",
    ultrasonicTitle: '<i class="bi bi-rulers"></i> Water Depth',
    ultraStatusOverflow: "Sensor in danger: water too high",
    ultraStatusFull: "Everything fine",
    ultraStatusWarn: "Careful: water reducing",
    ultraStatusLow: "Lives in danger",
    ultraStatusCritical: "Emergency level!",
    feederTitle: "Feeder Control",
    feederLabel: "Activate Feeder",
    waterDepthTitle: "Water Depth",
    pondTemperatureTitle: "Pond Temperature",
    pondPhTitle: "Pond pH",
    pondTurbidityTitle: "Pond Turbidity",
    pondTdsTitle: "Pond TDS",
    backToDashboard: "Back to Dashboard",
    // Dashboard specific translations
    choosePond: '<i class="bi bi-globe"></i> Choose Your Fish Pond',
    online: "Online",
    offline: "Offline",
    updatedTime: "Updated:"
  },

  ha: {
    loginTitle: '<i class="bi bi-shield-lock"></i> Mashigar Dakin Kulawar Tafkin Kifin SLU',
    username: "Inkiyar Mai Kula",
    password: "Kalmar Sirri",
    login: "Shiga",
    error: '<i class="bi bi-x-circle"></i> Akwai Kuskure A Bayanan Da Ka Shigar.',
    turbidityTitle: '<i class="bi bi-water"></i> Kazantar Ruwa',
    phTitle: '<i class="bi bi-thermometer-half"></i> Ma\'aunin pH',
    tdsTitle: '<i class="bi bi-droplet"></i> Ma\'aunin TDS',
    temperatureTitle: '<i class="bi bi-thermometer"></i> Zafin Ruwa',
    signal: "Sakamako",
    updated: "Sabuntawa",
    status: "Matsayi",
    welcome: "Barka Da Zuwa Dakin Kulawar Tafkin Kifin SLU",
    pumpTitle: "Na'urar Pampo",
    pumpIn: "Shigar da Ruwa",
    pumpOut: "Fitar da Ruwa",
    ultrasonicTitle: '<i class="bi bi-rulers"></i> Zurfin Ruwa',
    ultraStatusOverflow: "Sensor na cikin hadari: ruwa ya yi yawa",
    ultraStatusFull: "Komai lafiya",
    ultraStatusWarn: "Hankali: ruwa na raguwa",
    ultraStatusLow: "Rayuka a hadari",
    ultraStatusCritical: "Matakin gaggawa!",
    feederTitle: "Kulawar Ciyarwa",
    feederLabel: "Kunna Na'urar Ciyarwa",
    waterDepthTitle: "Zurfin Ruwa",
    pondTemperatureTitle: "Zafin Tafki",
    pondPhTitle: "Ma'aunin pH na Tafki",
    pondTurbidityTitle: "Kazantar Ruwan Tafki",
    pondTdsTitle: "Ma'aunin TDS na Tafki",
    backToDashboard: "Koma Dashboard",
    // Dashboard specific translations
    choosePond: '<i class="bi bi-globe"></i> Zabar Tafkin Kifi Naka',
    online: "Kunna",
    offline: "Kashe",
    updatedTime: "Sabuntawa:"
  },

  yo: {
    loginTitle: '<i class="bi bi-shield-lock"></i> Iwọle si Yara Iṣakoso Adagun Eja SLU',
    username: "Orukọ Olumulo",
    password: "Ọrọ Ikọkọ",
    login: "Wọle",
    error: '<i class="bi bi-x-circle"></i> Awọn iwe-ẹri ko tọ. A ko gba iwọle.',
    turbidityTitle: '<i class="bi bi-water"></i> Siko Omi Adagun',
    phTitle: '<i class="bi bi-thermometer-half"></i> Iwọn pH Adagun',
    tdsTitle: '<i class="bi bi-droplet"></i> Iwọn TDS Adagun',
    temperatureTitle: '<i class="bi bi-thermometer"></i> Iwọn Otutu Omi',
    signal: "Ifihan",
    updated: "Ti Sọtun",
    status: "Ipo",
    welcome: "Kaabo si Adagun Eja Ọlọgbọn SLU",
    pumpTitle: "Ẹrọ Iṣakoso Fampu",
    pumpIn: "Fampu Wọle",
    pumpOut: "Fampu Jade",
    ultrasonicTitle: '<i class="bi bi-rulers"></i> Ijinle Omi',
    ultraStatusOverflow: "Sensor wa ninu ewu: omi ti pọ ju",
    ultraStatusFull: "Ohun gbogbo dara",
    ultraStatusWarn: "Ṣọra: omi n din ku",
    ultraStatusLow: "Awọn ẹmi wa ninu ewu",
    ultraStatusCritical: "Ipele pajawiri!",
    feederTitle: "Iṣakoso Ifunni",
    feederLabel: "Mu Ẹrọ Ifunni Ṣiṣẹ",
    waterDepthTitle: "Ijinle Omi",
    pondTemperatureTitle: "Iwọn Otutu Adagun",
    pondPhTitle: "Iwọn pH Adagun",
    pondTurbidityTitle: "Siko Omi Adagun",
    pondTdsTitle: "Iwọn TDS Adagun",
    backToDashboard: "Pada si Dashboard",
    // Dashboard specific translations
    choosePond: '<i class="bi bi-globe"></i> Yan Adagun Eja Rẹ',
    online: "Ṣiṣẹ",
    offline: "Ko Ṣiṣẹ",
    updatedTime: "Ti Sọtun:"
  },

  ig: {
    loginTitle: '<i class="bi bi-shield-lock"></i> Ọnụ Ụzọ Ụlọ Nchịkwa Ọdọ Azụ SLU',
    username: "Aha Onye Ọrụ",
    password: "Okwu Nzuzo",
    login: "Banye",
    error: '<i class="bi bi-x-circle"></i> Nkwado adịghị mma. Anabataghị mbata.',
    turbidityTitle: '<i class="bi bi-water"></i> Nsí Mmiri Ọdọ',
    phTitle: '<i class="bi bi-thermometer-half"></i> Ọnụọgụgụ pH Ọdọ',
    tdsTitle: '<i class="bi bi-droplet"></i> Ọnụọgụgụ TDS Ọdọ',
    temperatureTitle: '<i class="bi bi-thermometer"></i> Okpomọkụ Mmiri',
    signal: "Mgbama",
    updated: "Emelitela",
    status: "Ọnọdụ",
    welcome: "Nnọọ na Ọdọ Azụ Amamihe SLU",
    pumpTitle: "Ihe Nchịkwa Mpọmpi",
    pumpIn: "Mpọmpi Mbata",
    pumpOut: "Mpọmpi Mpụta",
    ultrasonicTitle: '<i class="bi bi-rulers"></i> Omimi Mmiri',
    ultraStatusOverflow: "Sensor nọ n'ihe egwu: mmiri dị elu nke ukwuu",
    ultraStatusFull: "Ihe niile dị mma",
    ultraStatusWarn: "Kpachara anya: mmiri na-ebelata",
    ultraStatusLow: "Ndụ nọ n'ihe egwu",
    ultraStatusCritical: "Ọkwa mberede!",
    feederTitle: "Nchịkwa Nri",
    feederLabel: "Kwuo Ihe Nri",
    waterDepthTitle: "Omimi Mmiri",
    pondTemperatureTitle: "Okpomọkụ Ọdọ",
    pondPhTitle: "Ọnụọgụgụ pH Ọdọ",
    pondTurbidityTitle: "Nsí Mmiri Ọdọ",
    pondTdsTitle: "Ọnụọgụgụ TDS Ọdọ",
    backToDashboard: "Laghachi na Dashboard",
    // Dashboard specific translations
    choosePond: '<i class="bi bi-globe"></i> Họrọ Ọdọ Azụ Gị',
    online: "Na-arụ Ọrụ",
    offline: "Anaghị Arụ Ọrụ",
    updatedTime: "Emelitela:"
  }
};

const elementMappings = {
  'login-title': 'loginTitle',
  'username': { key: 'username', placeholder: true },
  'password': { key: 'password', placeholder: true },
  'login-button': 'login',
  'header-welcome': 'welcome',
  'turbidity-title': 'turbidityTitle',
  'ph-title': 'phTitle',
  'tds-title': 'tdsTitle',
  'temperature-title': 'temperatureTitle',
  'label-pumpin': 'pumpIn',
  'label-pumpout': 'pumpOut',
  'pump-title': 'pumpTitle',
  'ultrasonic-title': 'ultrasonicTitle',
  'feeder-label': 'feederLabel'
};

const mobileSectionTitles = {
  'pump-title': 'pumpTitle',
  'ultrasonic-title': 'waterDepthTitle', 
  'temperature-title': 'pondTemperatureTitle',
  'ph-title': 'pondPhTitle',
  'turbidity-title': 'pondTurbidityTitle',
  'tds-title': 'pondTdsTitle'
};

const labelElements = [
  { ids: ['label-signal', 'label-signal-2', 'label-signal-3'], key: 'signal' },
  { ids: ['label-updated', 'label-updated-2', 'label-updated-3', 'label-updated-4'], key: 'updated' },
  { ids: ['label-status', 'label-status-2', 'label-status-3', 'label-status-4'], key: 'status' }
];

function toggleLanguage() {
  const languages = ['en', 'ha', 'yo', 'ig'];
  const currentIndex = languages.indexOf(currentLang);
  const nextIndex = (currentIndex + 1) % languages.length;
  currentLang = languages[nextIndex];
  
  const langDisplayNames = { 'en': 'EN', 'ha': 'HA', 'yo': 'YO', 'ig': 'IG' };
  document.getElementById('lang-label').textContent = langDisplayNames[currentLang];
  
  const t = translations[currentLang];
  
  // Update mapped elements
  Object.entries(elementMappings).forEach(([id, config]) => {
    if (typeof config === 'string') {
      updateText(id, t[config]);
    } else {
      updateText(id, t[config.key], config.placeholder);
    }
  });
  
  // Update mobile section titles
  Object.entries(mobileSectionTitles).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el && t[key]) {
      el.textContent = t[key];
    }
  });
  
  // Update repeated label elements
  labelElements.forEach(({ ids, key }) => {
    ids.forEach(id => updateText(id, t[key]));
  });
  
  // Handle dashboard specific translations
  updateDashboardTranslations(t);
  
  // Handle feeder section title
  const feederSections = document.querySelectorAll('.container .section-header h1');
  feederSections.forEach(title => {
    if (['Feeder Control', 'Kulawar Ciyarwa', 'Iṣakoso Ifunni', 'Nchịkwa Nri'].includes(title.textContent.trim())) {
      title.textContent = t.feederTitle;
    }
  });
  
  // Update "Back to Dashboard" button
  const backButton = document.querySelector('button[onclick="goToDashboard()"]');
  if (backButton) {
    backButton.innerHTML = `<i class="bi bi-arrow-left"></i> ${t.backToDashboard}`;
  }
  
  // Clear login error
  updateText("login-error", "");
}

function updateDashboardTranslations(t) {
  // Update main dashboard title
  const dashboardTitle = document.querySelector('.section-header h1');
  if (dashboardTitle && dashboardTitle.innerHTML.includes('bi-globe')) {
    dashboardTitle.innerHTML = t.choosePond;
  }
  
  // Update all pond tiles with current status translations
  document.querySelectorAll('.pond-tile').forEach(tile => {
    const statusRow = tile.querySelector('.status-row');
    if (statusRow) {
      const statusText = statusRow.querySelector('span');
      if (statusText) {
        const currentText = statusText.innerHTML;
        if (currentText.includes('Online') || currentText.includes('Kunna') || 
            currentText.includes('Ṣiṣẹ') || currentText.includes('Na-arụ Ọrụ')) {
          statusText.innerHTML = currentText.replace(/(Online|Kunna|Ṣiṣẹ|Na-arụ Ọrụ)/, t.online);
        } else if (currentText.includes('Offline') || currentText.includes('Kashe') || 
                   currentText.includes('Ko Ṣiṣẹ') || currentText.includes('Anaghị Arụ Ọrụ')) {
          statusText.innerHTML = currentText.replace(/(Offline|Kashe|Ko Ṣiṣẹ|Anaghị Arụ Ọrụ)/, t.offline);
        }
      }
    }
    
    // Update status buttons
    const onlineBtn = tile.querySelector('.status-button.online');
    const offlineBtn = tile.querySelector('.status-button.offline');
    if (onlineBtn) onlineBtn.textContent = t.online;
    if (offlineBtn) offlineBtn.textContent = t.offline;
    
    // Update "Updated:" text
    const updatedDiv = tile.querySelector('.pond-updated');
    if (updatedDiv) {
      const timeMatch = updatedDiv.textContent.match(/(\d{1,2}:\d{2})/);
      if (timeMatch) {
        updatedDiv.textContent = `${t.updatedTime} ${timeMatch[1]}`;
      }
    }
  });
}

function updateText(id, text, isPlaceholder = false) {
  const el = document.getElementById(id);
  if (el) {
    if (isPlaceholder) {
      el.placeholder = text;
    } else {
      el.innerHTML = text;
    }
  }
}