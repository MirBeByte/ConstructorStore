(() => {
    const key = "constructorstore-theme";

    // Читаем сохранённую тему
    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem(key);
    } catch (error) {
        // Если хранилище недоступно, используем системную тему
    }

    const systemTheme = matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches ? "dark" : "light";

    // Применяем сохранённую или системную тему
    document.documentElement.dataset.theme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : systemTheme;

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll(".theme-switch").forEach(button => {

            function updateLabel() {
                const isDark =
                    document.documentElement.dataset.theme === "dark";

                const label = isDark
                    ? "Включить светлую тему"
                    : "Включить тёмную тему";

                button.setAttribute("aria-label", label);
                button.title = label;
            }

            updateLabel();

            button.addEventListener("click", () => {
                const current = document.documentElement.dataset.theme;
                const next = current === "dark" ? "light" : "dark";

                document.documentElement.dataset.theme = next;

                try {
                    localStorage.setItem(key, next);
                } catch (error) {
                    // Тема продолжит работать в текущей вкладке
                }

                updateLabel();
            });
        });
    });
})();