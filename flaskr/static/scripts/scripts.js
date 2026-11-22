document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-enabled');

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle && window.portfolioTheme) {
        const updateThemeLabel = () => {
            const label = document.documentElement.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.title = label;
        };
        themeToggle.hidden = false;
        updateThemeLabel();
        themeToggle.addEventListener('click', () => window.portfolioTheme.toggle());
        document.addEventListener('portfolio-theme-change', updateThemeLabel);
    }

    const year = document.getElementById('current-year');
    if (year) year.textContent = new Date().getFullYear();

    const toggle = document.querySelector('.menu-toggle');
    const navigation = document.getElementById('site-navigation');
    if (toggle && navigation) {
        toggle.hidden = false;
        const setOpen = (open) => {
            toggle.setAttribute('aria-expanded', String(open));
            toggle.lastElementChild.textContent = open ? '−' : '+';
            navigation.classList.toggle('is-open', open);
        };
        toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
        navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                setOpen(false);
                toggle.focus();
            }
        });
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.site-header')) setOpen(false);
        });
        window.matchMedia('(min-width: 960px)').addEventListener('change', () => setOpen(false));
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealTargets = document.querySelectorAll(
        '.section-header, .featured-result, .research-record, .personal-grid, .education-summary, .achievement, .disclosure-row, .contact-grid > *, .holding-page'
    );
    if (!reducedMotion.matches && 'IntersectionObserver' in window) {
        const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                reveal.unobserve(entry.target);
            }
        }), { threshold: 0.08 });
        revealTargets.forEach((element) => {
            element.classList.add('reveal');
            reveal.observe(element);
        });
    }
    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) revealTargets.forEach((element) => element.classList.add('is-visible'));
    });

    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const status = document.getElementById('form-status');
            const name = form.elements.name.value.trim();
            const subject = form.elements.subject.value.trim();
            const message = form.elements.message.value.trim();
            if (!name || !subject || !message || !form.reportValidity()) {
                status.textContent = 'Please complete all required fields.';
                const firstInvalid = form.querySelector(':invalid');
                if (firstInvalid) firstInvalid.focus();
                return;
            }
            const body = 'Hello Twan,\n\n' + message + '\n\nBest regards,\n' + name;
            window.location.href = 'mailto:info@twanterstappen.nl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
            status.textContent = 'Your email app will open with your message. You can also email info@twanterstappen.nl directly.';
        });
    }
});
