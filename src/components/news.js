/**
 * Field News & Press Updates Component (East SOS Style)
 * Authentic NGO news grid with publication dates, categories, photos, and links
 */

const newsImg1 = 'https://images.unsplash.com/photo-1592982537447-6f296d926316?auto=format&fit=crop&q=80&w=800';
const newsImg2 = 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=800';
const newsImg3 = 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800';

export function renderNews(lang, onNavigate) {
  const container = document.getElementById('news-root');
  if (!container) return;

  const newsItems = lang === 'en' ? [
    {
      date: '22.08.2026',
      category: 'Projects',
      title: 'Public-Private Dialogue Launched in Lviv, Kharkiv, and Odesa Regions',
      desc: 'NGO "Agro Solutions Platform" with East Europe Foundation support launches municipal-agribusiness coordination hubs for regional recovery.',
      image: newsImg1,
      tag: 'Field Operations'
    },
    {
      date: '15.08.2026',
      category: 'Analytics & Tech',
      title: 'Innovative Soil Health Monitoring (MRV) Testing Commences',
      desc: 'Mobile agronomy teams conduct MRV organic carbon and moisture diagnostics for regenerative agriculture adoption across 1,500 farms.',
      image: newsImg2,
      tag: 'EU Integration'
    },
    {
      date: '04.08.2026',
      category: 'Reforms',
      title: 'Digital Traceability & Agrarian Registry Compliance Workshop',
      desc: 'Expert guidance delivered to over 19,000 partner agro-enterprises on complying with GlobalGAP, GAEP, and EU Market Access standards.',
      image: newsImg3,
      tag: 'Policy Support'
    }
  ] : [
    {
      date: '22.08.2026',
      category: 'Проєкти',
      title: 'Старт публічно-приватного діалогу між ОМС та агробізнесом у трьох пілотних областях',
      desc: 'ГО «Платформа агро рішень» за підтримки Фонду «Східна Європа» впроваджує координаційні механізми сталого розвитку агросектору у Львівській, Харківській та Одеській областях.',
      image: newsImg1,
      tag: 'Робота в громадах'
    },
    {
      date: '15.08.2026',
      category: 'Аналітика та Технології',
      title: 'Впровадження інноваційних технологій моніторингу здоров\'я ґрунтів (MRV)',
      desc: 'Мобільні лабораторії розпочали експрес-діагностику ґрунтів та верифікацію показників регенеративного землеробства для малих агровиробників.',
      image: newsImg2,
      tag: 'Євроінтеграція'
    },
    {
      date: '04.08.2026',
      category: 'Реформи',
      title: 'Практичний семінар з діджиталізації та відповідності стандартам ЄС (GlobalGAP, GAEP)',
      desc: 'Понад 19 000 агропідприємств отримали аналітичний супровід щодо функціонування державних реєстрів та систем відстеження продукції.',
      image: newsImg3,
      tag: 'Політичний супровід'
    }
  ];

  const headerText = lang === 'en' ? {
    badge: 'Field Updates & News',
    title: 'Latest Publications & Field Reports',
    btnAll: 'All Publications ➔'
  } : {
    badge: 'Оперативна інформація',
    title: 'Останні публікації та новини з полів',
    btnAll: 'Всі публікації ➔'
  };

  container.innerHTML = `
    <section class="section-padding" id="news" style="background: #fff; border-top: 1px solid #ebebeb;">
      <div class="container">
        <div class="section-header-flex">
          <div>
            <span class="section-label">${headerText.badge}</span>
            <h2 class="section-title-lg">${headerText.title}</h2>
          </div>
          <a href="/projects" class="btn btn-secondary" data-path="/projects">${headerText.btnAll}</a>
        </div>

        <div class="news-grid">
          ${newsItems.map(item => `
            <article class="news-card">
              <div class="news-img-wrap">
                <img src="${item.image}" alt="${item.title}" loading="lazy" />
                <span class="news-cat-pill">${item.category}</span>
              </div>
              <div class="news-body">
                <div class="news-meta">
                  <span class="news-date">📅 ${item.date}</span>
                  <span class="news-tag">${item.tag}</span>
                </div>
                <h3 class="news-title">${item.title}</h3>
                <p class="news-desc">${item.desc}</p>
                <div class="news-footer-link">
                  <span>Читати далі</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  if (onNavigate) {
    container.querySelectorAll('[data-path]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        onNavigate(link.getAttribute('data-path'));
      });
    });
  }
}
