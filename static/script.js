document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling for navbar links
    const navLinks =
        document.querySelectorAll("nav a");

    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                const targetId =
                    this.getAttribute("href");

                const targetSection =
                    document.querySelector(targetId);

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        );
    });

    // Navbar shadow while scrolling
    const navbar =
        document.querySelector(".navbar");

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 50) {

                navbar.style.boxShadow =
                    "0 4px 20px rgba(0,0,0,0.5)";

            } else {

                navbar.style.boxShadow =
                    "none";
            }
        }
    );

    // Scroll reveal animation
    const revealElements =
        document.querySelectorAll(
            "section, .card, .project-card"
        );

    function revealOnScroll() {

        const windowHeight =
            window.innerHeight;

        revealElements.forEach(el => {

            const top =
                el.getBoundingClientRect().top;

            if (top < windowHeight - 100) {

                el.classList.add("show");
            }
        });
    }

    window.addEventListener(
        "scroll",
        revealOnScroll
    );

    revealOnScroll();

    // Typing animation
    const heroTitle =
        document.querySelector(".hero h3");

    const text =
        "AI & ML Enthusiast | IoT Innovator | Java + DSA Learner";

    let index = 0;

    heroTitle.textContent = "";

    function typingEffect() {

        if (index < text.length) {

            heroTitle.textContent +=
                text.charAt(index);

            index++;

            setTimeout(
                typingEffect,
                60
            );
        }
    }

    typingEffect();

});