function updateClock() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');

  document.getElementById('hour1').src = `assets/number0${hours[0]}.png`;
  document.getElementById('hour2').src = `assets/number0${hours[1]}.png`;
  document.getElementById('minute1').src = `assets/number0${minutes[0]}.png`;
  document.getElementById('minute2').src = `assets/number0${minutes[1]}.png`;
}

// Minimize button functionality
const minimizeButton = document.getElementById('minimize-button');

minimizeButton.addEventListener('mousedown', () => {
  minimizeButton.src = 'assets/button-min-pressed.png';
});

minimizeButton.addEventListener('mouseup', () => {
  minimizeButton.src = 'assets/button-min.png';
});

minimizeButton.addEventListener('mouseleave', () => {
  minimizeButton.src = 'assets/button-min.png';
});

minimizeButton.addEventListener('click', () => {
  const { ipcRenderer } = require('electron');
  ipcRenderer.send('minimize-window');
});

// Close button functionality
const closeButton = document.getElementById('close-button');

closeButton.addEventListener('mousedown', () => {
  closeButton.src = 'assets/button-close-pressed.png';
});

closeButton.addEventListener('mouseup', () => {
  closeButton.src = 'assets/button-close.png';
});

closeButton.addEventListener('mouseleave', () => {
  closeButton.src = 'assets/button-close.png';
});

closeButton.addEventListener('click', () => {
  window.close();
});

updateClock();
setInterval(updateClock, 1000);