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
  inspection: { number: '01', label: 'Serving the region since 2007', title: 'Local experience that matters', copy: 'Garcia Roofing has spent more than 18 years serving homeowners and property owners throughout Roanoke and nearby Southwest Virginia communities.' },
  install: { number: '02', label: 'Led by owner Mauricio Garcia', title: 'Family-owned, personal service', copy: 'Work with a local company that takes time to understand your goals, explain the work clearly, and give every project attentive care.' },
  management: { number: '03', label: 'Residential and commercial capabilities', title: 'Projects large and small', copy: 'From a focused roof repair to replacement, siding, remodeling, or a larger commercial need, Garcia Roofing is ready to discuss your project.' },
  aftercare: { number: '04', label: 'Attentive customer care', title: 'Support from start to finish', copy: 'Garcia Roofing stays focused on customer care throughout the project and passes applicable manufacturer warranties through to the customer.' }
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
