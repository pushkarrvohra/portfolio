import { projects, bySlug } from './projects.js?v=5';

const params = new URLSearchParams(window.location.search);
const slug = params.get('slug') || 'vecta-network';
const p = bySlug(slug) || projects[0];

document.title = p.name + ' | Pushkar Vohra';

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

const MEDIA = {
  'aconomy': ['assets/img/covers/aconomy-media-1.webp', 'assets/img/covers/aconomy-media-2.png'],
};

function slotMarkup(slug, name, { big } = {}) {
  const logo = LOGOS[slug];
  if (logo) {
    const size = big ? '120px' : '96px';
    return `<img src="${logo}" alt="${name} logo" style="width:${size};height:${size};object-fit:contain">`;
  }
  return `<span class="mark">${initials(name)}</span>`;
}

const sorted = [...projects].sort((a, b) => a.order - b.order);
const idx = sorted.findIndex((x) => x.slug === p.slug);
const prev = sorted[(idx - 1 + sorted.length) % sorted.length];
const next = sorted[(idx + 1) % sorted.length];
const site = p.links.find((l) => l.type === 'website' || l.type === 'product');
const verifiedMetrics = p.metrics.filter((m) => m.verified);
const linksWithUrl = p.links.filter((l) => l.url);
const related = p.related.map((s) => bySlug(s)).filter(Boolean).slice(0, 2);
const sc = statusColor(p.status);

const sections = [];

sections.push(`
  <div class="case-block">
    <h2><span class="dot">◉</span> Overview</h2>
    <p>${p.overview}</p>
  </div>
`);

if (p.problem) {
  sections.push(`
    <div class="case-block">
      <h2><span class="dot">◉</span> The Problem</h2>
      <p>${p.problem}</p>
    </div>
  `);
}

if (p.insight) {
  sections.push(`
    <div class="case-insight">
      <div class="kicker">◉ The Insight</div>
      <p>${p.insight}</p>
    </div>
  `);
}

if (p.solution) {
  sections.push(`
    <div class="case-block">
      <h2><span class="dot">◉</span> The Product</h2>
      <p>${p.solution}</p>
    </div>
  `);
}

if (p.howItWorks.length) {
  sections.push(`
    <div>
      <h2 class="case-flow-heading"><span class="dot">◉</span> How It Works</h2>
      <div class="case-flow">
        ${p.howItWorks.map((label, i) => `
          <div class="step-wrap">
            <div class="step">
              <span class="num">${String(i + 1).padStart(2, '0')}</span>
              <span class="label">${label}</span>
            </div>
            ${i < p.howItWorks.length - 1 ? '<span class="arrow" aria-hidden="true">→</span>' : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `);
}

if (p.contribution.length) {
  sections.push(`
    <div class="case-block">
      <h2><span class="dot">◉</span> My Role</h2>
      <div class="case-tags">
        ${p.contribution.map((c) => `<span class="pill-static">${c}</span>`).join('')}
      </div>
    </div>
  `);
}

if (verifiedMetrics.length) {
  sections.push(`
    <div>
      <h2 class="case-flow-heading"><span class="dot">◉</span> Verified Outcomes</h2>
      <div class="case-metrics">
        ${verifiedMetrics.map((m) => `
          <div>
            <div class="value">${m.value}</div>
            <div class="label">${m.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `);
}

const media = MEDIA[p.slug];
sections.push(`
  <div>
    <h2 class="case-flow-heading"><span class="dot">◉</span> Media</h2>
    <div class="case-media-grid">
      ${media
        ? media.map((src) => `<div class="media-slot"><img src="${src}" alt="${p.name} product screenshot" style="width:100%;height:100%;object-fit:cover"></div>`).join('')
        : `<div class="media-slot">${slotMarkup(p.slug, p.name, { big: true })}</div><div class="media-slot">${slotMarkup(p.slug, p.name, { big: true })}</div>`
      }
    </div>
  </div>
`);

if (linksWithUrl.length) {
  sections.push(`
    <div>
      <h2 class="case-flow-heading"><span class="dot">◉</span> Project Links</h2>
      <div class="case-links-list">
        ${linksWithUrl.map((l) => `
          <a href="${l.url}" target="_blank" rel="noopener noreferrer">
            <span class="link-name">${l.label}</span>
            <span class="link-meta">${l.group} <span aria-hidden="true">↗</span></span>
          </a>
        `).join('')}
      </div>
    </div>
  `);
}

document.getElementById('case-root').innerHTML = `
  <section class="case-hero">
    <div class="inner">
      <a href="work.html" class="back-link">← All Work</a>
      <div class="meta-row" style="margin-top:28px">
        <span class="eyebrow" style="display:inline-flex"><span class="dot">◉</span> ${p.category}</span>
        <span class="status-pill" style="color:${sc};border:1px solid ${sc}">${p.status}</span>
      </div>
      <h1>${p.name}</h1>
      <p class="tagline">${p.tagline}</p>
      <div class="case-facts">
        <div><div class="label">Role</div><div class="value">${p.role}</div></div>
        <div><div class="label">Year</div><div class="value">${p.year}</div></div>
        <div><div class="label">Status</div><div class="value">${p.status}</div></div>
        ${site && site.url ? `<div><div class="label">Website</div><a href="${site.url}" target="_blank" rel="noopener noreferrer" class="value link-value">${site.label} ↗</a></div>` : ''}
      </div>
      <div class="case-cover media-slot">${
        COVERS[p.slug]
          ? `<img src="${COVERS[p.slug]}" alt="${p.name} product screenshot" style="width:100%;height:100%;object-fit:cover">`
          : slotMarkup(p.slug, p.name, { big: true })
      }</div>
    </div>
  </section>

  <section class="case-body">
    ${sections.join('')}
  </section>

  <section class="case-related">
    <h2 class="case-flow-heading"><span class="dot">◉</span> Related Work</h2>
    <div class="case-related-grid">
      ${related.map((r) => `
        <a href="project.html?slug=${r.slug}">
          <div class="category">${r.category}</div>
          <h3>${r.name}</h3>
          <p>${r.tagline}</p>
        </a>
      `).join('')}
    </div>
    <div class="case-pager">
      <a href="project.html?slug=${prev.slug}">← ${prev.name}</a>
      <div class="pager-links">
        <a href="work.html">View All Work</a>
        <a href="contact.html">Get in Touch</a>
      </div>
      <a href="project.html?slug=${next.slug}">${next.name} →</a>
    </div>
  </section>
`;
