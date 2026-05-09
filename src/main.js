import emailjs from '@emailjs/browser';
import { tsParticles } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import './index.css';

// ===== Theme Management =====
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || 'dark';
    this.init();
  }

  init() {
    this.applyTheme();
    this.setupThemeToggle();
  }

  applyTheme() {
    if (this.theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('theme', this.theme);
  }

  toggle() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    this.applyTheme();
  }

  setupThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        this.toggle();
        this.updateThemeIcon();
      });
      this.updateThemeIcon();
    }
  }

  updateThemeIcon() {
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    if (sunIcon && moonIcon) {
      if (this.theme === 'dark') {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
      } else {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
      }
    }
  }
}

// ===== Navbar Management =====
class NavbarManager {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    this.navMenu = document.getElementById('nav-menu');
    this.init();
  }

  init() {
    this.setupMobileMenu();
    this.setupNavLinks();
    this.setupScrollEffect();
  }

  setupMobileMenu() {
    const menuIcon = this.mobileMenuBtn.querySelector('.menu-icon');
    const closeIcon = this.mobileMenuBtn.querySelector('.close-icon');

    this.mobileMenuBtn.addEventListener('click', () => {
      this.navMenu.classList.toggle('active');
      menuIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    });
  }

  setupNavLinks() {
    const navLinks = this.navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        const section = document.getElementById(sectionId);
        
        if (section) {
          this.navMenu.classList.remove('active');
          this.mobileMenuBtn.querySelector('.menu-icon').classList.remove('hidden');
          this.mobileMenuBtn.querySelector('.close-icon').classList.add('hidden');
          
          setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      });
    });
  }

  setupScrollEffect() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        this.navbar.classList.add('scrolled');
      } else {
        this.navbar.classList.remove('scrolled');
      }
    });
  }
}

// ===== Splash Loader =====
class SplashLoader {
  constructor() {
    this.container = document.getElementById('splash-loader');
  }

  async animate() {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.container.style.opacity = '0';
        this.container.style.pointerEvents = 'none';
        setTimeout(() => {
          this.container.remove();
          resolve();
        }, 600);
      }, 2500);
    });
  }
}

// ===== Particles Background =====
class ParticlesManager {
  constructor(theme) {
    this.theme = theme;
  }

  async init() {
    await loadSlim(tsParticles);
    
    const isDark = this.theme === 'dark';
    
    await tsParticles.load('particles', {
      background: {
        color: isDark ? '#1c1c1c' : '#fafafa',
      },
      fpsLimit: 60,
      particles: {
        number: {
          value: 80,
          density: { enable: true, value_area: 800 },
        },
        color: { value: isDark ? '#ffffff' : '#000000' },
        shape: { type: 'circle' },
        opacity: {
          value: { min: 0.3, max: 0.6 },
          random: true,
          anim: { enable: true, speed: 0.5, opacity_min: 0.1, sync: false },
        },
        size: {
          value: { min: 1, max: 3 },
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.3, sync: false },
        },
        move: {
          enable: true,
          speed: { min: 0.5, max: 2 },
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
        links: {
          enable: false,
        },
      },
      interactivity: {
        events: {
          onhover: { enable: true, mode: 'attract' },
          onclick: { enable: true, mode: 'repulse' },
        },
        modes: {
          attract: { distance: 200, duration: 0.4 },
          repulse: { distance: 200, duration: 0.4 },
        },
      },
      detectRetina: true,
    });
  }
}

// ===== Contact Form =====
class ContactForm {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.toast = document.getElementById('toast');
    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    document.getElementById('name-error').textContent = '';
    document.getElementById('email-error').textContent = '';
    document.getElementById('message-error').textContent = '';

    if (!name) {
      document.getElementById('name-error').textContent = 'Name is required';
      isValid = false;
    }
    if (!email) {
      document.getElementById('email-error').textContent = 'Email is required';
      isValid = false;
    } else if (!this.isValidEmail(email)) {
      document.getElementById('email-error').textContent = 'Invalid email format';
      isValid = false;
    }
    if (!message) {
      document.getElementById('message-error').textContent = 'Message is required';
      isValid = false;
    }

