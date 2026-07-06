const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const year = document.getElementById('year');
const playBtn = document.getElementById('playBtn');
const progress = document.getElementById('progress');
const trackTitle = document.getElementById('trackTitle');
const tabs = document.querySelectorAll('.tab');

year.textContent = new Date().getFullYear();

menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

let playing = false;
let interval;
playBtn.addEventListener('click', () => {
  playing = !playing;
  playBtn.textContent = playing ? '❚❚' : '▶';
  if (playing) {
    interval = setInterval(() => {
      progress.value = Number(progress.value) >= 100 ? 0 : Number(progress.value) + 1;
    }, 120);
  } else {
    clearInterval(interval);
  }
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    trackTitle.textContent = tab.dataset.title;
    progress.value = 0;
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
