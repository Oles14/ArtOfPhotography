
document.addEventListener("DOMContentLoaded", () => {

    // Получаем кнопки фильтров и карточки жанров
    const buttons = document.querySelectorAll(".genre-filter");
    const cards = document.querySelectorAll(".genre-card");
    const counter = document.querySelector(".genre-count");

    // Функция обновления количества видимых жанров
    function updateCounter() {
        const visibleCards = Array.from(cards).filter(card => {
            return !card.hidden;
        });

        if (counter) {
            counter.textContent =
                `Показано жанров: ${visibleCards.length}`;
        }
    }

    // Обработка нажатий на кнопки
    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Убираем выделение у всех кнопок
            buttons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            // Выделяем выбранную кнопку
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Фильтруем карточки
            cards.forEach(card => {

                const category = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                card.hidden = !shouldShow;
            });

            // Обновляем счётчик
            updateCounter();
        });
    });

    // Устанавливаем начальное количество жанров
    updateCounter();

});
