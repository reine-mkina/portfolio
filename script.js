// LOADER
const loaderCount = document.getElementById('loaderCount');
const loaderBar = document.getElementById('loaderBar');
const loader = document.getElementById('loader');

let count = 0;
const interval = setInterval(() => {
  count += Math.floor(Math.random() * 12) + 3;
  if (count >= 100) {
    count = 100;
    clearInterval(interval);
    setTimeout(() => loader.classList.add('done'), 400);
  }
  loaderCount.textContent = count;
  loaderBar.style.width = count + '%';
}, 60);

// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`;
});

function animateRing() {
  ringX += (mouseX - ringX - 18) * 0.12;
  ringY += (mouseY - ringY - 18) * 0.12;
  ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '56px'; ring.style.height = '56px';
    ring.style.borderColor = 'rgba(200,255,0,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px'; ring.style.height = '36px';
    ring.style.borderColor = 'rgba(200,255,0,0.4)';
  });
});

// PROJECT PREVIEW
const preview = document.getElementById('projectPreview');
const colors = ['#c8ff00', '#ff6b35', '#00d4ff', '#ff3366', '#8b5cf6'];

document.querySelectorAll('.project-item').forEach((item, i) => {
  item.addEventListener('mousemove', e => {
    preview.style.left = (e.clientX + 24) + 'px';
    preview.style.top = (e.clientY - 90) + 'px';
  });
  item.addEventListener('mouseenter', () => {
    preview.classList.add('active');
    preview.querySelector('.project-preview-inner').style.color = colors[i % colors.length];
    preview.style.borderColor = colors[i % colors.length] + '40';
  });
  item.addEventListener('mouseleave', () => preview.classList.remove('active'));
});

// REVEAL ON SCROLL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const bar = entry.target.querySelector?.('.skill-bar');
      if (bar) setTimeout(() => bar.style.transform = `scaleX(${bar.dataset.width})`, 200);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .skill-cell').forEach(el => observer.observe(el));

// HERO parallax
document.addEventListener('mousemove', e => {
  const bgText = document.querySelector('.hero-bg-text');
  if (bgText) {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    bgText.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  }
});
