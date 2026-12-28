// เมนูมือถือ
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// แถบแสดงความคืบหน้าการเลื่อนหน้า
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
}, { passive: true });

// แสดงองค์ประกอบเมื่อเลื่อนมาถึง
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => observer.observe(item));

// ข้อความสลับบนหน้าแรก
const words = ['เทคโนโลยี', 'AI และหุ่นยนต์', 'นวัตกรรม'];
const typedText = document.getElementById('typedText');
let wordIndex = 0;
setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  typedText.textContent = words[wordIndex];
}, 2300);

// ปีปัจจุบันในส่วนท้ายเว็บไซต์
document.getElementById('year').textContent = new Date().getFullYear();
