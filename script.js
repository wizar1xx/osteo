document.addEventListener("DOMContentLoaded", () => {
    // 1. Полоса прогресса прокрутки сверху и тень у шапки
    const progressBar = document.getElementById("scroll-progress");
    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${scrolled}%`;

        if (scrollTop > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 2. Мобильное меню (бургер)
    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");

    burger.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });

    // 3. 3D-наклон карточки на главном экране при наведении мыши
    const tiltCard = document.getElementById("tilt-card");
    if (tiltCard && window.innerWidth > 960) {
        tiltCard.addEventListener("mousemove", (e) => {
            const rect = tiltCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            tiltCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        tiltCard.addEventListener("mouseleave", () => {
            tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
        });
    }

    // 4. Плавное появление блоков при прокрутке
    const reveals = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(el => revealObserver.observe(el));

    // 5. Интерактивный калькулятор услуг в прайсе
    const priceRows = document.querySelectorAll(".price-row");
    const calcBar = document.getElementById("calc-bar");
    const calcCount = document.getElementById("calc-count");
    const calcTotal = document.getElementById("calc-total");
    const calcGo = document.getElementById("calc-go");
    const selectedSummary = document.getElementById("selected-summary");
    const bookingSection = document.getElementById("booking");

    let selectedServices = [];

    function updateCalculator() {
        const count = selectedServices.length;
        const total = selectedServices.reduce((sum, item) => sum + item.price, 0);

        if (count > 0) {
            calcBar.classList.add("visible");
            calcCount.textContent = `Выбрано услуг: ${count}`;
            calcTotal.textContent = `Итого: ${total.toLocaleString("ru-RU")} ₽`;

            const listText = selectedServices
                .map((item, idx) => `${idx + 1}. ${item.name} (${item.price.toLocaleString("ru-RU")} ₽)`)
                .join("\n");
            selectedSummary.value = `${listText}\nОбщая сумма: ${total.toLocaleString("ru-RU")} ₽`;
        } else {
            calcBar.classList.remove("visible");
            selectedSummary.value = "";
        }
    }

    priceRows.forEach(row => {
        const btn = row.querySelector(".pick-btn");
        const name = row.dataset.name;
        const price = Number(row.dataset.price);

        btn.addEventListener("click", () => {
            const existsIndex = selectedServices.findIndex(item => item.name === name);

            if (existsIndex === -1) {
                selectedServices.push({ name, price });
                row.classList.add("selected");
                btn.textContent = "✓ Выбрано";
            } else {
                selectedServices.splice(existsIndex, 1);
                row.classList.remove("selected");
                btn.textContent = "+ Добавить";
            }

            updateCalculator();
        });
    });

    calcGo.addEventListener("click", () => {
        bookingSection.scrollIntoView({ behavior: "smooth" });
    });

    // 6. Отправка заявки в WhatsApp
    const phone = "79381241919";
    const baseUrl = "https://whatsapp.com";

    const floatBtn = document.getElementById("wa-float-btn");
    floatBtn.addEventListener("click", () => {
        const msg = encodeURIComponent("Здравствуйте, Оксана! Хочу записаться к вам на приём.");
        window.open(`${baseUrl}?phone=${phone}&text=${msg}`, "_blank");
    });

    const form = document.getElementById("booking-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("client-name").value.trim();
        const services = selectedSummary.value.trim();
        const note = document.getElementById("client-note").value.trim();

        let text = `Здравствуйте, Оксана! Меня зовут ${name}.`;
        if (services) {
            text += `\n\nВыбранные услуги:\n${services}`;
        } else {
            text += `\nХочу записаться на приём.`;
        }
        if (note) {
            text += `\n\nКомментарий: ${note}`;
        }

        window.open(`${baseUrl}?phone=${phone}&text=${encodeURIComponent(text)}`, "_blank");
    });
});
