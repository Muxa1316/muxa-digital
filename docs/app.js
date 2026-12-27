// MUXA DIGITAL — MAIN SCRIPT

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const API_URL = "https://muxa-digital.onrender.com/api/order";

    // =========================
    // TRANSLATIONS
    // =========================

    const translations = {
        ru: {
            nav_services: "Услуги",
            nav_about: "О студии",
            nav_contact: "Контакты",
            header_button: "Обсудить проект ↗",

            hero_label: "DIGITAL STUDIO — ОТКРЫТЫ ДЛЯ ПРОЕКТОВ",
            hero_description: "Создаём цифровые продукты,<br>автоматизируем процессы<br>и превращаем идеи в технологии.",
            hero_button: "ИССЛЕДОВАТЬ УСЛУГИ ↓",

            services_label: "01 — ЧТО МЫ ДЕЛАЕМ",
            services_small: "НАШИ УСЛУГИ",
            services_title: "НАША<br>ЭКСПЕРТИЗА.",

            service_telegram: "Разработка Telegram-ботов и Mini Apps.",
            service_ai: "Интеграция искусственного интеллекта.",
            service_python: "Программы, скрипты и индивидуальные решения.",
            service_automation: "Автоматизация бизнес-процессов.",
            service_web: "Современные сайты и веб-приложения.",

            about_label: "02 — О НАС",
            about_small: "СТУДИЯ",
            about_text: "MUXA DIGITAL — независимая цифровая студия, создающая технологические решения для бизнеса. От первой идеи до готового продукта.",

            contact_label: "03 — КОНТАКТЫ",
            contact_small: "ДАВАЙТЕ ОБСУДИМ",
            contact_text: "Есть идея? Давай превратим её в реальность.",
            contact_button: "ОБСУДИТЬ ПРОЕКТ ↗",

            modal_label: "MUXA DIGITAL / НОВЫЙ ПРОЕКТ",
            modal_title: "ДАВАЙТЕ<br>СОЗДАДИМ.",
            name_label: "ВАШЕ ИМЯ",
            name_placeholder: "Как к вам обращаться?",
            contact_label_form: "ТЕЛЕГРАМ ИЛИ ДРУГОЙ КОНТАКТ",
            contact_placeholder: "@username или контакт",
            service_label: "УСЛУГА",
            service_placeholder: "Выберите услугу",
            description_label: "ОПИШИТЕ ПРОЕКТ",
            description_placeholder: "Расскажите о вашей идее...",
            submit_button: "ОТПРАВИТЬ ЗАЯВКУ ↗",
            form_hint: "Заполните форму, чтобы отправить заявку.",

            success_message: "Заявка успешно отправлена!",
            error_message: "Не удалось отправить заявку. Попробуйте позже.",
            required_message: "Заполните все обязательные поля.",
            loading_message: "Отправляем заявку..."
        },

        en: {
            nav_services: "Services",
            nav_about: "About",
            nav_contact: "Contact",
            header_button: "Discuss project ↗",

            hero_label: "DIGITAL STUDIO — AVAILABLE FOR PROJECTS",
            hero_description: "We create digital products,<br>automate processes<br>and turn ideas into technology.",
            hero_button: "EXPLORE SERVICES ↓",

            services_label: "01 — WHAT WE DO",
            services_small: "OUR SERVICES",
            services_title: "OUR<br>EXPERTISE.",

            service_telegram: "Telegram bots and Mini Apps development.",
            service_ai: "Artificial intelligence integration.",
            service_python: "Programs, scripts and custom solutions.",
            service_automation: "Business process automation.",
            service_web: "Modern websites and web applications.",

            about_label: "02 — ABOUT US",
            about_small: "THE STUDIO",
            about_text: "MUXA DIGITAL is an independent digital studio creating technology solutions for businesses. From the first idea to the finished product.",

            contact_label: "03 — CONTACT",
            contact_small: "LET'S TALK",
            contact_text: "Have an idea? Let's turn it into reality.",
            contact_button: "DISCUSS PROJECT ↗",

            modal_label: "MUXA DIGITAL / NEW PROJECT",
            modal_title: "LET'S<br>CREATE.",
            name_label: "YOUR NAME",
            name_placeholder: "What should we call you?",
            contact_label_form: "TELEGRAM OR OTHER CONTACT",
            contact_placeholder: "@username or contact",
            service_label: "SERVICE",
            service_placeholder: "Choose a service",
            description_label: "DESCRIBE YOUR PROJECT",
            description_placeholder: "Tell us about your idea...",
            submit_button: "SEND REQUEST ↗",
            form_hint: "Fill out the form to send your request.",

            success_message: "Your request has been sent successfully!",
            error_message: "Could not send your request. Please try again.",
            required_message: "Please fill in all required fields.",
            loading_message: "Sending your request..."
        },

        uz: {
            nav_services: "Xizmatlar",
            nav_about: "Biz haqimizda",
            nav_contact: "Aloqa",
            header_button: "Loyihani muhokama qilish ↗",

            hero_label: "DIGITAL STUDIO — LOYIHALAR UCHUN OCHIQ",
            hero_description: "Raqamli mahsulotlar yaratamiz,<br>jarayonlarni avtomatlashtiramiz<br>va g‘oyalarni texnologiyaga aylantiramiz.",
            hero_button: "XIZMATLARNI KO‘RISH ↓",

            services_label: "01 — BIZ NIMA QILAMIZ",
            services_small: "BIZNING XIZMATLAR",
            services_title: "BIZNING<br>IMKONIYATLAR.",

            service_telegram: "Telegram botlari va Mini Apps yaratish.",
            service_ai: "Sun'iy intellekt integratsiyasi.",
            service_python: "Dasturlar, skriptlar va maxsus yechimlar.",
            service_automation: "Biznes jarayonlarini avtomatlashtirish.",
            service_web: "Zamonaviy saytlar va veb-ilovalar.",

            about_label: "02 — BIZ HAQIMIZDA",
            about_small: "STUDIYA",
            about_text: "MUXA DIGITAL — biznes uchun texnologik yechimlar yaratuvchi mustaqil raqamli studiya. Birinchi g‘oyadan tayyor mahsulotgacha.",

            contact_label: "03 — ALOQA",
            contact_small: "KELING, MUHOKAMA QILAMIZ",
            contact_text: "G‘oyangiz bormi? Uni haqiqatga aylantiramiz.",
            contact_button: "LOYIHANI MUHOKAMA QILISH ↗",

            modal_label: "MUXA DIGITAL / YANGI LOYIHA",
            modal_title: "KELING,<br>YARATAMIZ.",
            name_label: "ISMINGIZ",
            name_placeholder: "Ismingizni kiriting",
            contact_label_form: "TELEGRAM YOKI BOSHQA ALOQA",
            contact_placeholder: "@username yoki kontakt",
            service_label: "XIZMAT",
            service_placeholder: "Xizmatni tanlang",
            description_label: "LOYIHANGIZNI TASVIFLANG",
            description_placeholder: "G‘oyangiz haqida yozing...",
            submit_button: "SO‘ROV YUBORISH ↗",
            form_hint: "So‘rov yuborish uchun shaklni to‘ldiring.",

            success_message: "So‘rovingiz muvaffaqiyatli yuborildi!",
            error_message: "So‘rov yuborilmadi. Keyinroq urinib ko‘ring.",
            required_message: "Barcha majburiy maydonlarni to‘ldiring.",
            loading_message: "So‘rov yuborilmoqda..."
        }
    };

    // =========================
    // ELEMENTS
    // =========================

    const languageButtons = document.querySelectorAll("[data-lang]");

    const modal = document.getElementById("orderModal");
    const form = document.getElementById("orderForm");

    const nameInput = document.getElementById("clientName");
    const contactInput = document.getElementById("clientContact");
    const serviceSelect = document.getElementById("serviceSelect");
    const descriptionInput = document.getElementById("description");
    const formMessage = document.getElementById("formMessage");

    let currentLanguage = localStorage.getItem("muxa_language") || "ru";

    if (!translations[currentLanguage]) {
        currentLanguage = "ru";
    }

    // =========================
    // LANGUAGE SWITCHER
    // =========================

    function translatePage(language) {
        if (!translations[language]) return;

        currentLanguage = language;
        localStorage.setItem("muxa_language", language);

        document.documentElement.lang = language;

        const dictionary = translations[language];

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (dictionary[key] !== undefined) {
                element.innerHTML = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;

            if (dictionary[key] !== undefined) {
                element.placeholder = dictionary[key];
            }
        });

        languageButtons.forEach(button => {
            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        updateServiceOptions();
    }

    languageButtons.forEach(button => {
        button.addEventListener("click", () => {
            translatePage(button.dataset.lang);
        });
    });

    // =========================
    // SERVICE OPTIONS
    // =========================

    function updateServiceOptions() {
        if (!serviceSelect) return;

        const dictionary = translations[currentLanguage];

        const options = serviceSelect.querySelectorAll("option");

        options.forEach(option => {
            if (option.value === "") {
                option.textContent = dictionary.service_placeholder;
            }

            if (option.value === "Telegram Development") {
                option.textContent = dictionary.service_telegram;
            }

            if (option.value === "AI Solutions") {
                option.textContent = dictionary.service_ai;
            }

            if (option.value === "Python Development") {
                option.textContent = dictionary.service_python;
            }

            if (option.value === "Business Automation") {
                option.textContent = dictionary.service_automation;
            }

            if (option.value === "Web Development") {
                option.textContent = dictionary.service_web;
            }
        });
    }

    // =========================
    // MODAL
    // =========================

    function openModal(service = "") {
        if (!modal) return;

        modal.classList.add("active");
        modal.classList.add("open");

        modal.style.display = "flex";

        document.body.style.overflow = "hidden";

        if (serviceSelect && service) {
            serviceSelect.value = service;
        }
    }

    function closeModal() {
        if (!modal) return;

        modal.classList.remove("active");
        modal.classList.remove("open");

        modal.style.display = "";

        document.body.style.overflow = "";
    }

    // Open modal buttons
    document.querySelectorAll(".service").forEach(card => {
        card.addEventListener("click", event => {
            if (event.target.closest("a")) return;

            const service = card.dataset.service || "";

            openModal(service);
        });
    });

    // Contact buttons
    document.querySelectorAll(".contact-button, .header-button").forEach(button => {
        button.addEventListener("click", event => {
            const href = button.getAttribute("href");

            if (!href || href === "#contact") {
                event.preventDefault();
                openModal();
            }
        });
    });

    // Close button
    document.querySelectorAll(".modal-close").forEach(button => {
        button.addEventListener("click", closeModal);
    });

    // Click outside modal
    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                closeModal();
            }
        });
    }

    // Escape key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // =========================
    // FORM SUBMISSION
    // =========================

    if (form) {
        form.addEventListener("submit", async event => {
            event.preventDefault();

            const dictionary = translations[currentLanguage];

            const name = nameInput?.value.trim() || "";
            const contact = contactInput?.value.trim() || "";
            const service = serviceSelect?.value || "";
            const description = descriptionInput?.value.trim() || "";

            if (!name || !contact || !service) {
                if (formMessage) {
                    formMessage.textContent = dictionary.required_message;
                }
                return;
            }

            const submitButton = form.querySelector('[type="submit"]');

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = dictionary.loading_message;
            }

            if (formMessage) {
                formMessage.textContent = "";
            }

            try {
                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        contact,
                        service,
                        description
                    })
                });

                if (!response.ok) {
                    throw new Error("Server error: " + response.status);
                }

                if (formMessage) {
                    formMessage.textContent = dictionary.success_message;
                }

                form.reset();

                setTimeout(() => {
                    closeModal();

                    if (formMessage) {
                        formMessage.textContent = "";
                    }
                }, 2000);

            } catch (error) {
                console.error("MUXA DIGITAL:", error);

                if (formMessage) {
                    formMessage.textContent = dictionary.error_message;
                }

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = dictionary.submit_button;
                }
            }
        });
    }

    // =========================
    // SCROLL ANIMATIONS
    // =========================

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        document.querySelectorAll(
            ".service, .section-top, .about h2, .about p, .contact h2"
        ).forEach(element => {
            observer.observe(element);
        });
    } else {
        document.querySelectorAll(
            ".service, .section-top, .about h2, .about p, .contact h2"
        ).forEach(element => {
            element.classList.add("visible");
        });
    }

    // =========================
    // START
    // =========================

    translatePage(currentLanguage);

    console.log("MUXA DIGITAL: script loaded successfully");
});
