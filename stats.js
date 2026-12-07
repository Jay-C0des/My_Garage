
/* COLLECTION STATISTICS */

const statsSection = document.querySelector(".garage-stats");

function animateCounter(element) {
    const target = Number(element.dataset.target);
    const duration = 550; // Faster animation: 0.55 seconds
    const startTime = performance.now();

    function update(currentTime) {
        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        // Smooth ease-out
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(easedProgress * target);

        element.textContent = currentValue;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}


/* START ANIMATION WHEN VISIBLE */

if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                document.querySelectorAll("[data-target]")
                    .forEach(element => {
                        animateCounter(element);
                    });

                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
}
