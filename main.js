/* =================================
   LUMEN
   GLOBAL INTERFACE SYSTEM
================================= */

"use strict";


/* =================================
   TRANSLATIONS
================================= */

const translations = {

    en: {
        brandCaption:
            "THE ART OF BECOMING",

        getStarted:
            "Get started ↗",

        eyebrow:
            "A LITTLE BETTER EVERY DAY",

        titleOne:
            "Small steps.",

        titleTwo:
            "Brighter days.",

        description:
            "Build better habits, organize your goals and become the person you imagine.",

        startJourney:
            "Start your journey",

        heroNote:
            "PROGRESS, NOT PERFECTION.",

        littleWin:
            "TODAY'S LITTLE WIN",

        showedUp:
            "You showed up.",

        behindProject:
            "BEHIND THE PROJECT",

        creatorTitle:
            "Designed with purpose.",

        creatorDescription:
            "I’m Haniyeh Sarkoob, the designer and developer behind LUMEN. I created this space to combine technology, creativity and personal growth in one meaningful experience.",

        footerText:
            "Made with intention.",

        overview: "Overview",
        tasks: "Tasks",
        planner: "Planner",
        focus: "Focus",
        goals: "Goals",
        insights: "Insights",
        journal: "Journal",
        settings: "Settings",

        lightMode: "Light mode",
        darkMode: "Dark mode"
    },


    fa: {
        brandCaption:
            "هنرِ تبدیل شدن",

        getStarted:
            "شروع کن ↗",

        eyebrow:
            "هر روز کمی بهتر",

        titleOne:
            "قدم‌های کوچک.",

        titleTwo:
            "روزهای روشن‌تر.",

        description:
            "عادت‌های بهتری بساز، هدف‌هایت را مرتب کن و به کسی تبدیل شو که همیشه تصورش را داشتی.",

        startJourney:
            "سفرت را شروع کن",

        heroNote:
            "پیشرفت، نه کمال‌گرایی.",

        littleWin:
            "پیروزی کوچک امروز",

        showedUp:
            "تو امروز حاضر شدی.",

        behindProject:
            "داستان پشت این پروژه",

        creatorTitle:
            "طراحی‌شده با هدف.",

        creatorDescription:
            "من Haniyeh Sarkoob، طراح و توسعه‌دهنده LUMEN هستم. این فضا را ساختم تا فناوری، خلاقیت و رشد فردی را در یک تجربه معنادار کنار هم قرار دهم.",

        footerText:
            "ساخته‌شده با هدف.",

        overview: "نمای کلی",
        tasks: "کارها",
        planner: "برنامه‌ریزی",
        focus: "تمرکز",
        goals: "اهداف",
        insights: "آمار و پیشرفت",
        journal: "دفتر شخصی",
        settings: "تنظیمات",

        lightMode: "حالت روشن",
        darkMode: "حالت تاریک"
    },


    ko: {
        brandCaption:
            "성장의 예술",

        getStarted:
            "시작하기 ↗",

        eyebrow:
            "매일 조금씩 더 나아지기",

        titleOne:
            "작은 발걸음.",

        titleTwo:
            "더 밝은 날들.",

        description:
            "더 좋은 습관을 만들고 목표를 정리하며 꿈꾸던 모습으로 성장해 보세요.",

        startJourney:
            "여정을 시작하세요",

        heroNote:
            "완벽함보다 중요한 것은 성장.",

        littleWin:
            "오늘의 작은 성취",

        showedUp:
            "오늘도 해냈어요.",

        behindProject:
            "프로젝트 이야기",

        creatorTitle:
            "의미를 담은 디자인.",

        creatorDescription:
            "저는 LUMEN의 디자이너이자 개발자인 Haniyeh Sarkoob입니다. 기술과 창의성, 개인의 성장을 하나의 의미 있는 경험으로 연결하기 위해 이 공간을 만들었습니다.",

        footerText:
            "의미를 담아 만들었습니다.",

        overview: "개요",
        tasks: "할 일",
        planner: "플래너",
        focus: "집중",
        goals: "목표",
        insights: "성장 분석",
        journal: "일기",
        settings: "설정",

        lightMode: "라이트 모드",
        darkMode: "다크 모드"
    }
};


/* =================================
   SAFE STORAGE
================================= */

