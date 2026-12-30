/* =================================
   LUMEN
   APPLICATION CORE
================================= */

"use strict";


/* =================================
   DEFAULT APPLICATION DATA
================================= */

const LUMEN_DEFAULTS = {

    profile: {
        name: "",
        dailyFocusMinutes: 120
    },

    tasks: [],

    goals: [],

    habits: [],

    journal: [],

    planner: {},

    focusSessions: [],

    preferences: {
        focusDuration: 25,
        shortBreak: 5,
        longBreak: 15
    }
};


/* =================================
   DATA STORAGE
================================= */

const LumenData = {

    key: "lumen-application-data",


    load() {

        try {

            const raw =
                localStorage.getItem(
                    this.key
                );

            if (!raw) {
                return this.createDefaults();
            }

            const saved =
                JSON.parse(raw);

            return {
                ...this.createDefaults(),
                ...saved,

                profile: {
                    ...LUMEN_DEFAULTS.profile,
                    ...saved.profile
                },

                preferences: {
                    ...LUMEN_DEFAULTS.preferences,
                    ...saved.preferences
                }
            };

        } catch (error) {

            return this.createDefaults();
        }
    },


    save(data) {

        try {

            localStorage.setItem(
                this.key,
                JSON.stringify(data)
            );

            document.dispatchEvent(
                new CustomEvent(
                    "lumen:data-updated"
                )
            );

            return true;

        } catch (error) {

            return false;
        }
    },


    createDefaults() {

        return JSON.parse(
            JSON.stringify(LUMEN_DEFAULTS)
        );
    },


    reset() {

        const defaults =
            this.createDefaults();

        this.save(defaults);

        return defaults;
    }
};


/* =================================
   APPLICATION STATE
================================= */

const LumenApp = {

    data: LumenData.load(),


    save() {

        return LumenData.save(
            this.data
        );
    },


    refresh() {

        this.data =
            LumenData.load();

        return this.data;
    },


    createId() {

        if (
            typeof crypto !== "undefined" &&
            typeof crypto.randomUUID === "function"
        ) {

            return crypto.randomUUID();
        }

        return (
            Date.now().toString(36) +
            "-" +
            Math.random().toString(36).slice(2, 10)
        );
    },


    getToday() {

        const now = new Date();

        const year =
            now.getFullYear();

        const month =
            String(now.getMonth() + 1)
                .padStart(2, "0");

        const day =
            String(now.getDate())
                .padStart(2, "0");

        return `${year}-${month}-${day}`;
    },


    getCompletedTasks() {

        return this.data.tasks.filter(
            task => task.completed
        );
    },


    getPendingTasks() {

        return this.data.tasks.filter(
            task => !task.completed
        );
    },


    getTotalFocusMinutes() {

        return this.data.focusSessions.reduce(
            (total, session) => {

                return total +
                    Number(session.minutes || 0);

            },
            0
        );
    },


    getTodayFocusMinutes() {

        const today =
            this.getToday();

        return this.data.focusSessions
            .filter(
                session =>
                    session.date === today
            )
            .reduce(
                (total, session) => {

                    return total +
                        Number(
                            session.minutes || 0
                        );

                },
                0
            );
    },


    getTaskProgress() {

        const total =
            this.data.tasks.length;

        if (total === 0) {
            return 0;
        }

        const completed =
            this.getCompletedTasks().length;

        return Math.round(
            completed / total * 100
        );
    },


    addTask(title) {

        const cleanTitle =
            String(title).trim();

        if (!cleanTitle) {
            return null;
        }

        const task = {

            id: this.createId(),

            title: cleanTitle,

            completed: false,

            date: this.getToday(),

            createdAt:
                new Date().toISOString()
        };

        this.data.tasks.push(task);

        this.save();

        return task;
    },


    toggleTask(id) {

        const task =
            this.data.tasks.find(
                item => item.id === id
            );

        if (!task) {
            return false;
        }

        task.completed =
            !task.completed;

        this.save();

        return true;
    },


    deleteTask(id) {

        this.data.tasks =
            this.data.tasks.filter(
                task => task.id !== id
            );

        this.save();
    },


    addFocusSession(minutes) {

        const duration =
            Number(minutes);

        if (
            !Number.isFinite(duration) ||
            duration <= 0
        ) {

            return null;
        }

        const session = {

            id: this.createId(),

            minutes: duration,

            date: this.getToday(),

            createdAt:
                new Date().toISOString()
        };

        this.data.focusSessions.push(
            session
        );

        this.save();

        return session;
    },


    addJournalEntry(title, content) {

        const cleanContent =
            String(content).trim();

        if (!cleanContent) {
            return null;
        }

        const entry = {

            id: this.createId(),

            title:
                String(title).trim(),

            content: cleanContent,

            date: this.getToday(),

            createdAt:
                new Date().toISOString()
        };

        this.data.journal.push(entry);

        this.save();

        return entry;
    }
};


/* =================================
   SHARED HELPER
================================= */

function getLumenLanguage() {

    return document.documentElement.lang ||
        "en";
}


function formatLumenDate(date) {

    const language =
        getLumenLanguage();

    const locale = {

        en: "en-US",

        fa: "fa-IR",

        ko: "ko-KR"

    }[language] || "en-US";

    return new Intl.DateTimeFormat(
        locale,
        {
            weekday: "long",
            month: "long",
            day: "numeric"
        }
    ).format(date);
}