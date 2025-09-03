const body = document.body;
const toggleBtn = document.getElementById('toggleBtn');

function applyTheme(theme) {
  body.className = theme;
  localStorage.setItem('theme', theme);
}

// Load saved theme or default to light
let savedTheme = localStorage.getItem('theme');
if (savedTheme === null) {
  savedTheme = 'light';
}
applyTheme(savedTheme);

// Function to schedule auto-switch after 5 seconds
let autoSwitchTimeout;

function startAutoSwitch() {
  // Clear any previous timer
  clearTimeout(autoSwitchTimeout);

  autoSwitchTimeout = setTimeout(() => {
    let currentTheme = localStorage.getItem('theme');
    let newTheme;

    if (currentTheme === 'light') {
      newTheme = 'dark';
    } else {
      newTheme = 'light';
    }

    applyTheme(newTheme);
  }, 5000);
}

// Start auto-switch on first load
startAutoSwitch();

// Toggle theme on button click
toggleBtn.addEventListener('click', () => {
  let currentTheme = localStorage.getItem('theme');

  if (currentTheme === 'light') {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  // After manual switch, schedule next auto-switch
  startAutoSwitch();
});
