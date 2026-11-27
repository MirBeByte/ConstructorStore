document.addEventListener("DOMContentLoaded", () => {
    const table = document.querySelector("#products-table");
    const tbody = table.querySelector("tbody");
    const headers = table.querySelectorAll("th[data-sort]");
    const searchInput = document.querySelector("#table-search");
    const emptyMessage = document.querySelector("#table-empty");

    // Сохраняем исходные строки таблицы
    const rows = Array.from(tbody.querySelectorAll("tr"));

    let sortColumn = -1;
    let sortAscending = true;

    // Сортировка по нажатию на заголовок
    headers.forEach((header, columnIndex) => {
        header.style.cursor = "pointer";
        header.tabIndex = 0;
        header.setAttribute("aria-sort", "none");

        function sortTable() {
            const sortType = header.dataset.sort;

            // Повторное нажатие меняет направление
            if (sortColumn === columnIndex) {
                sortAscending = !sortAscending;
            } else {
                sortColumn = columnIndex;
                sortAscending = true;
            }

            rows.sort((a, b) => {
                const valueA = a.cells[columnIndex]
                    .textContent.trim();

                const valueB = b.cells[columnIndex]
                    .textContent.trim();

                let result;

                if (sortType === "number") {
                    result = Number(valueA) - Number(valueB);
                } else {
                    result = valueA.localeCompare(
                        valueB,
                        "ru",
                        { sensitivity: "base" }
                    );
                }

                return sortAscending ? result : -result;
            });

            // Обновляем порядок строк
            rows.forEach(row => tbody.appendChild(row));

            // Отмечаем активную сортировку
            headers.forEach(th => {
                th.setAttribute("aria-sort", "none");
            });

            header.setAttribute(
                "aria-sort",
                sortAscending ? "ascending" : "descending"
            );

            filterTable();
        }

        header.addEventListener("click", sortTable);

        // Сортировка с клавиатуры
        header.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                sortTable();
            }
        });
    });

    // Фильтрация по введённому тексту
    function filterTable() {
        const query = searchInput.value
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const matches = text.includes(query);

            row.hidden = !matches;
            row.style.display = matches ? "" : "none";

            if (matches) {
                visibleCount++;
            }
        });

        emptyMessage.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", filterTable);
});

// ЛР №3. Анимация через Web Animations API

const animatedTitle = document.querySelector("#animated-title");

if (animatedTitle) {
    const titleAnimation = animatedTitle.animate(
        [
            {
                opacity: 0.4,
                transform: "translateY(15px)"
            },
            {
                opacity: 1,
                transform: "translateY(0)"
            }
        ],
        {
            duration: 1500,
            iterations: Infinity,
            direction: "alternate",
            easing: "ease-in-out"
        }
    );

    // Анимация изначально остановлена
    titleAnimation.pause();

    document.querySelector("#animation-play")
        .addEventListener("click", () => {
            titleAnimation.play();
        });

    document.querySelector("#animation-pause")
        .addEventListener("click", () => {
            titleAnimation.pause();
        });

    document.querySelector("#animation-reverse")
        .addEventListener("click", () => {
            titleAnimation.reverse();
        });
}
