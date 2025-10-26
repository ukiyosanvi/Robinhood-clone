const btn = document.getElementById('mobile-menu-button');
        const menu = document.getElementById('mobile-menu');

        btn.addEventListener('click', () => {
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', !isExpanded);
            menu.classList.toggle('open');
            
            const iconOpen = btn.querySelector('.icon-open');
            const iconClose = btn.querySelector('.icon-close');
            iconOpen.style.display = isExpanded ? 'block' : 'none';
            iconClose.style.display = isExpanded ? 'none' : 'block';
        });