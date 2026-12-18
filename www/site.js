const ageScreen = document.getElementById('age-screen');
const site = document.getElementById('site');

document.getElementById('age-confirm').addEventListener('click', () => {
  ageScreen.hidden = true;
  site.hidden = false;
  document.getElementById('top').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

document.getElementById('age-decline').addEventListener('click', () => {
  document.getElementById('age-note').hidden = false;
});

document.getElementById('year').textContent = new Date().getFullYear();
