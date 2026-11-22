// Apply the preference before styles load to avoid a flash of the wrong theme.
(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let preference = null;
    try { preference = localStorage.getItem('portfolio-theme'); } catch (_) { /* Storage can be unavailable. */ }
    const apply = (theme) => {
        document.documentElement.dataset.theme = theme;
        const color = document.querySelector('meta[name="theme-color"]');
        if (color) color.content = theme === 'dark' ? '#0e1118' : '#fafafa';
        document.dispatchEvent(new Event('portfolio-theme-change'));
    };
    const valid = (value) => value === 'light' || value === 'dark';
    apply(valid(preference) ? preference : system.matches ? 'dark' : 'light');
    window.portfolioTheme = {
        toggle() {
            preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem('portfolio-theme', preference); } catch (_) { /* Keep the in-memory preference. */ }
            apply(preference);
        }
    };
    system.addEventListener('change', () => {
        if (!valid(preference)) apply(system.matches ? 'dark' : 'light');
    });
    window.addEventListener('storage', (event) => {
        if (event.key === 'portfolio-theme') {
            preference = event.newValue;
            apply(valid(preference) ? preference : system.matches ? 'dark' : 'light');
        }
    });
})();
