const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const tabContent = {
  inspection: { number: '01', label: 'Clarity from day one', title: 'Transparent roofing inspections', copy: 'Use modern inspection tools and clear photo documentation to show homeowners exactly what is happening on their roof—without confusing jargon or pressure.' },
  install: { number: '02', label: 'Protection in every detail', title: 'Exceptional roof installation', copy: 'Explain how your crew protects the home and landscaping, uses high-quality materials, and delivers careful workmanship at every step.' },
  management: { number: '03', label: 'One reliable point of contact', title: 'Dedicated project management', copy: 'Show how an on-site project lead coordinates the crew, provides timely updates, and makes sure the property is spotless before completion.' },
  aftercare: { number: '04', label: 'Support that lasts', title: 'A dependable after-care program', copy: 'Describe your warranty, maintenance visits, follow-up inspections, and long-term commitment to every roofing customer.' }
};

document.querySelectorAll('.tabs button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach(tab => {
      tab.classList.remove('active');
      tab.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    const content = tabContent[button.dataset.tab];
    document.querySelector('.panel-number').textContent = content.number;
    document.getElementById('tab-label').textContent = content.label;
    document.getElementById('tab-title').textContent = content.title;
    document.getElementById('tab-copy').textContent = content.copy;
  });
});

document.querySelectorAll('.faq-item button').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const wasOpen = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(other => {
      other.classList.remove('active');
      other.querySelector('button').setAttribute('aria-expanded', 'false');
      other.querySelector('button span').textContent = '+';
    });
    if (!wasOpen) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('span').textContent = '−';
    }
  });
});

const reviews = [
  ['The entire process was organized, transparent, and easier than we expected. Our new roof looks incredible.', 'Placeholder Customer', 'Your City, ST'],
  ['The crew respected our property, communicated clearly, and finished the work exactly when promised.', 'Sample Homeowner', 'Nearby Town, ST'],
  ['From the first inspection to the final cleanup, we always knew what was happening and what came next.', 'Example Client', 'Local Community, ST']
];
let reviewIndex = 0;
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  document.getElementById('quote-text').textContent = reviews[reviewIndex][0];
  document.getElementById('quote-name').textContent = reviews[reviewIndex][1];
  document.getElementById('quote-place').textContent = reviews[reviewIndex][2];
}
document.getElementById('quote-prev').addEventListener('click', () => showReview(reviewIndex - 1));
document.getElementById('quote-next').addEventListener('click', () => showReview(reviewIndex + 1));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').textContent = 'Thanks! This demo form is ready to connect to your preferred form service.';
});

document.getElementById('year').textContent = new Date().getFullYear();
