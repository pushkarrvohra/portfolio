export const LOGOS = {
  'aconomy': 'assets/img/logos/aconomy.png',
  'pandora-finance': 'assets/img/logos/pandora.jpg',
  'express-protocol': 'assets/img/logos/express-protocol.jpg',
  'unitymarket': 'assets/img/logos/unitymarket.jpg',
  'vecta-network': 'assets/img/logos/vecta.png',
  'chameleon': 'assets/img/logos/chameleon.png',
};

export const COVERS = {
  'aconomy': 'assets/img/covers/aconomy-cover.png',
};

export const MEDIA = {
  'aconomy': ['assets/img/covers/aconomy-media-1.webp', 'assets/img/covers/aconomy-media-2.png'],
};

export const STATUS_COLORS = {
  'Active': 'var(--green)',
  'Developing': 'var(--slate)',
  'Conceptual': '#A8763E',
  'Previous Venture': 'var(--slate-light)',
};

export const statusColor = (s) => STATUS_COLORS[s] || 'var(--slate)';

export const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

export function slotMarkup(slug, name, { big } = {}) {
  const logo = LOGOS[slug];
  if (logo) {
    const size = big ? '120px' : '96px';
    return `<img src="${logo}" alt="${name} logo" style="width:${size};height:${size};object-fit:contain">`;
  }
  return `<span class="mark">${initials(name)}</span>`;
}
