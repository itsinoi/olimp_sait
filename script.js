// Находим кнопку и раздел с направлениями
const button = document.querySelector("#directions-button");
const directions = document.querySelector("#directions");

// Действие при нажатии
if (button && directions) {
    button.addEventListener("click", function() {
        directions.scrollIntoView({
            behavior: "smooth"
        });
    });
}

console.log("ОЛИМП: сайт успешно запущен!");
