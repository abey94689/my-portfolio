const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce website with shopping cart, payment integration, and responsive design.',
    tags: ['React', 'Tailwind', 'JavaScript', 'API'],
    github: 'https://github.com/eyasu-asefa11/ecommerce-platform'
  },
  {
    title: 'Task Management App',
    description: 'Interactive task manager with drag-and-drop features and clean UI.',
    tags: ['JavaScript', 'CSS', 'Local Storage'],
    github: 'https://github.com/eyasu-asefa11/task-manager'
  },
  {
    title: 'Weather Dashboard',
    description: 'Responsive weather dashboard with location-based forecast support.',
    tags: ['API', 'Geolocation', 'Charts'],
    github: 'https://github.com/eyasu-asefa11/weather-dashboard'
  }
];

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Responsive Design',
  'Git',
  'Web Performance',
];

const aboutItems = [
  {
    title: 'Who I Am',
    text: 'A dedicated full-stack developer who loves combining creativity with clean, maintainable code.',
  },
  {
    title: 'What I Do',
    text: 'I build responsive websites, user-friendly apps, and project workflows that bring ideas to life.',
  },
  {
    title: 'How I Work',
    text: 'I focus on collaboration, reliability, and continuous learning to deliver polished, production-ready work.',
  },
];

function renderAbout() {
  const grid = document.getElementById('about-grid');
  if (!grid) return;
  grid.innerHTML = aboutItems.map(item => `
    <article class="about-card">
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `).join('');
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = projects.map(project => `
    <article class="card">
      <h3 class="card-title">${project.title}</h3>
      <p class="card-meta">${project.description}</p>
      <div class="project-tags">
        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      <a class="project-link" href="${project.github}" target="_blank" rel="noopener noreferrer">View on GitHub</a>
    </article>
  `).join('');
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  grid.innerHTML = skills.map(skill => `<div class="skill-card">${skill}</div>`).join('');
}

function setupTheme() {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light') {
    document.documentElement.classList.add('light');
  }

  const button = document.getElementById('theme-toggle');
  if (button) {
    button.addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      const active = document.documentElement.classList.contains('light') ? 'light' : 'dark';
      localStorage.setItem('portfolio-theme', active);
    });
  }
}

function setupMenu() {
  const button = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (!button || !navLinks) return;

  button.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
  });
}

function setupNavScroll() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const href = link.getAttribute('href');
      const section = document.querySelector(href);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const navLinks = document.querySelector('.nav-links');
      if (navLinks) navLinks.classList.remove('mobile-active');
    });
  });
}

function setupSplash() {
  const loader = document.getElementById('splash-loader');
  if (!loader) return;
  window.setTimeout(() => {
    loader.classList.add('hidden');
  }, 1200);
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  if (!form || !toast) return;

  form.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    let valid = true;
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';

    if (!name.value.trim()) {
      nameError.textContent = 'Please enter your name';
      valid = false;
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      emailError.textContent = 'Please enter a valid email';
      valid = false;
    }
    if (!message.value.trim()) {
      messageError.textContent = 'Please enter a message';
      valid = false;
    }

    if (!valid) return;

    toast.textContent = 'Message ready to send! This demo form does not submit data.';
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 4000);
    form.reset();
  });
}

function init() {
  renderAbout();
  renderProjects();
  renderSkills();
  setupTheme();
  setupMenu();
  setupNavScroll();
  setupSplash();
  setupContactForm();
}

window.addEventListener('DOMContentLoaded', init);
