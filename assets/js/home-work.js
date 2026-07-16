import { projects } from './projects.js?v=7';
import { COVERS, statusColor, slotMarkup } from './venture-assets.js?v=7';

const gridEl = document.getElementById('home-work-grid');
const metaEl = document.getElementById('home-work-meta');
const statEl = document.getElementById('ventures-built-stat');

const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);

if (metaEl) metaEl.textContent = `◉ ${featured.length} FEATURED · ${projects.length} VENTURES`;
if (statEl) statEl.textContent = String(projects.length);

const cardHtml = (p) => {
  const cover = COVERS[p.slug];
  const coverInner = cover
    ? `<img src="${cover}" alt="${p.name} product screenshot" style="width:100%;height:100%;object-fit:cover">`
    : slotMarkup(p.slug, p.name, { big: true });
  const sc = statusColor(p.status);
  return `
    <a href="project.html?slug=${p.slug}" class="work-card">
      <div class="work-card-cover media-slot">${coverInner}</div>
      <div class="work-card-body">
        <div class="work-card-top">
          <h3>${p.name}</h3>
          <span class="work-card-arrow" aria-hidden="true">→</span>
        </div>
        <div class="work-card-meta">
          <span class="status-pill" style="color:${sc};border-color:${sc}">${p.status}</span>
          <span class="year">${p.year}</span>
        </div>
        <p class="work-card-desc">${p.tagline}</p>
      </div>
    </a>
  `;
};

gridEl.innerHTML = featured.map(cardHtml).join('') + `
  <a href="work.html" class="work-card work-card-viewall">
    <span class="work-card-arrow" aria-hidden="true">→</span>
    <span class="label">View All Work</span>
  </a>
`;
