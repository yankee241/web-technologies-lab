const inputName = prompt("Введите ваше имя:", "Елизавета");
const userName = inputName || "Гость";
const dailyRevenues = [11000, 2000, 3000, 2500, 1500, 4000, 3000];

function calculateSum(arr) { let sum = 0; for (let i = 0; i < arr.length; i++) sum += arr[i]; return sum; }
function findMax(arr) { let max = arr[0]; for (let i = 1; i < arr.length; i++) if (arr[i] > max) max = arr[i]; return max; }
function filterHighRevenue(arr) { return arr.filter(v => v > 10000); }
function countLowRevenue(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) if (arr[i] <= 3000) count++;
    return { count, share: (count / arr.length) * 100 };
}

const totalRevenue = calculateSum(dailyRevenues);
const maxRevenue = findMax(dailyRevenues);
const highRevenueDaysCount = filterHighRevenue(dailyRevenues).length;
const averageRevenue = totalRevenue / dailyRevenues.length;
const lowRevenueStats = countLowRevenue(dailyRevenues);

alert(`Привет, ${userName}! Общая выручка — ${totalRevenue} ₽, в ${highRevenueDaysCount} днях показатели были высокими.`);
console.log(`Максимальная дневная выручка: ${maxRevenue} ₽`);
console.log(`Количество дней с низкой выручкой (<= 3000 ₽): ${lowRevenueStats.count}`);
console.log(`Доля дней с низкой выручкой: ${lowRevenueStats.share.toFixed(2)}%`);
if (averageRevenue < 5000) console.log("Стоит проанализировать причины низкой выручки");


