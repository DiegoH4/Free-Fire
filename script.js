
/* =====================================================
   FREE FIRE — CINEMATIC EXPERIENCE 2.0
   GSAP 3.14 + ScrollTrigger
   Mobile First | Smooth Motion | Premium Interaction
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (!window.gsap || !window.ScrollTrigger) {
        console.error("FREE FIRE: GSAP não foi carregado.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const $ = (selector, scope = document) =>
        scope.querySelector(selector);

    const $$ = (selector, scope = document) =>
        [...scope.querySelectorAll(selector)];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const mobile = window.matchMedia(
        "(max-width: 600px)"
    ).matches;

    gsap.defaults({
        ease: "power3.out",
        duration: 1
    });

    /* =================================================
       01 — CONFIGURAÇÃO GLOBAL
    ================================================= */

    ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    });

    /* =================================================
       02 — BARRA DE PROGRESSO
    ================================================= */

    const progress = document.createElement("div");

    progress.className = "nox-progress";

    Object.assign(progress.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "2px",
        zIndex: "9999",
        pointerEvents: "none",
        transform: "scaleX(0)",
        transformOrigin: "left center",
        background: "linear-gradient(90deg, #aaa, #fff)",
        opacity: ".85"
    });

    document.body.appendChild(progress);

    if (!reducedMotion) {

        gsap.to(progress, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.2
            }
        });

    }

    /* =================================================
       03 — MENU PREMIUM
    ================================================= */

    const menuButton = $(".menu-button");
    const menuOverlay = $(".menu-overlay");
    const menuLinks = $$(".menu-overlay a");

    let menuOpen = false;
    let previousFocus = null;

    let menuTimeline = null;

    if (menuButton && menuOverlay) {

        gsap.set(menuOverlay, {
            autoAlpha: 0,
            clipPath: "inset(0 0 100% 0)"
        });

        gsap.set(menuLinks, {
            y: 30,
            opacity: 0
        });

        menuTimeline = gsap.timeline({
            paused: true,

            defaults: {
                ease: "power4.out"
            },

            onStart: () => {
                menuOverlay.style.visibility = "visible";
                menuOverlay.setAttribute("aria-hidden", "false");
            },

            onReverseComplete: () => {
                menuOverlay.style.visibility = "hidden";
                menuOverlay.setAttribute("aria-hidden", "true");
            }
        });

        menuTimeline
            .to(menuOverlay, {
                autoAlpha: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 0.65
            })
            .to(menuLinks, {
                y: 0,
                opacity: 1,
                stagger: 0.09,
                duration: 0.7
            }, "-=0.3");

        function openMenu() {

            if (menuOpen) return;

            menuOpen = true;
            previousFocus = document.activeElement;

            menuButton.classList.add("active");
            menuButton.setAttribute("aria-expanded", "true");

            document.body.classList.add("menu-open");

            menuTimeline.play();

            if (menuLinks[0]) {
                setTimeout(() => menuLinks[0].focus(), 250);
            }

        }

        function closeMenu() {

            if (!menuOpen) return;

            menuOpen = false;

            menuButton.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");

            document.body.classList.remove("menu-open");

            menuTimeline.reverse();

            if (previousFocus) {
                previousFocus.focus();
            }

        }

        menuButton.addEventListener("click", () => {
            menuOpen ? closeMenu() : openMenu();
        });

        menuLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape" && menuOpen) {
                closeMenu();
            }

            if (event.key === "Tab" && menuOpen) {

                const focusable = [
                    menuButton,
                    ...menuLinks
                ];

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey &&
                    document.activeElement === first) {

                    event.preventDefault();
                    last.focus();

                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {

                    event.preventDefault();
                    first.focus();

                }

            }

        });

    }

    /* =================================================
       04 — NAVEGAÇÃO SUAVE
    ================================================= */

    $$('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = $(href);

            if (!target) return;

            event.preventDefault();

            if (menuOpen && menuTimeline) {

                menuOpen = false;

                menuButton.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");

                document.body.classList.remove("menu-open");

                menuTimeline.reverse();

            }

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });

    /* =================================================
       05 — VÍDEOS AUTOMÁTICOS
    ================================================= */

    $$("video").forEach(video => {

        video.muted = true;
        video.playsInline = true;

        const play = () => {

            const promise = video.play();

            if (promise && promise.catch) {
                promise.catch(() => {});
            }

        };

        play();

        video.addEventListener("loadeddata", () => {
            ScrollTrigger.refresh();
        }, { once: true });

    });

    /* =================================================
       06 — HERO: ABERTURA CINEMATOGRÁFICA
    ================================================= */

    const hero = $(".hero");
    const heroContent = $(".hero-content");
    const heroVideo = $(".hero-video");
    const heroFooter = $(".hero-footer");

    if (!reducedMotion && heroContent) {

        const eyebrow = $(".eyebrow", heroContent);
        const title = $("h1", heroContent);
        const paragraph = $("p", heroContent);
        const button = $(".main-button", heroContent);

        const intro = gsap.timeline({
            defaults: {
                ease: "power4.out"
            }
        });

        intro
            .fromTo(heroContent, {
                opacity: 0,
                y: 35
            }, {
                opacity: 1,
                y: 0,
                duration: 1.1
            })
            .from(eyebrow, {
                opacity: 0,
                y: 18,
                duration: 0.7
            }, "-=0.55")
            .from(title, {
                opacity: 0,
                y: 65,
                scale: 0.97,
                duration: 1.2
            }, "-=0.4")
            .from(paragraph, {
                opacity: 0,
                y: 20,
                duration: 0.8
            }, "-=0.65")
            .from(button, {
                opacity: 0,
                y: 15,
                duration: 0.8
            }, "-=0.5");

        if (heroFooter) {

            intro.from(heroFooter, {
                opacity: 0,
                y: 15,
                duration: 0.7
            }, "-=0.4");

        }

    }

    /* =================================================
       07 — PROFUNDIDADE DO HERO
    ================================================= */

    if (!reducedMotion && hero && heroVideo) {

        gsap.fromTo(heroVideo, {
            scale: 1.12
        }, {
            scale: 1,
            duration: 3,
            ease: "power2.out"
        });

        gsap.to(heroVideo, {
            yPercent: 8,
            ease: "none",

            scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.6
            }
        });

        if (heroContent) {

            gsap.to(heroContent, {
                y: -35,
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 0.7
                }
            });

        }

        if (heroFooter) {

            gsap.to(heroFooter, {
                y: 20,
                opacity: 0.3,
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "center center",
                    end: "bottom top",
                    scrub: 0.6
                }
            });

        }

    }

    /* =================================================
       08 — TRANSIÇÃO ENTRE SEÇÕES
    ================================================= */

    const sections = [
        $(".information"),
        $(".products")
    ].filter(Boolean);

    if (!reducedMotion) {

        sections.forEach(section => {

            gsap.fromTo(section, {
                y: 35
            }, {
                y: 0,
                ease: "none",

                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "top 35%",
                    scrub: 0.6
                }
            });

        });

    }

    /* =================================================
       09 — REVELAÇÃO DOS TÍTULOS
    ================================================= */

    const headings = $$(".section-heading, .products-heading");

    if (!reducedMotion) {

        headings.forEach(heading => {

            const eyebrow = $(".eyebrow", heading);
            const title = $("h2", heading);
            const paragraph = $("p", heading);

            const timeline = gsap.timeline({

                scrollTrigger: {
                    trigger: heading,
                    start: "top 85%",
                    once: true
                }

            });

            if (eyebrow) {

                timeline.from(eyebrow, {
                    opacity: 0,
                    y: 15,
                    duration: 0.65
                });

            }

            if (title) {

                timeline.from(title, {
                    opacity: 0,
                    y: 40,
                    duration: 0.95,
                    ease: "power4.out"
                }, "-=0.3");

            }

            if (paragraph) {

                timeline.from(paragraph, {
                    opacity: 0,
                    y: 18,
                    duration: 0.7
                }, "-=0.5");

            }

        });

    }

    /* =================================================
       10 — AVISO IMPORTANTE
    ================================================= */

    const notice = $(".important-notice");

    if (!reducedMotion && notice) {

        const noticeHeading = $(".notice-heading", notice);
        const noticeParagraphs = $$(".notice-content p", notice);

        const timeline = gsap.timeline({

            scrollTrigger: {
                trigger: notice,
                start: "top 85%",
                once: true
            }

        });

        timeline
            .from(notice, {
                opacity: 0,
                y: 35,
                duration: 0.85
            })
            .from(noticeHeading, {
                opacity: 0,
                x: -20,
                duration: 0.7
            }, "-=0.45")
            .from(noticeParagraphs, {
                opacity: 0,
                y: 15,
                stagger: 0.12,
                duration: 0.65
            }, "-=0.35");

    }

    /* =================================================
       11 — ETAPAS DE COMPRA
    ================================================= */

    const purchaseGrid = $(".purchase-grid");
    const purchaseSteps = $$(".purchase-step");

    if (!reducedMotion && purchaseGrid && purchaseSteps.length) {

        gsap.from(purchaseSteps, {

            opacity: 0,
            y: 40,
            stagger: 0.13,
            duration: 0.9,
            ease: "power4.out",

            scrollTrigger: {
                trigger: purchaseGrid,
                start: "top 85%",
                once: true
            }

        });

    }

    /* =================================================
       12 — PAGAMENTO E ENTREGA
    ================================================= */

    const deliveryGrid = $(".delivery-grid");
    const deliveryCards = $$(".delivery-detail");

    if (!reducedMotion && deliveryGrid && deliveryCards.length) {

        gsap.from(deliveryCards, {

            opacity: 0,
            y: 35,
            stagger: 0.12,
            duration: 0.85,

            scrollTrigger: {
                trigger: deliveryGrid,
                start: "top 85%",
                once: true
            }

        });

    }

    /* =================================================
       13 — CHAMADA PARA OS PRODUTOS
    ================================================= */

    const informationCTA = $(".information-cta");

    if (!reducedMotion && informationCTA) {

        gsap.from(informationCTA, {

            opacity: 0,
            y: 30,
            duration: 0.9,

            scrollTrigger: {
                trigger: informationCTA,
                start: "top 88%",
                once: true
            }

        });

    }

    /* =================================================
       14 — CARDS DE PRODUTOS
    ================================================= */

    const productGrid = $(".product-grid");
    const productCards = $$(".product-card");

    if (!reducedMotion && productGrid && productCards.length) {

        gsap.from(productCards, {

            opacity: 0,
            y: 55,
            scale: 0.97,
            stagger: 0.14,
            duration: 1,
            ease: "power4.out",

            scrollTrigger: {
                trigger: productGrid,
                start: "top 85%",
                once: true
            }

        });

    }

    /* =================================================
       15 — PARALLAX DAS IMAGENS
    ================================================= */

    if (!reducedMotion) {

        $$(".product-image img").forEach(img => {

            gsap.fromTo(img, {
                scale: 1.08
            }, {
                scale: 1,
                ease: "none",

                scrollTrigger: {
                    trigger: img,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.7
                }

            });

        });

    }

    /* =================================================
       16 — INTERAÇÃO DOS CARDS
    ================================================= */

    if (!reducedMotion && finePointer) {

        productCards.forEach(card => {

            const image = $(".product-image img", card);

            card.addEventListener("mouseenter", () => {

                if (image) {

                    gsap.to(image, {
                        scale: 1.06,
                        duration: 0.65,
                        ease: "power2.out",
                        overwrite: "auto"
                    });

                }

            });

            card.addEventListener("mouseleave", () => {

                if (image) {

                    gsap.to(image, {
                        scale: 1,
                        duration: 0.65,
                        ease: "power2.out",
                        overwrite: "auto"
                    });

                }

            });

        });

    }

    /* =================================================
       17 — BOTÕES
    ================================================= */

    if (!reducedMotion && finePointer) {

        $$(".main-button, .buy-button").forEach(button => {

            button.addEventListener("mouseenter", () => {

                gsap.to(button, {
                    y: -3,
                    duration: 0.25,
                    ease: "power2.out"
                });

            });

            button.addEventListener("mouseleave", () => {

                gsap.to(button, {
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });

            });

        });

    }

    /* =================================================
       18 — RODAPÉ
    ================================================= */

    const footer = $(".footer");

    if (!reducedMotion && footer) {

        gsap.from(footer, {

            opacity: 0,
            y: 30,
            duration: 1,

            scrollTrigger: {
                trigger: footer,
                start: "top 92%",
                once: true
            }

        });

    }

    /* =================================================
       19 — PROTEÇÃO CONTRA MENU ABERTO
    ================================================= */

    document.addEventListener("click", event => {

        if (
            menuOpen &&
            menuOverlay &&
            !menuOverlay.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            // O menu fecha pelo botão, links ou tecla Escape.
            // Cliques externos não interrompem a navegação.
        }

    });

    /* =================================================
       20 — ATUALIZAÇÃO RESPONSIVA
    ================================================= */

    let refreshFrame;

    function refreshAnimations() {

        cancelAnimationFrame(refreshFrame);

        refreshFrame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

    }

    window.addEventListener("load", refreshAnimations);

    window.addEventListener("orientationchange", () => {
        setTimeout(refreshAnimations, 300);
    });

    window.addEventListener("resize", () => {
        refreshAnimations();
    }, { passive: true });

    /* =================================================
       21 — ESTADO INICIAL ACESSÍVEL
    ================================================= */

    if (reducedMotion) {

        gsap.set([
            ".hero-content",
            ".hero-footer",
            ".important-notice",
            ".purchase-step",
            ".delivery-detail",
            ".information-cta",
            ".product-card",
            ".footer"
        ], {
            clearProps: "all"
        });

        gsap.set(".product-image img", {
            clearProps: "all"
        });

    }

    /* =================================================
       22 — FINALIZAÇÃO
    ================================================= */

    refreshAnimations();

    console.log(
        "FREE FIRE — Cinematic Experience 2.0 carregada."
    );

});
