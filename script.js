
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

/* =====================================
   INTERACTIVE TECHNOLOGY ECOSYSTEM
===================================== */

(() => {

    const skillCategoryButtons = document.querySelectorAll(
        ".ecosystem-node"
    );

    const skillDetailTitle = document.getElementById(
        "skillDetailTitle"
    );

    const skillDetailDescription = document.getElementById(
        "skillDetailDescription"
    );

    const skillDetailTags = document.getElementById(
        "skillDetailTags"
    );

    const skillDetailContext = document.getElementById(
        "skillDetailContext"
    );

    if (
        !skillCategoryButtons.length ||
        !skillDetailTitle ||
        !skillDetailDescription ||
        !skillDetailTags ||
        !skillDetailContext
    ) {
        return;
    }

    const skillCategoryData = {

        programming: {
            title: "Programming & Software",
            description:
                "Programming languages and web technologies used in software development, embedded programming and engineering projects.",
            skills: [
                "C",
                "C++",
                "Python",
                "HTML",
                "CSS",
                "JavaScript"
            ],
            context:
                "Applied through CS50 programming practice, Python-based robot control software, ESP32 firmware and independent portfolio development."
        },

        embedded: {
            title: "Embedded & Digital Systems",
            description:
                "Microcontrollers, digital hardware and hardware-software integration.",
            skills: [
                "ESP32",
                "Arduino Uno",
                "VHDL",
                "PLC Programming",
                "PWM Motor Control",
                "Encoder Feedback",
                "Sensor Interfacing"
            ],
            context:
                "Applied in the development of an ESP32-based mobile robot and an Arduino-based smart window project."
        },

        control: {
            title: "Control & Instrumentation",
            description:
                "Control strategies, system modelling, instrumentation and measurement.",
            skills: [
                "PID Control",
                "Adaptive Smith Predictor",
                "Communication-Delay Estimation",
                "System Identification",
                "System Modelling",
                "Instrumentation",
                "Sensor Interfacing"
            ],
            context:
                "Individually developed online communication-delay estimation and adaptive Smith predictor techniques for the ESP32 mobile robot project."
        },

        networking: {
            title: "Networking & Communication",
            description:
                "Wireless communication, networking fundamentals and remote system connectivity.",
            skills: [
                "Wi-Fi Communication",
                "UDP",
                "TCP/IP Fundamentals",
                "IP Addressing",
                "OSI Model",
                "Remote Device Communication"
            ],
            context:
                "Applied Wi-Fi and UDP communication in the remote operation of an ESP32-based mobile robot, alongside networking fundamentals."
        },

        tools: {
            title: "Engineering Tools",
            description:
                "Software platforms used for engineering design, simulation, programming and technical development.",
            skills: [
                "MATLAB",
                "MATLAB/Simulink",
                "LTspice",
                "Quartus",
                "FluidSIM",
                "Arduino IDE",
                "Visual Studio Code"
            ],
            context:
                "Used across engineering coursework, circuit and system simulation, digital design, microcontroller programming and software development."
        },

        practice: {
            title: "Engineering Practice",
            description:
                "Practical engineering methods used to develop, evaluate and improve technical systems.",
            skills: [
                "System Modelling",
                "Experimental Testing",
                "Data Collection",
                "Performance Analysis",
                "Troubleshooting",
                "Hardware/Software Integration",
                "Technical Documentation"
            ],
            context:
                "Developed through individual and group engineering projects involving prototype development, implementation, testing and performance evaluation."
        }

    };

    function selectSkillCategory(categoryName) {

        const category = skillCategoryData[categoryName];

        if (!category) return;

        // Update the selected category
        skillCategoryButtons.forEach(button => {

            const isSelected =
                button.dataset.skillCategory === categoryName;

            button.classList.toggle("is-active", isSelected);

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

        });

        // Update category information
        skillDetailTitle.textContent = category.title;

        skillDetailDescription.textContent =
            category.description;

        skillDetailContext.textContent =
            category.context;

        // Rebuild the technology tags
        skillDetailTags.replaceChildren();

        category.skills.forEach(skill => {

            const tag = document.createElement("span");

            tag.textContent = skill;

            skillDetailTags.appendChild(tag);

        });

    }

    // Listen for category selections
    skillCategoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectSkillCategory(
                button.dataset.skillCategory
            );

        });

    });

    // Set the initial category
    selectSkillCategory("programming");

})();

