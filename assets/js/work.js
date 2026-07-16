import { projects } from './projects.js?v=5';

const FILTERS = ['All', 'Financial Infrastructure', 'Tokenization', 'Blockchain', 'Artificial Intelligence', 'Previous Ventures'];

const CATEGORY_GROUPS = {
  'Financial Infrastructure': ['Stablecoins', 'Banking', 'Payments', 'Financial Infrastructure', 'Financial Technology'],
  'Tokenization': ['Tokenization', 'Real-World Assets', 'Real Estate'],
  'Blockchain': ['Blockchain', 'DeFi', 'NFT', 'NFT Infrastructure', 'Protocol', 'Marketplace Infrastructure'],
  'Artificial Intelligence': ['Artificial Intelligence'],
};

const statusColor = (s) => (s === 'Active' ? 'var(--green)' : s === 'Developing' ? 'var(--slate)' : 'var(--slate-light)');

const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const LOGOS = {
  'aconomy': 'assets/img/logos/aconomy.png',
  'pandora-finance': 'assets/img/logos/pandora.jpg',
  'express-protocol': 'assets/img/logos/express-protocol.jpg',
  'unitymarket': 'assets/img/logos/unitymarket.jpg',
  'vecta-network': 'assets/img/logos/vecta.png',
};

const COVERS = {
  'aconomy': 'assets/img/covers/aconomy-cover.png',
};

function matches(p, filter) {
  if (filter === 'All') return true;
  if (filter === 'Previous Ventures') return p.status === 'Previous Venture';
  const group = CATEGORY_GROUPS[filter];
  return group ? p.categories.some((c) => group.includes(c)) : true;
}

let activeFilter = 'All';

const filtersEl = document.getElementById('work-filters');
const listEl = document.getElementById('work-list');

function renderFilters() {
  filtersEl.innerHTML = FILTERS.map((label) =>
    `<button class="filter-btn${label === activeFilter ? ' active' : ''}" data-filter="${label}">${label}</button>`
  ).join('');
  filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderList();
    });
  });
}

function renderList() {
  const list = projects.filter((p) => matches(p, activeFilter)).sort((a, b) => a.order - b.order);
  listEl.innerHTML = list.map((p, i) => {
    const site = p.links.find((l) => l.type === 'website' || l.type === 'product');
    const cover = COVERS[p.slug];
    const logo = LOGOS[p.slug];
    const coverInner = cover
      ? `<img src="${cover}" alt="${p.name} product screenshot" style="width:100%;height:100%;object-fit:cover">`
      : logo
        ? `<img src="${logo}" alt="${p.name} logo" style="width:96px;height:96px;object-fit:contain">`
        : `<span class="mark">${initials(p.name)}</span>`;
    return `
      <article class="work-row${i % 2 === 1 ? ' reverse' : ''}">
        <a href="project.html?slug=${p.slug}" class="cover media-slot" aria-label="${p.name}">${coverInner}</a>
        <div>
          <div class="meta-row">
            <span class="year">${p.year}</span>
            <span class="status-pill" style="color:${statusColor(p.status)};border-color:${statusColor(p.status)}">${p.status}</span>
            <span class="category">${p.category}</span>
          </div>
          <h2><a href="project.html?slug=${p.slug}">${p.name}</a></h2>
          <p class="tagline">${p.tagline}</p>
          <div class="role">${p.role}</div>
          <div class="links-row">
            <a href="project.html?slug=${p.slug}" class="case-link">Case Study <span aria-hidden="true">→</span></a>
            ${site && site.url ? `<a href="${site.url}" target="_blank" rel="noopener noreferrer" class="site-link">${site.label} ↗</a>` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

renderFilters();
renderList();