document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_IDEAS = "startup_ideas";
    const STORAGE_THEME = "theme";
    const STORAGE_HIDDEN = "ideas_hidden";

    // Идеи, которые показываются при первом открытии страницы
    const DEFAULT_IDEAS = [
        { title: "EcoBag", audience: "Жители городов, следящие за экологией", metric: "Retention 30 дней" },
        { title: "PlantMe", audience: "Владельцы комнатных растений", metric: "MAU" },
        { title: "BookSwap", audience: "Студенты и любители чтения", metric: "Кол-во обменов в неделю" }
    ];

    // 1. ПОИСК ЭЛЕМЕНТОВ (getElementById, querySelector)
    const elements = {
        "#theme-toggle": document.getElementById("theme-toggle"),
        "#btn-add-idea": document.getElementById("btn-add-idea"),
        "#btn-delete-last": document.querySelector("#btn-delete-last"),
        "#btn-toggle-visibility": document.querySelector("#btn-toggle-visibility"),
        "#dynamic-ideas-container": document.querySelector("#dynamic-ideas-container")
    };

    // ОБРАБОТКА ОШИБОК: проверяем каждый элемент и называем отсутствующий
    let allFound = true;
    for (const selector in elements) {
        if (!elements[selector]) {
            console.error(`Элемент не найден: ${selector}`);
            allFound = false;
        }
    }
    if (!allFound) {
        console.error("Скрипт лабораторной №5 остановлен: не хватает элементов на странице.");
        return;
    }

    const themeToggleBtn = elements["#theme-toggle"];
    const addIdeaBtn = elements["#btn-add-idea"];
    const deleteLastBtn = elements["#btn-delete-last"];
    const toggleVisibilityBtn = elements["#btn-toggle-visibility"];
    const container = elements["#dynamic-ideas-container"];

    // 2. РАБОТА С LocalStorage
    function loadIdeas() {
        const raw = localStorage.getItem(STORAGE_IDEAS);
        if (raw === null) {
            return DEFAULT_IDEAS.map((idea) => ({ ...idea, id: createId() }));
        }
        try {
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) throw new Error("ожидался массив");
            return parsed.map((idea) => ({ ...idea, id: idea.id || createId() }));
        } catch (err) {
            console.error("Ошибка чтения идей из localStorage, список сброшен:", err.message);
            localStorage.removeItem(STORAGE_IDEAS);
            return [];
        }
    }

    function saveIdeas() {
        localStorage.setItem(STORAGE_IDEAS, JSON.stringify(ideasList));
    }

    function createId() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    let ideasList = loadIdeas();
    saveIdeas();

    // 3. СОЗДАНИЕ КАРТОЧКИ (createElement + appendChild)
    function createLabeledParagraph(label, value) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        p.appendChild(strong);
        p.appendChild(document.createTextNode(value));
        return p;
    }

    function createIdeaCard(idea) {
        const article = document.createElement("article");
        article.className = "idea-card dynamic-idea-card";
        article.setAttribute("data-id", idea.id); // изменение атрибута

        const titleEl = document.createElement("h3");
        titleEl.textContent = idea.title;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Удалить";
        deleteBtn.className = "btn-submit";
        deleteBtn.setAttribute("aria-label", `Удалить идею «${idea.title}»`);

        // Удаление именно этой карточки
        deleteBtn.addEventListener("click", () => {
            ideasList = ideasList.filter((item) => item.id !== idea.id);
            saveIdeas();
            article.remove();
        });

        article.appendChild(titleEl);
        article.appendChild(createLabeledParagraph("ЦА", idea.audience));
        article.appendChild(createLabeledParagraph("Метрика", idea.metric));
        article.appendChild(deleteBtn);
        return article;
    }

    // 4. ТЕМА
    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.body.classList.toggle("theme-dark", isDark);
        document.body.classList.toggle("theme-light", !isDark);
        themeToggleBtn.textContent = isDark ? "Светлая тема" : "Тёмная тема";
        themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    }

    themeToggleBtn.addEventListener("click", () => {
        const newTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
        applyTheme(newTheme);
        localStorage.setItem(STORAGE_THEME, newTheme);
    });

    // 5. СКРЫТИЕ / ПОКАЗ
    function applyHidden(hidden) {
        container.classList.toggle("hidden", hidden);
        toggleVisibilityBtn.textContent = hidden ? "Показать идеи" : "Скрыть идеи";
        toggleVisibilityBtn.setAttribute("aria-expanded", String(!hidden));
    }

    toggleVisibilityBtn.addEventListener("click", () => {
        const hidden = !container.classList.contains("hidden");
        applyHidden(hidden);
        localStorage.setItem(STORAGE_HIDDEN, String(hidden));
    });

    // 6. ДОБАВЛЕНИЕ ИДЕИ
    addIdeaBtn.addEventListener("click", () => {
        const title = prompt("Введите название новой идеи:");
        if (!title || !title.trim()) return; // пустая строка или «Отмена»

        const audience = prompt("Кто целевая аудитория?");
        const metric = prompt("Какая ключевая метрика (например, MAU, CAC)?");

        const idea = {
            id: createId(),
            title: title.trim(),
            audience: (audience && audience.trim()) || "Не указана",
            metric: (metric && metric.trim()) || "Не указана"
        };

        ideasList.push(idea);
        saveIdeas();
        container.appendChild(createIdeaCard(idea));
    });

    // 7. УДАЛЕНИЕ ПОСЛЕДНЕЙ (querySelectorAll + remove)
    deleteLastBtn.addEventListener("click", () => {
        const cards = container.querySelectorAll(".dynamic-idea-card");
        if (cards.length === 0) {
            console.log("Нет идей для удаления");
            alert("Список пуст");
            return;
        }
        cards[cards.length - 1].remove();
        ideasList.pop();
        saveIdeas();
    });

    // 8. ВОССТАНОВЛЕНИЕ СОСТОЯНИЯ ПРИ ЗАГРУЗКЕ
    applyTheme(localStorage.getItem(STORAGE_THEME) === "dark" ? "dark" : "light");
    applyHidden(localStorage.getItem(STORAGE_HIDDEN) === "true");
    ideasList.forEach((idea) => container.appendChild(createIdeaCard(idea)));
});
