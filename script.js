const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToTarget(target) {
    if (!target) {
        return;
    }

    target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
    });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);
        if (!target) {
            return;
        }

        event.preventDefault();
        scrollToTarget(target);
        history.pushState(null, "", targetId);
    });
});

const backToTopButton = document.querySelector(".back-to-top");

function updateBackToTopButton() {
    if (!backToTopButton) {
        return;
    }

    backToTopButton.classList.toggle("is-visible", window.scrollY > 400);
}

window.addEventListener("scroll", updateBackToTopButton, { passive: true });
updateBackToTopButton();

backToTopButton?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });
});

const animatedItems = document.querySelectorAll(
    ".game-card, .genre-card, .news-card, .about-content, .about-illustration"
);

if (!reducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.16
    });

    animatedItems.forEach((item, index) => {
        item.classList.add("reveal-on-scroll");
        item.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
        revealObserver.observe(item);
    });
}
