const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const roles = ['Computer Science Student', 'Technology Enthusiast', 'Aspiring Developer'];
let roleIndex = 0;
const typed = document.getElementById('typed');
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  typed.textContent = roles[roleIndex];
}, 2600);

// Replace this with your real email address before publishing.
const YOUR_EMAIL = 'your-email@example.com';
document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  if (YOUR_EMAIL === 'your-email@example.com') {
    alert('Please add your email address in script.js first (YOUR_EMAIL).');
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
  );
  window.location.href = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`;
});
