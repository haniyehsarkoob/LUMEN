/* =========================================
   LUMEN GLOBAL SYSTEM
   Theme + Language + Persistent Settings
   ========================================= */

(function () {
    "use strict";

    const THEME_KEY = "lumen_theme";
    const LANG_KEY = "lumen_language";

    let currentTheme =
        localStorage.getItem(THEME_KEY) || "light";

    let currentLanguage =
        localStorage.getItem(LANG_KEY) || "en";

    const translations = {

        en: {
            overview: "Overview",
            tasks: "Tasks",
            planner: "Planner",
            focus: "Focus",
            goals: "Goals",
            insights: "Insights",
            journal: "Journal",
            settings: "Settings",
            home: "Home",
            theme: "Theme",
            language: "Language",
            light: "Light mode",
            dark: "Dark mode",
            welcome: "Welcome",
            start: "Get Started",
            add: "Add",
            save: "Save",
            cancel: "Cancel",
            delete: "Delete",
            edit: "Edit",
            search: "Search",
            today: "Today",
            completed: "Completed",
            pending: "Pending",
            all: "All",
            progress: "Progress",
            motivation: "Motivation",
            mytasks: "My Tasks",
            mygoals: "My Goals",
            dailyplanner: "Daily Planner",
            focustimer: "Focus Timer",
            total: "Total",
            minutes: "Minutes",
            hours: "Hours",
            startfocus: "Start Focus",
            pause: "Pause",
            reset: "Reset"
        },

        fa: {
            overview: "نمای کلی",
            tasks: "وظایف",
            planner: "برنامه‌ریز",
            focus: "تمرکز",
            goals: "اهداف",
            insights: "تحلیل عملکرد",
            journal: "دفتر روزانه",
            settings: "تنظیمات",
            home: "خانه",
            theme: "تم",
            language: "زبان",
            light: "حالت روشن",
            dark: "حالت تاریک",
            welcome: "خوش آمدی",
            start: "شروع کنیم",
            add: "افزودن",
            save: "ذخیره",
            cancel: "لغو",
            delete: "حذف",
            edit: "ویرایش",
            search: "جست‌وجو",
            today: "امروز",
            completed: "انجام‌شده",
            pending: "در انتظار",
            all: "همه",
            progress: "پیشرفت",
            motivation: "انگیزه",
            mytasks: "وظایف من",
            mygoals: "اهداف من",
            dailyplanner: "برنامه روزانه",
            focustimer: "تایمر تمرکز",
            total: "مجموع",
            minutes: "دقیقه",
            hours: "ساعت",
            startfocus: "شروع تمرکز",
            pause: "توقف موقت",
            reset: "شروع مجدد"
        },

        ko: {
            overview: "개요",
            tasks: "할 일",
            planner: "플래너",
            focus: "집중",
            goals: "목표",
            insights: "분석",
            journal: "일기",
            settings: "설정",
            home: "홈",
            theme: "테마",
            language: "언어",
            light: "라이트 모드",
            dark: "다크 모드",
            welcome: "환영합니다",
            start: "시작하기",
            add: "추가",
            save: "저장",
            cancel: "취소",
            delete: "삭제",
            edit: "편집",
            search: "검색",
            today: "오늘",
            completed: "완료",
            pending: "대기 중",
            all: "전체",
            progress: "진행률",
            motivation: "동기 부여",
            mytasks: "나의 할 일",
            mygoals: "나의 목표",
            dailyplanner: "일일 계획",
            focustimer: "집중 타이머",
            total: "전체",
            minutes: "분",
            hours: "시간",
            startfocus: "집중 시작",
            pause: "일시 정지",
            reset: "초기화"
        }
    };

    const pageNames = {
        "index.html": "home",
        "overview.html": "overview",
        "tasks.html": "tasks",
        "planner.html": "planner",
        "focus.html": "focus",
        "goals.html": "goals",
        "insights.html": "insights",
        "journal.html": "journal",
        "settings.html": "settings"
    };

    function getPageName() {
        const path = location.pathname.split("/").pop();
        return path || "index.html";
    }

    /* ---------- THEME ---------- */

    function applyTheme(theme) {

        currentTheme = theme === "dark"
            ? "dark"
            : "light";

        localStorage.setItem(
            THEME_KEY,
            currentTheme
        );

        const root = document.documentElement;
        const body = document.body;

        root.setAttribute(
            "data-theme",
            currentTheme
        );

        root.setAttribute(
            "data-mode",
            currentTheme
        );

        root.classList.toggle(
            "dark",
            currentTheme === "dark"
        );

        root.classList.toggle(
            "light",
            currentTheme === "light"
        );

        root.classList.toggle(
            "dark-theme",
            currentTheme === "dark"
        );

        root.classList.toggle(
            "light-theme",
            currentTheme === "light"
        );

        if (body) {

            body.setAttribute(
                "data-theme",
                currentTheme
            );

            body.classList.toggle(
                "dark",
                currentTheme === "dark"
            );

            body.classList.toggle(
                "light",
                currentTheme === "light"
            );

            body.classList.toggle(
                "dark-theme",
                currentTheme === "dark"
            );

            body.classList.toggle(
                "light-theme",
                currentTheme === "light"
            );

            body.classList.toggle(
                "dark-mode",
                currentTheme === "dark"
            );

            body.classList.toggle(
                "light-mode",
                currentTheme === "light"
            );
        }

        updateControls();

        window.dispatchEvent(
            new CustomEvent("lumen:theme", {
                detail: currentTheme
            })
        );
    }

    /* ---------- TRANSLATION ---------- */

    function translate(key) {

        const dictionary =
            translations[currentLanguage] ||
            translations.en;

        return dictionary[key] ||
            translations.en[key] ||
            key;
    }

    function translatePage() {

        const elements = document.querySelectorAll(
            "[data-i18n], [data-translate]"
        );

        elements.forEach(element => {

            const key =
                element.getAttribute("data-i18n") ||
                element.getAttribute("data-translate");

            if (!key) return;

            const value =
                translations[currentLanguage]?.[key];

            if (!value) return;

            if (
                element.tagName === "INPUT" &&
                element.type !== "button"
            ) {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
        });

        const navLinks = document.querySelectorAll(
            ".sidebar a, .nav-links a, aside a, nav a"
        );

        navLinks.forEach(link => {

            const href = link.getAttribute("href");

            const key = pageNames[href];

            if (!key) return;

            const label =
                link.querySelector(
                    ".nav-label, .label, .link-text"
                );

            if (label) {
                label.textContent = translate(key);
            } else if (link.children.length === 0) {
                link.textContent = translate(key);
            }
        });

        document.querySelectorAll(
            "[data-i18n-placeholder]"
        ).forEach(element => {

            const key = element.getAttribute(
                "data-i18n-placeholder"
            );

            if (
                translations[currentLanguage]?.[key]
            ) {
                element.placeholder = translate(key);
            }
        });

        document.querySelectorAll(
            "[data-i18n-title]"
        ).forEach(element => {

            const key = element.getAttribute(
                "data-i18n-title"
            );

            if (
                translations[currentLanguage]?.[key]
            ) {
                element.title = translate(key);
            }
        });
    }

    /* ---------- LANGUAGE ---------- */

    function applyLanguage(language) {

        if (!["en", "fa", "ko"].includes(language)) {
            language = "en";
        }

        currentLanguage = language;

        localStorage.setItem(
            LANG_KEY,
            currentLanguage
        );

        const root = document.documentElement;

        root.lang = currentLanguage;

        root.dir = currentLanguage === "fa"
            ? "rtl"
            : "ltr";

        if (document.body) {

            document.body.dir =
                currentLanguage === "fa"
                    ? "rtl"
                    : "ltr";

            document.body.setAttribute(
                "data-language",
                currentLanguage
            );
        }

        translatePage();
        updateControls();

        window.dispatchEvent(
            new CustomEvent("lumen:language", {
                detail: currentLanguage
            })
        );
    }

    /* ---------- DETECT BUTTONS ---------- */

    function detectLanguage(element) {

        const value = (
            element.getAttribute("data-language") ||
            element.getAttribute("data-lang") ||
            element.getAttribute("lang") ||
            element.value ||
            element.textContent ||
            ""
        ).trim().toLowerCase();

        if (
            ["fa", "persian", "farsi", "فارسی"].includes(value)
        ) {
            return "fa";
        }

        if (
            ["ko", "kr", "korean", "한국어"].includes(value)
        ) {
            return "ko";
        }

        if (
            ["en", "english", "انگلیسی"].includes(value)
        ) {
            return "en";
        }

        return null;
    }

    function detectTheme(element) {

        const value = (
            element.getAttribute("data-theme-value") ||
            element.getAttribute("data-mode") ||
            element.value ||
            element.textContent ||
            ""
        ).trim().toLowerCase();

        if (
            ["dark", "dark mode", "تاریک", "다크"].includes(value)
        ) {
            return "dark";
        }

        if (
            ["light", "light mode", "روشن", "라이트"].includes(value)
        ) {
            return "light";
        }

        return null;
    }

    function isThemeToggle(element) {

        const identity = [
            element.id,
            element.className,
            element.name,
            element.getAttribute("aria-label"),
            element.title
        ].join(" ").toLowerCase();

        return (
            identity.includes("theme") ||
            identity.includes("darkmode") ||
            identity.includes("dark-mode") ||
            identity.includes("theme-toggle") ||
            identity.includes("themetoggle")
        );
    }

    function isLanguageControl(element) {

        const identity = [
            element.id,
            element.className,
            element.name,
            element.getAttribute("aria-label"),
            element.title
        ].join(" ").toLowerCase();

        return (
            identity.includes("language") ||
            identity.includes("lang-") ||
            identity.includes("langbtn") ||
            identity.includes("lang-btn")
        );
    }

    /* ---------- CLICK EVENTS ---------- */

    document.addEventListener("click", function (event) {

        const button = event.target.closest(
            "button, a, [role='button'], [data-lang], [data-language], [data-theme-value]"
        );

        if (!button) return;

        if (
            button.matches(
                "[data-lang], [data-language]"
            ) ||
            isLanguageControl(button)
        ) {

            const language = detectLanguage(button);

            if (language) {

                event.preventDefault();
                event.stopImmediatePropagation();

                applyLanguage(language);

                return;
            }
        }

        const explicitTheme = detectTheme(button);

        if (explicitTheme) {

            event.preventDefault();
            event.stopImmediatePropagation();

            applyTheme(explicitTheme);

            return;
        }

        if (isThemeToggle(button)) {

            event.preventDefault();
            event.stopImmediatePropagation();

            applyTheme(
                currentTheme === "dark"
                    ? "light"
                    : "dark"
            );
        }

    }, true);

    /* ---------- SELECT EVENTS ---------- */

    document.addEventListener("change", function (event) {

        const element = event.target;

        if (
            element.matches(
                "select, input[type='radio']"
            ) &&
            isLanguageControl(element)
        ) {

            const language = detectLanguage(element);

            if (language) {
                event.stopImmediatePropagation();
                applyLanguage(language);
            }
        }

        if (
            element.matches(
                "select, input[type='radio']"
            ) &&
            isThemeToggle(element)
        ) {

            const theme = detectTheme(element);

            if (theme) {
                event.stopImmediatePropagation();
                applyTheme(theme);
            }
        }

    }, true);

    /* ---------- UPDATE BUTTON STATES ---------- */

    function updateControls() {

        document.querySelectorAll(
            "[data-lang], [data-language]"
        ).forEach(element => {

            const lang = detectLanguage(element);

            if (!lang) return;

            const active =
                lang === currentLanguage;

            element.classList.toggle(
                "active",
                active
            );

            element.classList.toggle(
                "selected",
                active
            );

            element.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

        document.querySelectorAll(
            "select"
        ).forEach(select => {

            if (isLanguageControl(select)) {

                const options = [...select.options];

                const matching = options.find(
                    option =>
                        detectLanguage(option) ===
                        currentLanguage
                );

                if (matching) {
                    select.value = matching.value;
                }
            }

            if (isThemeToggle(select)) {

                const options = [...select.options];

                const matching = options.find(
                    option =>
                        detectTheme(option) ===
                        currentTheme
                );

                if (matching) {
                    select.value = matching.value;
                }
            }
        });
    }

    /* ---------- SETTINGS LINK ---------- */

    function setupSettings() {

        const sidebar = document.querySelector(
            ".sidebar, .nav-links, aside"
        );

        if (!sidebar) return;

        const links = [...sidebar.querySelectorAll("a")];

        let settingsLink = links.find(link => {

            const href = link.getAttribute("href");

            return href === "settings.html" ||
                   href === "./settings.html";

        });

        if (!settingsLink) {

            settingsLink = document.createElement("a");

            settingsLink.href = "settings.html";

            settingsLink.innerHTML = `
                <span class="settings-icon">⚙</span>
                <span class="settings-label"></span>
            `;
        }

        settingsLink.classList.add(
            "lumen-settings-link"
        );

        const label = settingsLink.querySelector(
            ".settings-label, .nav-label, .label, .link-text"
        );

        if (label) {
            label.textContent = translate("settings");
        } else if (settingsLink.children.length === 0) {
            settingsLink.textContent = translate("settings");
        }

        if (sidebar.querySelector(".lumen-settings-link") !== settingsLink) {
            sidebar.appendChild(settingsLink);
        }

        if (getPageName() === "settings.html") {
            settingsLink.classList.add("active");
        }
    }

    /* ---------- INITIALIZATION ---------- */

    function initialize() {

        currentTheme =
            localStorage.getItem(THEME_KEY) ||
            "light";

        currentLanguage =
            localStorage.getItem(LANG_KEY) ||
            "en";

        applyTheme(currentTheme);
        applyLanguage(currentLanguage);

        setupSettings();

        document.documentElement.setAttribute(
            "data-lumen-ready",
            "true"
        );
    }

    /* ---------- PUBLIC API ---------- */

    window.LumenGlobal = {

        setTheme: applyTheme,

        setLanguage: applyLanguage,

        getTheme: function () {
            return currentTheme;
        },

        getLanguage: function () {
            return currentLanguage;
        },

        t: translate,

        refresh: initialize
    };

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();
    }

    window.addEventListener("pageshow", initialize);

    window.addEventListener("storage", function (event) {

        if (
            event.key === THEME_KEY ||
            event.key === LANG_KEY
        ) {
            initialize();
        }
    });

})();