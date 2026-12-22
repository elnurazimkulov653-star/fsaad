
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Добро пожаловать в BOXING CLUB!");
    });
});
