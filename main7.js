const title = document.getElementById('h1');
const input = document.querySelector('#input');
const image = document.getElementById('#img');
const button = document.getElementById('#button');

button.addEventListener("click", () => {
    image.src = input.value;
    image.style.width = "300px";

    image.style.border = "4px solid #333333";
    image.style.borderRadius = "15px"
});

//работа с css классами

//class.List.add() - добовляет класс
//class.List.remove() - удаление класс
//class.List.toggle() - переключатель класс
//class.List.contains() - проверка наличия класса