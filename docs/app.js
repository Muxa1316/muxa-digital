// MUXA DIGITAL — Multilingual Interactive Experience

document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // TRANSLATIONS
    // ==============================

    const translations = {

        ru: {
            nav_services: "Услуги",
            nav_about: "О студии",
            nav_contact: "Контакты",
            header_button: "Обсудить проект ↗",
            hero_description: "Создаём цифровые продукты,<br>автоматизируем процессы<br>и превращаем идеи в технологии.",
            discover: "ИССЛЕДОВАТЬ УСЛУГИ",

            services_title: 'НАША ЭКСПЕРТИЗА<span>.</span>',
            service_telegram: "Разработка Telegram-ботов и Mini Apps.",
            service_ai: "Интеграция искусственного интеллекта.",
            service_python: "Программы, скрипты и индивидуальные решения.",
            service_automation: "Автоматизация бизнес-процессов.",
            service_web: "Современные сайты и веб-приложения.",

            about_description: "MUXA DIGITAL — независимая цифровая студия, создающая технологические решения для бизнеса. От первой идеи до готового продукта.",
            contact_description: "Есть идея? Давай превратим её в реальность.",
            contact_button: "ОБСУДИТЬ ПРОЕКТ ↗",

            modal_label: "MUXA DIGITAL / НОВЫЙ ПРОЕКТ",
            modal_title: "ДАВАЙТЕ<br>СОЗДАДИМ.",
            label_name: "ВАШЕ ИМЯ",
            placeholder_name: "Как к вам обращаться?",
            label_contact: "ТЕЛЕГРАМ ИЛИ ДРУГОЙ КОНТАКТ",
            placeholder_contact: "@username или контакт",
            label_service: "УСЛУГА",
            select_service: "Выберите услугу",
            individual_project: "Индивидуальный проект",
            label_description: "ОПИШИТЕ ПРОЕКТ",
            placeholder_description: "Что необходимо разработать?",
            submit_button: "ОТПРАВИТЬ ЗАЯВКУ ↗",
            form_note: "Заполните форму, чтобы отправить заявку.",

            required: "Заполните все поля.",
            sending: "ОТПРАВКА...",
            success: "ЗАЯВКА УСПЕШНО ОТПРАВЛЕНА.",
            error: "Не удалось отправить заявку. Проверьте подключение сервера.",
            server_error: "Ошибка отправки"
        },

        en: {
            nav_services: "Services",
            nav_about: "About",
            nav_contact: "Contact",
            header_button: "Discuss a project ↗",
            hero_description: "We create digital products,<br>automate processes<br>and turn ideas into technology.",
            discover: "EXPLORE SERVICES",

            services_title: 'OUR EXPERTISE<span>.</span>',
            service_telegram: "Telegram bots and Mini Apps development.",
            service_ai: "Artificial intelligence integration.",
            service_python: "Programs, scripts and custom solutions.",
            service_automation: "Business process automation.",
            service_web: "Modern websites and web applications.",

            about_description: "MUXA DIGITAL is an independent digital studio creating technological solutions for businesses. From the first idea to the finished product.",
            contact_description: "Have an idea? Let's turn it into reality.",
            contact_button: "DISCUSS PROJECT ↗",

            modal_label: "MUXA DIGITAL / NEW PROJECT",
            modal_title: "LET'S<br>CREATE.",
            label_name: "YOUR NAME",
            placeholder_name: "What should we call you?",
            label_contact: "TELEGRAM OR OTHER CONTACT",
            placeholder_contact: "@username or contact",
            label_service: "SERVICE",
            select_service: "Choose a service",
            individual_project: "Individual project",
            label_description: "DESCRIBE YOUR PROJECT",
            placeholder_description: "What would you like us to develop?",
            submit_button: "SEND REQUEST ↗",
            form_note: "Fill out the form to submit your request.",

            required: "Please fill in all fields.",
            sending: "SENDING...",
            success: "REQUEST SUCCESSFULLY SENT.",
            error: "Failed to send request. Check the server connection.",
            server_error: "Sending error"
        },

        uz: {
            nav_services: "Xizmatlar",
            nav_about: "Studio haqida",
            nav_contact: "Aloqa",
            header_button: "Loyihani muhokama qilish ↗",
            hero_description: "Raqamli mahsulotlar yaratamiz,<br>jarayonlarni avtomatlashtiramiz<br>va g‘oyalarni texnologiyaga aylantiramiz.",
            discover: "XIZMATLARNI KO‘RISH",

            services_title: 'BIZNING TAJRIBAMIZ<span>.</span>',
            service_telegram: "Telegram botlar va Mini Apps ishlab chiqish.",
            service_ai: "Sun’iy intellekt integratsiyasi.",
            service_python: "Dasturlar, skriptlar va maxsus yechimlar.",
            service_automation: "Biznes jarayonlarini avtomatlashtirish.",
            service_web: "Zamonaviy saytlar va veb-ilovalar.",

            about_description: "MUXA DIGITAL — biznes uchun texnologik yechimlar yaratadigan mustaqil raqamli studiya. Birinchi g‘oyadan tayyor mahsulotgacha.",
            contact_description: "G‘oyangiz bormi? Uni haqiqatga aylantiramiz.",
            contact_button: "LOYIHANI MUHOKAMA QILISH ↗",

            modal_label: "MUXA DIGITAL / YANGI LOYIHA",
            modal_title: "KELING,<br>YARATAMIZ.",
            label_name: "ISMINGIZ",
            placeholder_name: "Ismingizni kiriting",
            label_contact: "TELEGRAM YOKI BOSHQA ALOQA",
            placeholder_contact: "@username yoki kontakt",
            label_service: "XIZMAT",
            select_service: "Xizmatni tanlang",
            individual_project: "Individual loyiha",
            label_description: "LOYIHANGIZNI TASVIRLANG",
            placeholder_description: "Nima ishlab chiqish kerak?",
            submit_button: "ARIZA YUBORISH ↗",
            form_note: "Ariza yuborish uchun shaklni to‘ldiring.",

            required: "Barcha maydonlarni to‘ldiring.",
            sending: "YUBORILMOQDA...",
            success: "ARIZA MUVAFFAQIYATLI YUBORILDI.",
            error: "Arizani yuborib bo‘lmadi. Server ulanishini tekshiring.",
            server_error: "Yuborishda xatolik"
        }
    };

    // ==============================
    // LANGUAGE SYSTEM
    // ==============================

    let currentLanguage = "ru";

    try {
        const savedLanguage = localStorage.getItem("muxa_language");

        if (savedLanguage && translations[savedLanguage]) {
            currentLanguage = savedLanguage;
        }
    } catch (error) {
        console.warn("MUXA: Language storage unavailable.");
    }

    function translatePage(language) {

        if (!translations[language]) return;

        currentLanguage = language;

        const dictionary = translations[language];

        document.documentElement.lang = language;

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

        document.querySelectorAll("[data-lang]").forEach(button => {

            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        try {
            localStorage.setItem("muxa_language", language);
        } catch (error) {
            console.warn("MUXA: Could not save language.");
        }
    }

    document.querySelectorAll("[data-lang]").forEach(button => {

        button.addEventListener("click", () => {
            translatePage(button.dataset.lang);
        });
    });

    translatePage(currentLanguage);

    // ==============================
    // SCROLL ANIMATIONS
    // ==============================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });

        }, { threshold: 0.12 });

        document.querySelectorAll(
            ".service, .section-top, .about h2, .contact h2, .about p"
        ).forEach(element => {

            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    // ==============================
    // MODAL
    // ==============================

    const modal = document.getElementById("orderModal");
    const form = document.getElementById("orderForm");
    const message = document.getElementById("formMessage");
    const serviceSelect = document.getElementById("serviceSelect");

    if (!modal || !form || !message || !serviceSelect) {
        console.error("MUXA: Не найдены элементы формы.");
        return;
    }

    function openModal(service = "") {

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

        if (service) {

            const option = [...serviceSelect.options].find(
                item => item.value === service
            );

            if (option) {
                serviceSelect.value = option.value;
            }
        }
    }

    function closeModal() {

        modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    // Service cards

    document.querySelectorAll(".service").forEach(card => {

        card.addEventListener("click", () => {

            const service = card.dataset.service;

            openModal(service || "");
        });
    });

    // Buttons

    document.querySelectorAll(
        ".contact-button, .header-button"
    ).forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();
            openModal();
        });
    });

    // Close button

    const closeButton = document.querySelector(".modal-close");

    if (closeButton) {
        closeButton.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeModal();
        }
    });

    // ==============================
    // TELEGRAM ORDER SUBMISSION
    // ==============================

    form.addEventListener("submit", async event => {

        event.preventDefault();

        const button = form.querySelector('button[type="submit"]');

        const order = {
            name: document.getElementById("clientName").value.trim(),
            contact: document.getElementById("clientContact").value.trim(),
            service: serviceSelect.value,
            description: document.getElementById("description").value.trim()
        };

        const dictionary = translations[currentLanguage];

        if (
            !order.name ||
            !order.contact ||
            !order.service ||
            !order.description
        ) {
            message.textContent = dictionary.required;
            return;
        }

        button.disabled = true;
        button.textContent = dictionary.sending;
        message.textContent = "";

        try {

            const response = await fetch(
                "https://muxa-digital.onrender.com/api/order",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(order)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || dictionary.server_error);
            }

            message.textContent = dictionary.success;

            form.reset();

            serviceSelect.value = "";

        } catch (error) {

            console.error("MUXA order error:", error);

            message.textContent = dictionary.error;

        } finally {

            button.disabled = false;
            button.textContent = dictionary.submit_button;
        }
    });

    console.log("MUXA DIGITAL — Interface loaded successfully.");
});

    console.log("MUXA DIGITAL — Interface loaded successfully.");
});
