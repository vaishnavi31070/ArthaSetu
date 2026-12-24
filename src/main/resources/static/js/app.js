(function () {
    const root = document.documentElement;
    let saved;

    try {
        saved = localStorage.getItem('theme');
    } catch (e) {}

    root.dataset.theme = saved || (
        matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
    );

    if (window.Chart && root.dataset.theme === 'dark') {
        Chart.defaults.color = '#98a2b3';
        Chart.defaults.borderColor = '#2b3444';
    }

    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'btn secondary small theme-toggle';

        const label = () =>
            toggle.textContent = root.dataset.theme === 'dark'
                ? '☀️ Light'
                : '🌙 Dark';

        label();

        toggle.onclick = () => {
            root.dataset.theme = root.dataset.theme === 'dark'
                ? 'light'
                : 'dark';

            try {
                localStorage.setItem('theme', root.dataset.theme);
            } catch (e) {}

            if (document.querySelector('canvas')) {
                location.reload();
            } else {
                label();
            }
        };

        document.body.appendChild(toggle);

        document.querySelectorAll('input[type=password]').forEach(input => {
            const show = document.createElement('button');
            show.type = 'button';
            show.className = 'link-button';
            show.textContent = 'Show password';

            show.onclick = () => {
                const hidden = input.type === 'password';

                input.type = hidden ? 'text' : 'password';

                show.textContent = hidden
                    ? 'Hide password'
                    : 'Show password';
            };

            input.after(show);
        });

        document.querySelectorAll('table').forEach(table => {
            const names = [
                ...table.querySelectorAll('thead th')
            ].map(th => th.textContent.trim());

            table.querySelectorAll('tbody tr').forEach(row =>
                [...row.cells].forEach((cell, i) => {
                    if (row.cells.length > 1) {
                        cell.dataset.label = names[i];
                    }
                })
            );
        });

        document.addEventListener('submit', event => {
            if (
                event.defaultPrevented ||
                event.target.method !== 'post'
            ) {
                return;
            }

            const button = event.target.querySelector(
                'button[type=submit]'
            );

            if (button) {
                setTimeout(() => {
                    button.disabled = true;
                    button.textContent = 'Please wait…';
                });
            }
        });

        addEventListener('pageshow', e => {
            if (e.persisted) {
                location.reload();
            }
        });
    });
})();
