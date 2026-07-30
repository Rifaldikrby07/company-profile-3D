/* ==========================================
   animation.js
   PT Digital Corp
   Version 1.0
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       SCROLL REVEAL
    =============================== */

    const revealElements = document.querySelectorAll(
        ".card, .service-card, .portofolio-card, .why-card, .stat, .about-grid, .contact-grid, .timeline-item"
    );

    const revealOnScroll = () => {

        revealElements.forEach((el) => {

            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const revealPoint = 120;

            if (elementTop < windowHeight - revealPoint) {

                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
                el.style.transition = "all .8s ease";

            }

        });

    };

    revealElements.forEach((el) => {

        el.style.opacity = "0";
        el.style.transform = "translateY(60px)";

    });

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

});


/* ===============================
   FLOATING HERO
=============================== */

const hero3D = document.querySelector(".hero-3d");

if (hero3D) {

    let direction = 1;

    setInterval(() => {

        hero3D.style.transform = `translateY(${direction * 8}px)`;

        direction *= -1;

    }, 1500);

}


/* ===============================
   BUTTON HOVER
=============================== */

const buttons = document.querySelectorAll(".btn-primary");

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});


/* ===============================
   HERO TITLE EFFECT
=============================== */

const heroTitle = document.querySelector(".hero-content h1");

if (heroTitle) {

    heroTitle.style.opacity = "0";

    heroTitle.style.transform = "translateY(50px)";

    setTimeout(() => {

        heroTitle.style.transition = "1s";

        heroTitle.style.opacity = "1";

        heroTitle.style.transform = "translateY(0)";

    }, 400);

}


/* ===============================
   PARALLAX HERO
=============================== */

window.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    if (hero3D) {

        hero3D.style.transform =
            `translate(${x}px,${y}px)`;

    }

});


/* ===============================
   PORTOFOLIO IMAGE HOVER
=============================== */

const portofolioImages = document.querySelectorAll(".portofolio-card img");

portofolioImages.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.08)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});


/* ===============================
   SERVICE CARD GLOW
=============================== */

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 15px 40px rgba(0,217,255,.35)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "";

    });

});


/* ===============================
   TIMELINE ANIMATION
=============================== */

const timeline = document.querySelectorAll(".timeline-item");

window.addEventListener("scroll", () => {

    timeline.forEach((item) => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateX(0)";
            item.style.transition = ".8s";

        }

    });

});

timeline.forEach((item) => {

    item.style.opacity = "0";
    item.style.transform = "translateX(-80px)";

});


/* ===============================
   COUNTER EFFECT
=============================== */

const stats = document.querySelectorAll(".stat h2");

stats.forEach((stat) => {

    const target = parseInt(stat.innerText);

    let count = 0;

    const interval = setInterval(() => {

        count += Math.ceil(target / 80);

        if (count >= target) {

            stat.innerText = target + "+";

            clearInterval(interval);

        } else {

            stat.innerText = count + "+";

        }

    }, 30);

});


/* ===============================
   PAGE TRANSITION
=============================== */

document.body.style.opacity = "0";

window.addEventListener("load", () => {

    document.body.style.transition = ".8s";

    document.body.style.opacity = "1";

});


/* ===============================
   LOGO ROTATION
=============================== */

const logo = document.querySelector(".logo");

if (logo) {

    logo.addEventListener("mouseenter", () => {

        logo.style.transform = "rotate(360deg)";
        logo.style.transition = "1s";

    });

    logo.addEventListener("mouseleave", () => {

        logo.style.transform = "rotate(0deg)";

    });

}


/* ===============================
   FOOTER FADE
=============================== */

const footer = document.querySelector("footer");

window.addEventListener("scroll", () => {

    if (!footer) return;

    const top = footer.getBoundingClientRect().top;

    if (top < window.innerHeight) {

        footer.style.opacity = "1";
        footer.style.transform = "translateY(0)";
        footer.style.transition = "1s";

    }

});

if (footer) {

    footer.style.opacity = "0";
    footer.style.transform = "translateY(60px)";

}


/* ===============================
   END
=============================== */

console.log("Animation Loaded Successfully");