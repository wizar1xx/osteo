document.addEventListener("DOMContentLoaded", () => {
    // 1. Полоса прогресса прокрутки сверху и тень у шапки
    const progressBar = document.getElementById("scroll-progress");
    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) progressBar.style.width = `${scrolled}%`;

        if (header) {
            if (scrollTop > 20) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    });

    // 2. Мобильное меню (бургер)
    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");

    if (burger && nav) {
        burger.addEventListener("click", () => {
            nav.classList.toggle("open");
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
            });
        });
    }

    // 3. 3D-наклон карточки с фото мамы при наведении мыши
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

    // 5. Интерактивная карта тела (клик по точкам)
    const zoneData = {
        head: {
            badge: "Зона 01 • Голова и шея",
            title: "Головные боли, мигрени и напряжение в шее",
            desc: "Часто причина не в самой голове, а в зажатом затылочном нерве, смещении шейных позвонков или спазме диафрагмы.",
            fix: "Мягкая остеопатическая разгрузка основания черепа и освобождение нервных окончаний за 1–2 сеанса."
        },
        jaw: {
            badge: "Зона 02 • Челюсть и лицо (ВНЧС)",
            title: "Щелчки в челюсти, бруксизм и отёки лица",
            desc: "Спазм жевательных мышц блокирует лимфоотток, вызывает асимметрию лица и тянет за собой всю шею.",
            fix: "Остеолифтинг и глубокая проработка височно-нижнечелюстного сустава без боли."
        },
        back: {
            badge: "Зона 03 • Спина и плечи",
            title: "Сутулость, боль между лопаток и зажим в плече",
            desc: "Боль в плече или грудном отделе часто оказывается компенсацией перекоса таза или старой травмы.",
            fix: "Кинезиологическое мышечное тестирование и балансировка всего позвоночника."
        },
        belly: {
            badge: "Зона 04 • Живот и биохимия",
            title: "Вздутие, тяжесть, хроническая усталость",
            desc: "Спазм внутренних органов и скрытая непереносимость продуктов забирают до 70% энергии организма.",
            fix: "Висцеральная коррекция, разбор анализов и тестирование пищевых аллергенов."
        },
        pelvis: {
            badge: "Зона 05 • Таз и поясница",
            title: "Прострелы в пояснице и боли в крестце",
            desc: "Таз — фундамент тела. Малейший перекос вызывает постоянную перегрузку поясничного отдела и ног.",
            fix: "Мягкое выравнивание костей таза и снятие глубоких мышечных зажимов."
        }
    };

    const hotspots = document.querySelectorAll(".hotspot");
    const zoneCard = document.getElementById("zone-card");

    hotspots.forEach(spot => {
        spot.addEventListener("click", () => {
            hotspots.forEach(s => s.classList.remove("active"));
            spot.classList.add("active");

            const info = zoneData[spot.dataset.zone];
            if (info && zoneCard) {
                zoneCard.style.opacity = "0";
                zoneCard.style.transform = "translateY(8px)";
                setTimeout(() => {
                    document.getElementById("zone-badge").textContent = info.badge;
                    document.getElementById("zone-title").textContent = info.title;
                    document.getElementById("zone-desc").textContent = info.desc;
                    document.getElementById("zone-fix").textContent = info.fix;
                    zoneCard.style.opacity = "1";
                    zoneCard.style.transform = "translateY(0)";
                }, 180);
            }
        });
    });

    // 6. Быстрый тест «Проверь себя»
    const qTags = document.querySelectorAll(".q-tag");
    const quizResult = document.getElementById("quiz-result");

    qTags.forEach(tag => {
        tag.addEventListener("click", () => {
            tag.classList.toggle("active");
            const activeRecs = Array.from(document.querySelectorAll(".q-tag.active"))
                .map(el => el.dataset.rec);

            if (activeRecs.length > 0 && quizResult) {
                const unique = [...new Set(activeRecs)].join(" + ");
                quizResult.innerHTML = `✨ Рекомендуемый старт: <strong>${unique}</strong>`;
            } else if (quizResult) {
                quizResult.textContent = "Выберите любой симптом выше — система подскажет оптимальный старт.";
            }
        });
    });

    // 7. Интерактивный калькулятор услуг в прайсе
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
            if (calcBar) calcBar.classList.add("visible");
            if (calcCount) calcCount.textContent = `Выбрано услуг: ${count}`;
            if (calcTotal) calcTotal.textContent = `Итого: ${total.toLocaleString("ru-RU")} ₽`;

            const listText = selectedServices
                .map((item, idx) => `${idx + 1}. ${item.name} (${item.price.toLocaleString("ru-RU")} ₽)`)
                .join("\n");
            if (selectedSummary) {
                selectedSummary.value = `${listText}\nОбщая сумма: ${total.toLocaleString("ru-RU")} ₽`;
            }
        } else {
            if (calcBar) calcBar.classList.remove("visible");
            if (selectedSummary) selectedSummary.value = "";
        }
    }

    priceRows.forEach(row => {
        const btn = row.querySelector(".pick-btn");
        const name = row.dataset.name;
        const price = Number(row.dataset.price);

        if (btn) {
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
        }
    });

    if (calcGo && bookingSection) {
        calcGo.addEventListener("click", () => {
            bookingSection.scrollIntoView({ behavior: "smooth" });
        });
    }

    // 8. Прокрутка карусели отзывов по кнопкам
    const reviewsTrack = document.getElementById("reviews-track");
    const revPrev = document.getElementById("rev-prev");
    const revNext = document.getElementById("rev-next");

    if (reviewsTrack && revPrev && revNext) {
        revNext.addEventListener("click", () => {
            reviewsTrack.scrollBy({ left: 360, behavior: "smooth" });
        });
        revPrev.addEventListener("click", () => {
            reviewsTrack.scrollBy({ left: -360, behavior: "smooth" });
        });
    }

    // 9. Переключение вкладок в блоге
    const tabButtons = document.querySelectorAll(".tab-btn");
    const blogCards = document.querySelectorAll(".blog-card");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            blogCards.forEach(card => {
                if (filter === "all" || card.dataset.cat === filter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // 10. Лёгкий магнитный эффект для главных кнопок на ПК
    if (window.innerWidth > 960) {
        document.querySelectorAll(".btn-primary, .wa-float").forEach(btn => {
            btn.addEventListener("mousemove", (e) => {
                const rect = btn.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
                const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
                btn.style.transform = `translate(${x}px, ${y}px)`;
            });
            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "translate(0, 0)";
            });
        });
    }

       // 11. Отправка заявки в WhatsApp
    const phone = "79381241919";
    const baseUrl = "https://whatsapp.com";

    const floatBtn = document.getElementById("wa-float-btn");
    if (floatBtn) {
        floatBtn.addEventListener("click", () => {
            const msg = encodeURIComponent("Здравствуйте, Оксана! Хочу записаться к вам на приём.");
            window.open(`${baseUrl}?phone=${phone}&text=${msg}`, "_blank");
        });
    }

    const form = document.getElementById("booking-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("client-name").value.trim();
            const services = selectedSummary ? selectedSummary.value.trim() : "";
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
    }
});
