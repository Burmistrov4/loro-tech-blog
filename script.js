"use strict";

const LoroTech = {

    /* =========================
       DATA (ARTÍCULOS COMPLETOS)
    ========================= */
    data: [
        {
            id: 1,
            title: "HTML Semántico y Accesibilidad",
            category: "HTML",
            author: "Lorenzo Valentín Roca",
            date: "27/06/2026",
            content: "El HTML semántico no es solo para el SEO, es vital para los lectores de pantalla. Aprende a estructurar un documento web correctamente usando etiquetas como <article>, <aside> y <nav> en lugar de abusar de los <div>."
        },
        {
            id: 2,
            title: "Formularios HTML5 Avanzados",
            category: "HTML",
            author: "Lorenzo Valentín Roca",
            date: "25/06/2026",
            content: "Descubre cómo usar validaciones nativas del navegador, inputs específicos como 'email' o 'date', y atributos como 'pattern' para crear formularios seguros sin depender excesivamente de JavaScript desde el minuto uno."
        },
        {
            id: 3,
            title: "CSS Grid vs Flexbox: ¿Cuándo usar cuál?",
            category: "CSS",
            author: "Lorenzo Valentín Roca",
            date: "20/06/2026",
            content: "Flexbox es ideal para alineaciones en una sola dimensión (filas o columnas), mientras que CSS Grid brilla en layouts bidimensionales complejos. Analizamos casos de uso reales para combinarlos con éxito."
        },
        {
            id: 4,
            title: "Variables CSS (Custom Properties)",
            category: "CSS",
            author: "Lorenzo Valentín Roca",
            date: "15/06/2026",
            content: "Aprende a crear sistemas de diseño dinámicos y modos oscuros eficientes utilizando variables nativas de CSS en el selector :root, eliminando la necesidad de preprocesadores pesados como SASS."
        },
        {
            id: 5,
            title: "Manipulación del DOM Eficiente",
            category: "JS",
            author: "Lorenzo Valentín Roca",
            date: "10/06/2026",
            content: "Modificar el DOM es una de las operaciones más lentas en el navegador. Descubre técnicas como los 'Document Fragments' y la delegación de eventos para optimizar el rendimiento de tu aplicación web."
        },
        {
            id: 6,
            title: "Asincronía en JS: Fetch, Async y Await",
            category: "JS",
            author: "Lorenzo Valentín Roca",
            date: "05/06/2026",
            content: "Dejamos atrás los callbacks y promesas crudas. Una guía paso a paso para consumir APIs externas y manejar errores de red de forma limpia utilizando bloques try/catch y sintaxis asíncrona moderna."
        },
        {
            id: 7,
            title: "SEO Técnico: Core Web Vitals",
            category: "SEO",
            author: "Lorenzo Valentín Roca",
            date: "01/06/2026",
            content: "Google ahora penaliza páginas lentas. Aprende a medir y optimizar el LCP (Largest Contentful Paint), FID (First Input Delay) y CLS (Cumulative Layout Shift) para escalar posiciones en las búsquedas."
        },
        {
            id: 8,
            title: "Optimización de Metadatos y Open Graph",
            category: "SEO",
            author: "Lorenzo Valentín Roca",
            date: "28/05/2026",
            content: "No basta con aparecer en Google, debes verte bien cuando comparten tus enlaces en redes sociales. Guía para implementar etiquetas de Twitter Cards y Open Graph en el <head> de tus proyectos."
        }
    ],

    /* =========================
       INIT
    ========================= */
    init() {
        this.cacheDOM();
        this.theme.init();
        // Si estamos en la página principal, inicializamos componentes de inicio
        if (this.dom.articlesContainer) {
            this.menu.init();
            this.scroll.init();
            this.smoothScroll.init();
            this.render.init();
            this.search.init();
            this.filters.init();
            this.observer.init();
            this.animations.init();
            this.favorites.init();
            this.reader.init();
            this.newsletter.init();
        }
    },

    /* =========================
       CACHE DOM
    ========================= */
    cacheDOM() {
        this.dom = {
            menu: document.querySelector(".nav"),
            menuToggle: document.getElementById("menuToggle"),
            themeToggle: document.getElementById("themeToggle"),
            backToTop: document.getElementById("backToTop"),
            searchInput: document.getElementById("searchInput"),
            articlesContainer: document.getElementById("articlesContainer"),
            navLinks: document.querySelectorAll(".nav a")
        };
    },

    /* =========================
       THEME (DARK / LIGHT)
    ========================= */
    theme: {

        init() {

            const saved = localStorage.getItem("theme");

            if (saved === "dark") {
                document.body.classList.add("dark");
                LoroTech.dom.themeToggle.textContent = "☀️";
            }

            LoroTech.dom.themeToggle.addEventListener("click", () => {

                document.body.classList.toggle("dark");

                const isDark = document.body.classList.contains("dark");

                localStorage.setItem("theme", isDark ? "dark" : "light");

                LoroTech.dom.themeToggle.textContent = isDark ? "☀️" : "🌙";

            });

        }

    },

    /* =========================
       MENU HAMBURGUESA
    ========================= */
    menu: {

        init() {

            const btn = LoroTech.dom.menuToggle;
            const nav = LoroTech.dom.menu;

            btn.addEventListener("click", () => {

                nav.classList.toggle("open");
                btn.classList.toggle("active");

                const expanded = btn.getAttribute("aria-expanded") === "true";
                btn.setAttribute("aria-expanded", !expanded);

            });

            LoroTech.dom.navLinks.forEach(link => {

                link.addEventListener("click", () => {
                    nav.classList.remove("open");
                    btn.classList.remove("active");
                });

            });

        }

    },

    /* =========================
       SCROLL (BACK TO TOP)
    ========================= */
    scroll: {

        init() {

            window.addEventListener("scroll", () => {

                const btn = LoroTech.dom.backToTop;

                if (window.scrollY > 300) {
                    btn.classList.add("show");
                } else {
                    btn.classList.remove("show");
                }

            });

            LoroTech.dom.backToTop.addEventListener("click", () => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            });

        }

    },

    /* =========================
       SMOOTH SCROLL NAV
    ========================= */
    smoothScroll: {

        init() {

            LoroTech.dom.navLinks.forEach(link => {

                link.addEventListener("click", (e) => {

                    const target = document.querySelector(link.getAttribute("href"));

                    if (target) {
                        e.preventDefault();

                        target.scrollIntoView({
                            behavior: "smooth"
                        });
                    }

                });

            });

        }

    },

    /* =========================
       RENDER ARTÍCULOS
    ========================= */
    render: {
        init() {
            this.paint(LoroTech.data);
        },

        paint(data) {
            const container = LoroTech.dom.articlesContainer;
            if (!container) return; // Evita errores si no estamos en index.html
            
            container.innerHTML = "";
            
            data.forEach(article => {
                const el = document.createElement("article");
                el.className = "card reveal";
                
                // Aquí agregamos el enlace que pasa el ID por la URL
                el.innerHTML = `
                    <h2>${article.title}</h2>
                    <p class="meta">👤 ${article.author} | 📅 ${article.date}</p>
                    <p>${article.content.substring(0, 100)}...</p>
                    <span class="tag">${article.category}</span>
                    <br>
                    <a href="articulo.html?id=${article.id}" class="btn-leer">Leer artículo ➔</a>
                `;
                container.appendChild(el);
            });
            
            if (LoroTech.animations) {
                LoroTech.animations.init();
           }
        }   
    },

    /* =========================
       BUSCADOR EN TIEMPO REAL
    ========================= */
    search: {

        init() {

            const input = LoroTech.dom.searchInput;

            input.addEventListener("input", (e) => {

                const q = e.target.value.toLowerCase();

                const filtered = LoroTech.data.filter(article =>
                    article.title.toLowerCase().includes(q) ||
                    article.content.toLowerCase().includes(q) ||
                    article.category.toLowerCase().includes(q)
                );

                LoroTech.render.paint(filtered);

            });

        }

    },

    /* =========================
       FILTROS POR CATEGORÍA
    ========================= */
    filters: {

        init() {

            document.querySelectorAll("[data-category]")
                .forEach(btn => {

                    btn.addEventListener("click", () => {

                        const cat = btn.dataset.category;

                        if (cat === "ALL") {
                            LoroTech.render.paint(LoroTech.data);
                        } else {
                            const filtered = LoroTech.data.filter(a => a.category === cat);
                            LoroTech.render.paint(filtered);
                        }

                    });

                });

        }

    },

    /* =========================
       SCROLL SPY (SECCIÓN ACTIVA)
    ========================= */
    observer: {

        init() {

            const sections = document.querySelectorAll("section, footer");

            const observer = new IntersectionObserver((entries) => {

                entries.forEach(entry => {

                    const id = entry.target.id;

                    const link = document.querySelector(`.nav a[href="#${id}"]`);

                    if (link && entry.isIntersecting) {

                        LoroTech.dom.navLinks.forEach(a => a.classList.remove("active"));

                        link.classList.add("active");

                    }

                });

            }, { threshold: 0.4 });

            sections.forEach(sec => observer.observe(sec));

        }

    },

    /* =========================
       ANIMACIONES SCROLL
    ========================= */
    animations: {

        init() {

            const elements = document.querySelectorAll(".reveal");

            const observer = new IntersectionObserver((entries, obs) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        obs.unobserve(entry.target);
                    }

                });

            }, { threshold: 0.2 });

            elements.forEach(el => observer.observe(el));

        }

    },

    /* =========================
       FAVORITOS (LOCALSTORAGE)
    ========================= */
    favorites: {

        init() {

            document.addEventListener("click", (e) => {

                if (!e.target.classList.contains("fav-btn")) return;

                const id = Number(e.target.dataset.id);

                let favs = JSON.parse(localStorage.getItem("favorites")) || [];

                if (favs.includes(id)) {

                    favs = favs.filter(f => f !== id);
                    e.target.textContent = "☆ Guardar";

                } else {

                    favs.push(id);
                    e.target.textContent = "★ Guardado";

                }

                localStorage.setItem("favorites", JSON.stringify(favs));

            });

        }

    },

    /* =========================
       MODO LECTURA
    ========================= */
    reader: {

        init() {

            const btn = document.getElementById("readerMode");

            btn.addEventListener("click", () => {

                document.body.classList.toggle("reader-mode");

            });

        }

    },

    /* =========================
       NEWSLETTER
    ========================= */
    newsletter: {

        init() {

            const input = document.getElementById("emailInput");
            const btn = document.getElementById("subscribeBtn");
            const msg = document.getElementById("msg");

            btn.addEventListener("click", () => {

                const email = input.value.trim();

                const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!regex.test(email)) {

                    msg.textContent = "Correo inválido";
                    msg.style.color = "red";
                    return;

                }

                msg.textContent = "Suscripción exitosa ✔";
                msg.style.color = "green";

                input.value = "";

            });

        }

    }

};

/* =========================
   START APP
========================= */
document.addEventListener("DOMContentLoaded", () => {
    LoroTech.init();
});
