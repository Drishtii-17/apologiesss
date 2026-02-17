document.addEventListener('DOMContentLoaded', () => {
    const forgiveBtn = document.getElementById('forgiveBtn');
    const thinkBtn = document.getElementById('thinkBtn');
    const celebration = document.getElementById('celebration');
    const heartBg = document.querySelector('.heart-bg');

    // Create floating hearts
    function createHearts() {
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heartBg.appendChild(heart);
        }
    }
    createHearts();

    forgiveBtn.addEventListener('click', () => {
        celebration.classList.remove('hidden');
        fireConfetti();
        forgiveBtn.style.display = 'none';
        thinkBtn.style.display = 'none';
    });

    thinkBtn.addEventListener('click', () => {
        const btn = thinkBtn;
        btn.style.position = 'absolute';

        // Randomly move the button around when clicked/hovered (playful "hard to get" UI)
        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);

        btn.style.left = x + 'px';
        btn.style.top = y + 'px';

        // Change text playfully
        const texts = ["Really?", "Please?", "Pretty Please?", "Won't you?", "One more chance?"];
        btn.innerHTML = texts[Math.floor(Math.random() * texts.length)] + ' <i class="fas fa-sad-cry"></i>';
    });

    mouseOverMove = () => {
        const btn = thinkBtn;
        if (btn.style.position !== 'absolute') return;

        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);

        btn.style.left = x + 'px';
        btn.style.top = y + 'px';
    }

    // Optional: make it run away on hover for extra playfulness
    // thinkBtn.addEventListener('mouseover', mouseOverMove); 

    function fireConfetti() {
        var duration = 3 * 1000;
        var end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff6b6b', '#feca57', '#ff9ff3']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff6b6b', '#feca57', '#ff9ff3']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    // Scroll Animation using Intersection Observer
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe cards and list items
    document.querySelectorAll('.card, .promise-list li').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Add visible class style dynamically or ensure it handles the transition
    // actually, we can just set the style directly in the JS callback to keep it simple
    // or better, let's just use a class.

    // Let's add the class logic properly
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
