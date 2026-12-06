(function () {
    const savedTheme = localStorage.getItem("sport247-theme");
    const theme = savedTheme === "dark" ? "dark" : "light";

    function applyTheme(nextTheme) {
        const isDark = nextTheme === "dark";
        document.documentElement.classList.toggle("dark-mode", isDark);
        document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
        document.documentElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
        if (document.body) {
            document.body.classList.toggle("dark-mode", isDark);
        }

        document.querySelectorAll("#theme-toggle").forEach(function (button) {
            button.textContent = isDark ? "☀️" : "🌙";
            button.setAttribute("aria-label", isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối");
            button.setAttribute("aria-pressed", isDark ? "true" : "false");
        });
    }

    function setupToggle() {
        let button = document.getElementById("theme-toggle");

        if (!button) {
            button = document.createElement("button");
            button.type = "button";
            button.id = "theme-toggle";
            button.className = "theme-toggle";
            button.title = "Chuyển chế độ";

            const authSection = document.getElementById("auth-section");
            const header = document.querySelector("header");
            if (authSection) {
                authSection.prepend(button);
            } else if (header) {
                header.appendChild(button);
            } else {
                return;
            }
        }

        if (!button.dataset.themeReady) {
            button.dataset.themeReady = "true";
            button.addEventListener("click", function () {
                const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
                localStorage.setItem("sport247-theme", nextTheme);
                applyTheme(nextTheme);
            });
        }

        applyTheme(theme);

        const authSection = document.getElementById("auth-section");
        if (authSection && !authSection.dataset.themeObserverReady) {
            authSection.dataset.themeObserverReady = "true";
            const observer = new MutationObserver(function () {
                if (!authSection.querySelector("#theme-toggle")) {
                    setupToggle();
                }
            });
            observer.observe(authSection, { childList: true, subtree: true });
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        setupToggle();
        applyTheme(theme);
    });

    if (document.body) {
        setupToggle();
        applyTheme(theme);
    }
})();
