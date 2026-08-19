/**
 * Projects Component
 */

export function renderProjects(projects) {
  const container = document.getElementById('projects-root');
  if (!container) return;

  container.innerHTML = `
    <section class="section-padding" id="projects">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">${projects.badge}</span>
          <h2 class="section-title">${projects.title}</h2>
          <p class="section-desc">${projects.desc}</p>
        </div>

        <div class="projects-grid">
          ${projects.items.map(p => `
            <div class="project-card">
              <img src="${p.image}" alt="${p.title}" class="project-img" loading="lazy" />
              <div class="project-content">
                <div class="project-cat">${p.category}</div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
                <span class="project-badge">${p.status}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