    return isValid;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  sanitizeInput(input) {
    return input.replace(/[<>&"']/g, '').trim();
  }

  showToast(message, type = 'success') {
    this.toast.textContent = message;
    this.toast.className = `toast ${type}`;
    
    setTimeout(() => {
      this.toast.classList.add('hidden');
    }, 5000);
  }

  async handleSubmit(e) {
    e.preventDefault();

    if (!this.validateForm()) return;

    const submitBtn = this.form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      const templateParams = {
        name: this.sanitizeInput(name),
        email: this.sanitizeInput(email),
        message: this.sanitizeInput(message),
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      this.showToast('Message sent successfully!', 'success');
      this.form.reset();
    } catch (error) {
      console.error('Email error:', error);
      this.showToast('Failed to send message. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  }
}

// ===== Project Data =====
function getProjectsData() {
  return [
    {
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce website with shopping cart, payment integration, and responsive design built with React and Tailwind CSS.',
      tags: ['React', 'Tailwind CSS', 'JavaScript', 'Redux', 'API Integration'],
      github: 'https://github.com/eyasu-asefa11/ecommerce-platform'
    },
    {
      title: 'Task Management App',
      description: 'Interactive task management application with drag-and-drop functionality, real-time updates, and beautiful UI animations.',
      tags: ['React', 'JavaScript', 'CSS3', 'Local Storage', 'Animations'],
      github: 'https://github.com/eyasu-asefa11/task-manager'
    },
    {
      title: 'Weather Dashboard',
      description: 'Responsive weather dashboard with location-based forecasts, interactive charts, and beautiful weather visualizations.',
      tags: ['React', 'API Integration', 'Chart.js', 'Geolocation', 'CSS3'],
      github: 'https://github.com/eyasu-asefa11/weather-dashboard'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio website with smooth animations, dark mode support, and optimized performance.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Responsive Design'],
      github: 'https://github.com/eyasu-asefa11/portfolio'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics with data visualization, filters, and export functionality.',
      tags: ['React', 'D3.js', 'JavaScript', 'API', 'Data Visualization'],
      github: 'https://github.com/eyasu-asefa11/social-dashboard'
    },
    {
      title: 'DSA',
      description: 'Data Structures and Algorithms implementation with various coding problems and solutions in multiple programming languages.',
      tags: ['JavaScript', 'Python', 'Data Structures', 'Algorithms'],
      github: 'https://github.com/eyasu-asefa11/DSA'
    }
  ];
}

// ===== Skills Data =====
function getSkillsData() {
  return [
    'JavaScript', 'Python', 'React', 'Node.js', 'Express',
    'MongoDB', 'SQL', 'Tailwind CSS', 'Git', 'REST APIs',
    'HTML5', 'CSS3', 'GSAP', 'Vite', 'Docker'
  ];
}

// ===== Render Projects =====
function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  const projects = getProjectsData();
  
  projectsGrid.innerHTML = projects.map(project => `
    <div class="project-card">
      <div class="project-card-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link">
          View on GitHub →
        </a>
      </div>
    </div>
  `).join('');
}

// ===== Render Skills =====
function renderSkills() {
  const skillsGrid = document.getElementById('skills-grid');
  const skills = getSkillsData();
  
  skillsGrid.innerHTML = skills.map(skill => `
    <div class="skill-card">${skill}</div>
  `).join('');
}

// ===== Contact Button Scroll =====
function setupContactButton() {
  const contactBtn = document.getElementById('contact-btn');
  if (contactBtn) {
    contactBtn.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// ===== Initialize App =====
async function initApp() {
  // Initialize theme manager
  const themeManager = new ThemeManager();

  // Show splash loader
  const splashLoader = new SplashLoader();
  await splashLoader.animate();

  // Initialize navbar
  new NavbarManager();

  // Initialize particles
  const particlesManager = new ParticlesManager(themeManager.theme);
  await particlesManager.init();

  // Initialize contact form
  new ContactForm();

  // Render projects and skills
  renderProjects();
  renderSkills();

  // Setup contact button
  setupContactButton();
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}