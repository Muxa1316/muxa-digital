// MUXA DIGITAL — Interactive Experience

document.addEventListener("DOMContentLoaded", () => {

    // Scroll animations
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

    // Modal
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
                item => item.value === service || item.textContent === service
            );

            if (option) serviceSelect.value = option.value;
        }
    }

    function closeModal() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    // Service cards
    document.querySelectorAll(".service").forEach(card => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h3")?.textContent.trim();
            openModal(title || "");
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
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeModal();
    });

    // Telegram order submission
    form.addEventListener("submit", async event => {
        event.preventDefault();

        const button = form.querySelector('button[type="submit"]');

        const order = {
            name: document.getElementById("clientName").value.trim(),
            contact: document.getElementById("clientContact").value.trim(),
            service: serviceSelect.value,
            description: document.getElementById("description").value.trim()
        };

        if (!order.name || !order.contact ||
            !order.service || !order.description) {
            message.textContent = "Заполните все поля.";
            return;
        }

        button.disabled = true;
        button.textContent = "ОТПРАВКА...";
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
                throw new Error(result.message || "Ошибка отправки");
            }

            message.textContent = "ЗАЯВКА УСПЕШНО ОТПРАВЛЕНА.";
            form.reset();

        } catch (error) {
            console.error("MUXA order error:", error);

            message.textContent =
                "Не удалось отправить заявку. Проверьте подключение сервера.";

        } finally {
            button.disabled = false;
            button.textContent = "ОТПРАВИТЬ ЗАЯВКУ";
        }
    });

    console.log("MUXA DIGITAL — Interface loaded successfully.");
});
