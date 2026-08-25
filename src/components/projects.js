/**
 * Projects Component — East SOS Style
 */

export function renderProjects(projects, isPage = false, onNavigate) {
  const container = document.getElementById('projects-root');
  if (!container) return;

  const cardHTML = (p) => `
    <div class="project-card">
      <img src="${p.image}" alt="${p.title}" class="project-img" loading="lazy" />
      <div class="project-content">
        <div class="project-cat">${p.category}</div>
        <h${isPage ? '2' : '3'} class="project-title">${p.title}</h${isPage ? '2' : '3'}>
        <p class="project-desc">${p.desc}</p>
        <span class="project-badge${p.status === 'В розробці' || p.status === 'In Development' ? ' in-dev' : ''}">${p.status}</span>
      </div>
    </div>
  `;

  if (isPage) {
    container.innerHTML = `
      <div class="page-banner">
        <div class="container">
          <span class="page-banner-badge">${projects.badge}</span>
          <h1 class="page-banner-title">${projects.title}</h1>
          <p class="page-banner-desc">${projects.desc}</p>
        </div>
      </div>
      <section class="section-padding" id="projects">
        <div class="container">
          <div class="projects-grid">
            ${projects.items.map(cardHTML).join('')}
          </div>
        </div>
      </section>
    `;
  } else {
    // Show only first 2 projects on home
    const previewItems = projects.items.slice(0, 2);

    container.innerHTML = `
      <section class="section-padding" id="projects" style="background: #f6f6f6; border-top: 1px solid #ebebeb;">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="section-label">${projects.badge}</span>
              <h2 class="section-title-lg">${projects.title}</h2>
              <p class="section-desc" style="max-width: 600px;">${projects.desc}</p>
            </div>
            <a href="/projects" class="btn btn-secondary" data-path="/projects" style="flex-shrink: 0;">${projects.btnAll || 'Всі проєкти'}</a>
          </div>
          <div class="projects-grid">
            ${previewItems.map(cardHTML).join('')}
          </div>
        </div>
      </section>
    `;

    if (onNavigate) {
      container.querySelectorAll('[data-path]').forEach(link => {
        link.addEventListener('click', e => {
          e.preventDefault();
          onNavigate(link.getAttribute('data-path'));
        });
      });
    }
  }
}
