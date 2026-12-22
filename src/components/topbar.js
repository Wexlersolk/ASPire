/**
 * Top Utility Bar Component (East SOS Style)
 */

export function renderTopBar(lang, onLangChange, onOpenHelpModal) {
  const container = document.getElementById('topbar-root');
  if (!container) return;

  const text = lang === 'en' ? {
    hotline: 'Hotline:',
    liveStatus: 'Field Operations Active'
  } : {
    hotline: 'Гаряча лінія:',
    liveStatus: 'Активна підтримка агровиробників'
  };

  container.innerHTML = `
    <div class="top-utility-bar">
      <div class="container topbar-flex">
        <div class="topbar-left">
        </div>

        <div class="topbar-right">
          <div class="social-links-group hide-mobile">
            <a href="https://www.facebook.com/AgroSolutionsPlatform" target="_blank" rel="noopener" aria-label="Facebook" class="social-icon-btn">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
          </div>

          <div class="lang-pill">
            <button class="lang-pill-btn ${lang === 'ua' ? 'active' : ''}" data-lang="ua">UA</button>
            <button class="lang-pill-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('.lang-pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang !== lang) onLangChange(selectedLang);
    });
  });
}
