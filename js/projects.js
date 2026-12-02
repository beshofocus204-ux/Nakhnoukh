/* Project archive shared by the projects index and project detail pages. */
const PORTFOLIO_PROJECTS = [
  {
    slug: 'go-fit',
    title: 'Go Fit',
    client: 'Go Fit',
    type: 'Brand Content Archive',
    badge: 'NEW ARCHIVE',
    color: 'bg-[#BAE6FD]',
    accent: '#BAE6FD',
    summary: 'A dedicated archive of the Go Fit social video work supplied in the shared Drive folder.',
    description: 'This project page collects the available Go Fit video work and keeps each piece easy to view and share.',
    challenge: 'Present the available brand work in one clear, shareable case page.',
    solution: 'Organise the supplied videos into a focused project archive without changing the portfolio information.',
    results: 'A browsable, responsive media archive with a stable project URL.',
    driveFolder: 'go fit',
    videos: []
  },
  {
    slug: 'strong-muscles',
    title: 'Strong Muscles',
    client: 'Strong Muscles',
    type: 'Sports Nutrition Campaign Archive',
    badge: 'BRAND ARCHIVE',
    color: 'bg-[#CCFF00]',
    accent: '#CCFF00',
    summary: 'Social-first fitness and sports nutrition work organised by campaign.',
    description: 'The archive brings together the available Strong Muscles videos and campaign folders from Drive.',
    challenge: 'Make a large set of campaign videos easy to browse without losing the campaign context.',
    solution: 'Group the supplied media by Eid, launch, Black Friday and Clean Forma campaigns.',
    results: 'A responsive campaign library with direct links for every project page.',
    driveFolder: 'strong muscles',
    videos: []
  },
  {
    slug: 'tractor',
    title: 'Tractor',
    client: 'Tractor Nutrition',
    type: 'Fitness Brand Campaign Archive',
    badge: 'BRAND ARCHIVE',
    color: 'bg-[#FFDE59]',
    accent: '#FFDE59',
    summary: 'A campaign archive for Tractor Nutrition with its available social video work.',
    description: 'The page keeps the Tractor archive structured around the supplied campaign folders and media.',
    challenge: 'Give each campaign a clear place while keeping the project simple to share.',
    solution: 'Organise the Drive archive into Black Friday, Tractor 101 and Cars & Supps collections.',
    results: 'A single responsive project page that can be shared directly with a client or collaborator.',
    driveFolder: 'tractor',
    videos: []
  }
];

