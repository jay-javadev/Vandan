(() => {
    const root = document.documentElement;
    const toggle = document.querySelector('[data-theme-toggle]');

    if (!toggle) return;

    const icon = toggle.querySelector('i');
    const label = toggle.querySelector('.theme-toggle-label');

    function setTheme(theme, persist = false) {
        const isDark = theme === 'dark';
        root.dataset.theme = isDark ? 'dark' : 'light';
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
        toggle.title = `Switch to ${isDark ? 'light' : 'dark'} theme`;
        label.textContent = isDark ? 'Light mode' : 'Dark mode';
        icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';

        if (persist) {
            try {
                localStorage.setItem('vandan-theme', isDark ? 'dark' : 'light');
            } catch (error) {
                // The selected theme still applies for this page if storage is unavailable.
            }
        }
    }

    const initialTheme = root.dataset.theme === 'dark' ? 'dark' : 'light';
    setTheme(initialTheme);
    toggle.addEventListener('click', () => {
        setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
})();
