const projects = [
  {
    title: 'PieceSaathi',
    description: 'An offline voice work register in Hindi and Telugu for tracking piece-rate assignments, handovers and payments.',
    tags: ['React', 'Python', 'FastAPI', 'SQLite'],
    link: 'https://github.com/bhavyaxtech/PieceSaathi',
  },
  {
    title: 'Intelli Credit',
    description: 'A credit appraisal prototype that extracts data from financial documents with OCR and generates downloadable reports.',
    tags: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
    link: 'https://github.com/bhavyaxtech/Intelli-Credit',
  },
  {
    title: 'Anonymous Chat Platform',
    description: 'A real-time chat app with multiple rooms and anonymous sessions.',
    tags: ['React', 'Node.js', 'WebSockets'],
    link: 'https://github.com/bhavyaxtech/anon-chat',
  },
];

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const projectList = document.querySelector('#project-list');
const projectTemplate = document.querySelector('#project-card-template');
const projectCount = document.querySelector('.project-count');
const projectFilters = document.querySelector('.project-filters');
const filterButtons = projectFilters.querySelectorAll('button[data-tag]');

function setMenuOpen(isOpen) {
  navigation.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

function renderProjects(tag = '') {
  const matchingProjects = projects.filter(project => !tag || project.tags.includes(tag));
  const cards = document.createDocumentFragment();

  for (const project of matchingProjects) {
    const card = projectTemplate.content.cloneNode(true);
    card.querySelector('.section-label').textContent = project.tags.join(' · ');
    card.querySelector('h3').textContent = project.title;
    card.querySelector('.project-description').textContent = project.description;

    const link = card.querySelector('a');
    link.href = project.link;
    link.setAttribute('aria-label', 'View ' + project.title + ' on GitHub');
    cards.append(card);
  }

  projectList.replaceChildren(cards);
  projectCount.textContent = matchingProjects.length === 1
    ? '1 project'
    : matchingProjects.length + ' projects';
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !navigation.classList.contains('is-open') || !menuToggle.getClientRects().length) {
    return;
  }

  const section = document.getElementById(link.hash.slice(1));
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  setMenuOpen(false);
});

document.querySelector('.site-header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open') && menuToggle.getClientRects().length) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const filter of filterButtons) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }

    renderProjects(button.dataset.tag);
  });
}

renderProjects();
menuToggle.hidden = false;
projectFilters.hidden = false;
console.info('Portfolio script loaded.');
