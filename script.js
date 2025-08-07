const toggleBtn = document.getElementById('toggleBtn');
const modeText = document.getElementById('mode');
const icon = document.getElementById('icon');

let isDark = false;

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  isDark = !isDark;
  
  if (isDark) {
    modeText.textContent = 'Current Mode: Dark';
    icon.textContent = '🌙';
  } else {
    modeText.textContent = 'Current Mode: Light';
    icon.textContent = '🌞';
  }
});
