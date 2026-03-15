document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Ефект за хедъра при скролване
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(40, 30, 20, 0.95)';
            header.style.position = 'fixed';
            header.style.padding = '15px 0';
        } else {
            header.style.background = 'transparent';
            header.style.position = 'absolute';
            header.style.padding = '30px 0';
        }
    });

    // 2. Анимация за изплуване (Scroll Reveal)
    const cards = document.querySelectorAll('.card-hidden');

    const revealOptions = {
        threshold: 0.15, // Колко процента от картата да е видима преди старт
        rootMargin: "0px 0px -50px 0px" // Малък офсет за по-добро усещане
    };

    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('card-revealed');
                // Спираме да следим обекта, след като веднъж е показан
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    cards.forEach(card => {
        cardObserver.observe(card);
    });
});