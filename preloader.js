/* ЛР №3. Прелоадер при переходах между страницами */

document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.createElement("div");

    preloader.className = "page-preloader";
    preloader.setAttribute("role", "status");
    preloader.setAttribute("aria-label", "Загрузка страницы");
    preloader.setAttribute("aria-live", "polite");

    preloader.innerHTML = `
        <div class="page-preloader__spinner"></div>
        <p>Загрузка страницы...</p>
    `;

    document.body.appendChild(preloader);

    // Перехватываем переходы по внутренним ссылкам
    document.addEventListener("click", event => {
        const link = event.target.closest("a[href]");

        if (!link) return;

        const url = new URL(link.href, window.location.href);

        // Не трогаем внешние ссылки и якоря
        if (
            url.origin !== window.location.origin ||
            url.pathname === window.location.pathname &&
            url.search === window.location.search &&
            url.hash
        ) {
            return;
        }

        // Не перехватываем открытие новой вкладки
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0 ||
            link.target === "_blank" ||
            link.hasAttribute("download")
        ) {
            return;
        }

        event.preventDefault();

        preloader.classList.add("page-preloader--visible");

        setTimeout(() => {
            window.location.href = url.href;
        }, 1500);
    });
});