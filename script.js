
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

if (menuToggle && primaryNav) {

    function closeMenu() {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        primaryNav.classList.remove("is-open");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Open navigation menu" : "Close navigation menu"
        );

        primaryNav.classList.toggle("is-open", !isOpen);
    });

    // Close after selecting a section
    primaryNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside
    document.addEventListener("click", event => {
        if (
            !menuToggle.contains(event.target) &&
            !primaryNav.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Close with Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });
}

/* =====================================
   PHASE 3: SCROLL REVEAL
===================================== */

const revealSections = document.querySelectorAll(
    "#about, #skills, #projects, #education, #contact"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    revealSections.forEach(section => {
        section.classList.add("reveal-on-scroll");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealSections.forEach(section => {
        revealObserver.observe(section);
    });

} else {
    // Keep all content visible when animation is unavailable.
    revealSections.forEach(section => {
        section.classList.add("is-visible");
    });
}
/* Scroll Progress Indicator */

const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();
/* =====================================
   ACTIVE NAVIGATION ON SCROLL
===================================== */

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #education, #contact"
);

const navLinks = document.querySelectorAll("#primaryNav a");

const activeSectionObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute("id");

                navLinks.forEach(link => {
                    const isActive =
                        link.getAttribute("href") === `#${currentId}`;

                    link.classList.toggle("active", isActive);

                    if (isActive) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            }
        });
    },
    {
        threshold: 0,
        rootMargin: "-25% 0px -65% 0px"
    }
);

sections.forEach(section => {
    activeSectionObserver.observe(section);
});
/* =====================================
   PRELOADER
===================================== */

const preloader = document.getElementById("preloader");

window.addEventListener("load", () => {
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 700);
    }
});
/* =====================================
   CUSTOM CURSOR GLOW
===================================== */

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow) {
    document.addEventListener("mousemove", event => {
        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;
        cursorGlow.classList.add("visible");
    });

    document.addEventListener("mouseleave", () => {
        cursorGlow.classList.remove("visible");
    });
}
/* =====================================
   HERO INTRO TYPING EFFECT
===================================== */

const heroIntro = document.getElementById("heroIntro");

if (heroIntro) {
    const originalText = heroIntro.textContent
        .replace(/\s+/g, " ")
        .trim();

    if (prefersReducedMotion) {
        heroIntro.textContent = originalText;
    } else {
        heroIntro.textContent = "";
        heroIntro.classList.add("typing");

        let characterIndex = 0;

        function typeIntroduction() {
            if (characterIndex < originalText.length) {
                heroIntro.textContent += originalText.charAt(characterIndex);
                characterIndex++;
                setTimeout(typeIntroduction, 35);
            } else {
                heroIntro.classList.remove("typing");
            }
        }

        typeIntroduction();
    }
}