const LumenSettings = {

    save(key, value) {
        try {
            localStorage.setItem(
                "lumen-" + key,
                value
            );

            return true;

        } catch (error) {
            return false;
        }
    },


    load(key, fallback) {
        try {
            const value =
                localStorage.getItem(
                    "lumen-" + key
                );

            return value === null
                ? fallback
                : value;

        } catch (error) {
            return fallback;
        }
    }
};


/* =================================
   LANGUAGE SYSTEM
================================= */

function setLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    const html =
        document.documentElement;

    html.lang = language;

    html.dir =
        language === "fa"
            ? "rtl"
            : "ltr";


    document.querySelectorAll(
        "[data-i18n]"
    ).forEach(element => {

        const key =
            element.dataset.i18n;

        const value =
            translations[language][key];

        if (value !== undefined) {
            element.textContent = value;
        }
    });


    document.querySelectorAll(
        ".language-btn"
    ).forEach(button => {

        const isActive =
            button.dataset.language === language;

        button.classList.toggle(
            "active",
            isActive
        );

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });


    LumenSettings.save(
        "language",
        language
    );

    document.dispatchEvent(
        new CustomEvent(
            "lumen:language",
            {
                detail: { language }
            }
        )
    );
}


/* =================================
   THEME SYSTEM
================================= */

function setTheme(theme) {

    if (
        theme !== "light" &&
        theme !== "dark"
    ) {
        theme = "light";
    }

    document.documentElement.dataset.theme =
        theme;


    document.querySelectorAll(
        ".theme-icon"
    ).forEach(icon => {

        icon.textContent =
            theme === "dark"
                ? "☀"
                : "☾";
    });


    document.querySelectorAll(
        "#themeToggle"
    ).forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(theme === "dark")
        );

        button.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    });


    LumenSettings.save(
        "theme",
        theme
    );

    document.dispatchEvent(
        new CustomEvent(
            "lumen:theme",
            {
                detail: { theme }
            }
        )
    );
}


function toggleTheme() {

    const current =
        document.documentElement.dataset.theme;

    setTheme(
        current === "dark"
            ? "light"
            : "dark"
    );
}


/* =================================
   ACTIVE NAVIGATION
================================= */

function activateNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop() || "index.html";

    document.querySelectorAll(
        ".nav-link"
    ).forEach(link => {

        const target =
            link.getAttribute("href");

        if (target === currentPage) {
            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );
        }
    });
}


/* =================================
   INITIALIZE INTERFACE
================================= */

function initializeLumen() {

    const language =
        LumenSettings.load(
            "language",
            "en"
        );

    const theme =
        LumenSettings.load(
            "theme",
            "light"
        );

    setLanguage(language);
    setTheme(theme);

    activateNavigation();


    document.querySelectorAll(
        ".language-btn"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {
                setLanguage(
                    button.dataset.language
                );
            }
        );
    });


    document.querySelectorAll(
        "#themeToggle"
    ).forEach(button => {

        button.addEventListener(
            "click",
            toggleTheme
        );
    });
}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeLumen
    );

} else {

    initializeLumen();
}
/* =========================================
   LUMEN — GLOBAL SETTINGS LINK
   ========================================= */

function setupGlobalSettings() {
    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    const nav = sidebar.querySelector(
        "nav, .nav-links"
    );

    const existing = sidebar.querySelector(
        'a[href="settings.html"]'
    );

    const settings = existing ||
        document.createElement("a");

    if (existing) {
        settings.remove();
    } else {
        settings.href = "settings.html";
        settings.innerHTML = `
            <span>⚙</span>
            <span class="settings-label"></span>
        `;
    }

    settings.classList.add("lumen-settings-link");

    sidebar.appendChild(settings);

    const label = settings.querySelector(
        ".settings-label"
    );

    if (!label) return;

    function updateLabel() {
        const lang =
            localStorage.getItem("lumen_language") ||
            "en";

        const translations = {
            en: "Settings",
            fa: "تنظیمات",
            ko: "설정"
        };

        label.textContent =
            translations[lang] || translations.en;
    }

    updateLabel();

    window.addEventListener("storage", updateLabel);

    document.addEventListener("click", () => {
        setTimeout(updateLabel, 50);
    });
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        setupGlobalSettings
    );
} else {
    setupGlobalSettings();
}