function slugifyProjectCategory(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function enrichProjectVideos() {
  if (!window.PROJECT_MEDIA_MANIFEST) return;
  PORTFOLIO_PROJECTS.forEach(project => {
    project.videos = window.PROJECT_MEDIA_MANIFEST
      .filter(media => media.project === project.slug)
      .map((media, index) => ({ ...media, index: index + 1 }));
    project.thumbnail = project.videos[0]?.thumbnail || project.thumbnail;
  });
}

function allPortfolioProjects() {
  enrichProjectVideos();
  const legacy = (window.NAKHNOUKH_CONFIG?.pdfProjects || []).map(item => ({
    slug: item.id,
    title: item.title,
    client: item.client,
    type: item.categoryBadge,
    badge: 'CASE STUDY',
    color: 'bg-[#FF6B6B]',
    accent: '#FF6B6B',
    summary: item.summary,
    description: item.summary,
    challenge: item.challenge,
    solution: item.solution,
	    results: item.results,
	    thumbnail: item.thumbnail,
	    gallery: item.gallery || [item.thumbnail],
	    legacy: true,
    videos: []
  }));
  return [...PORTFOLIO_PROJECTS, ...legacy];
}

function projectBySlug(slug) {
  return allPortfolioProjects().find(project => project.slug === slug);
}

function projectShareUrl(slug) {
  return `${window.location.origin}${window.location.pathname.replace(/projects\.html$/, 'project.html')}?project=${encodeURIComponent(slug)}`;
}

async function loadProjectMedia() {
  try {
    const response = await fetch('assets/projects/manifest.json');
    if (response.ok) window.PROJECT_MEDIA_MANIFEST = await response.json();
  } catch (error) {
    console.warn('Project media manifest unavailable', error);
  }
  return allPortfolioProjects();
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function renderProjectCard(project) {
  const mediaCount = project.videos?.length || 0;
  const detailUrl = `project.html?project=${encodeURIComponent(project.slug)}`;
  return `
    <article class="project-archive-card bg-white paper-edge p-4 sm:p-5 flex flex-col gap-4 hover:-translate-y-2 transition-transform duration-300">
      <div class="flex items-start justify-between gap-3">
        <span class="px-2 py-1 ${project.color} border-2 border-[#111111] text-[10px] font-mono font-black">${escapeHtml(project.badge)}</span>
        <span class="font-mono text-[10px] font-bold text-zinc-500">${mediaCount ? `${mediaCount} MEDIA` : 'CASE STUDY'}</span>
      </div>
      ${project.thumbnail ? `<a href="${detailUrl}" class="block aspect-[16/10] overflow-hidden border-2 border-[#111111] bg-[#111111]"><img src="${project.thumbnail}" alt="${escapeHtml(project.title)} preview" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" /></a>` : ''}
      <div class="min-h-24">
        <span class="font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-bold">${escapeHtml(project.client)}</span>
        <h2 class="font-display font-black text-2xl leading-tight mt-1">${escapeHtml(project.title)}</h2>
        <p class="font-mono text-xs text-zinc-600 mt-2">${escapeHtml(project.type)}</p>
      </div>
      <p class="font-arabic text-sm text-zinc-700 leading-relaxed flex-1">${escapeHtml(project.summary)}</p>
      <div class="pt-3 border-t-2 border-dashed border-[#111111] flex items-center justify-between gap-3">
        <a href="${detailUrl}" class="inline-flex items-center gap-2 px-3 py-2 bg-[#111111] text-white font-mono text-xs font-black hover:bg-[#FF6B6B] transition-colors">OPEN PROJECT <span>↗</span></a>
        <button class="share-project-link font-mono text-[10px] font-black underline" data-share-url="${detailUrl}" type="button">SHARE</button>
      </div>
    </article>`;
}

function attachShareButtons(root = document) {
  root.querySelectorAll('.share-project-link').forEach(button => {
    button.addEventListener('click', async () => {
      const url = new URL(button.dataset.shareUrl, window.location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        const original = button.textContent;
        button.textContent = 'COPIED';
        setTimeout(() => { button.textContent = original; }, 1600);
      } catch {
        window.prompt('Copy project link:', url);
      }
    });
  });
}

async function initProjectsIndex() {
  const projects = await loadProjectMedia();
  const grid = document.getElementById('projects-archive-grid');
  if (grid) grid.innerHTML = projects.map(renderProjectCard).join('');
  const count = document.getElementById('projects-count');
  if (count) count.textContent = `${projects.length} PROJECTS / ARCHIVE LIVE`;
  attachShareButtons();
  if (window.lucide) lucide.createIcons();
}

function renderMediaGroups(videos = []) {
  const groups = videos.reduce((result, video) => {
    (result[video.category] ||= []).push(video);
    return result;
  }, {});
  return Object.entries(groups).map(([category, items]) => `
    <section class="media-group">
      <div class="flex items-end justify-between gap-3 mb-4">
        <div>
          <span class="font-mono text-[10px] font-black text-zinc-500 uppercase tracking-widest">CAMPAIGN FOLDER</span>
          <h2 class="font-display font-black text-2xl sm:text-3xl">${escapeHtml(category.replace(/-/g, ' '))}</h2>
        </div>
        <span class="font-mono text-xs font-bold">${items.length} VIDEOS</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${items.map(video => `<article class="media-card bg-white paper-edge p-3">
          <video class="w-full aspect-[9/16] max-h-[520px] object-cover bg-[#111111] border-2 border-[#111111]" controls preload="metadata" playsinline poster="${video.thumbnail || ''}" src="${video.filename}"></video>
          <div class="mt-3 flex items-center justify-between gap-2">
            <span class="font-mono text-[10px] font-black">VIDEO ${String(video.index).padStart(2, '0')}</span>
            <a href="${video.filename}" download class="font-mono text-[10px] font-black underline">DOWNLOAD</a>
          </div>
        </article>`).join('')}
      </div>
	    </section>`).join('');
}

function renderLegacyGallery(images = []) {
  const validImages = images.filter(Boolean);
  if (!validImages.length) return '';
  return `<section class="legacy-gallery mb-12">
    <div class="flex items-end justify-between gap-3 mb-4">
      <div><span class="font-mono text-[10px] font-black text-zinc-500 uppercase tracking-widest">PROJECT VISUALS</span><h2 class="font-display font-black text-2xl sm:text-3xl">CASE STUDY GALLERY</h2></div>
      <span class="font-mono text-xs font-bold">${validImages.length} IMAGES</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      ${validImages.map((image, index) => `<figure class="bg-white paper-edge p-3">
        <img src="${image}" alt="Project visual ${index + 1}" loading="lazy" class="w-full h-auto max-h-[620px] object-contain border-2 border-[#111111] bg-[#F4F1EA]" />
      </figure>`).join('')}
    </div>
  </section>`;
}

async function initProjectDetail() {
  const projects = await loadProjectMedia();
  const slug = new URLSearchParams(window.location.search).get('project');
  const project = projects.find(item => item.slug === slug) || projects[0];
  if (!project) return;
  document.title = `${project.title} — NAKHNOUKH CREATES`;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${project.title} — NAKHNOUKH CREATES`);
  document.getElementById('project-detail').innerHTML = `
    <div class="flex flex-wrap items-center gap-2 mb-5">
      <span class="px-2 py-1 ${project.color} border-2 border-[#111111] text-[10px] font-mono font-black">${escapeHtml(project.badge)}</span>
      <span class="font-mono text-xs font-bold text-zinc-500">${escapeHtml(project.type)}</span>
    </div>
    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
      <div><span class="font-mono text-xs uppercase tracking-widest font-bold text-zinc-500">${escapeHtml(project.client)}</span><h1 class="project-detail-title ${project.legacy ? 'legacy-project-title font-arabic' : 'font-display'} font-black text-5xl sm:text-7xl leading-[0.9] tracking-tight mt-2">${escapeHtml(project.title)}</h1></div>
      <div class="flex flex-wrap gap-2"><button class="share-detail-link px-4 py-3 bg-[#CCFF00] border-2 border-[#111111] shadow-brutalSm font-mono text-xs font-black" type="button">COPY SHARE LINK</button><a href="projects.html" class="px-4 py-3 bg-white border-2 border-[#111111] shadow-brutalSm font-mono text-xs font-black">ALL PROJECTS</a></div>
    </div>
    <div class="bg-white paper-edge p-5 sm:p-7 mb-12"><p class="font-arabic text-lg leading-relaxed text-zinc-800">${escapeHtml(project.description)}</p></div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
      <div class="bg-white paper-edge p-4"><span class="font-mono text-[10px] font-black">01. CHALLENGE</span><p class="font-arabic text-sm mt-2 leading-relaxed">${escapeHtml(project.challenge)}</p></div>
      <div class="bg-[#FFDE59] paper-edge p-4"><span class="font-mono text-[10px] font-black">02. STRUCTURE</span><p class="font-arabic text-sm mt-2 leading-relaxed">${escapeHtml(project.solution)}</p></div>
      <div class="bg-[#D9F99D] paper-edge p-4"><span class="font-mono text-[10px] font-black">03. DELIVERY</span><p class="font-arabic text-sm mt-2 leading-relaxed">${escapeHtml(project.results)}</p></div>
    </div>
    ${project.legacy ? `${renderLegacyGallery(project.gallery)}<div class="bg-white paper-edge p-6"><h2 class="font-display font-black text-2xl mb-3">CASE STUDY DETAILS</h2><p class="font-arabic leading-relaxed">${escapeHtml(project.summary)}</p></div>` : `<div>${renderMediaGroups(project.videos)}</div>`}
  `;
  document.querySelector('.share-detail-link')?.addEventListener('click', async event => {
    const button = event.currentTarget;
    const url = projectShareUrl(project.slug);
    try { await navigator.clipboard.writeText(url); button.textContent = 'LINK COPIED'; setTimeout(() => { button.textContent = 'COPY SHARE LINK'; }, 1600); } catch { window.prompt('Copy project link:', url); }
  });
  if (window.lucide) lucide.createIcons();
}
