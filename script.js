let number1 = 0;
let number2 = 0;
let operator = '';

const container = document.querySelector('.container');
const display = document.querySelector('.display');

function getUI() {
    const buttons = document.createElement('button');
    const operators = ['add', 'subtract', 'multiply', 'divide', 'equals', "clear"]
    const symbols = ['+', '-', '×', '÷', '=', "clear"]
    for (let i = 0; i < 16; i++) {
        if (i < 10) {
            buttons.id = `number_${i}`;
            container.appendChild(buttons.cloneNode());
            const thisButton = document.querySelector(`#number_${i}`);
            thisButton.textContent = `${i}`;
            thisButton.classList.add('numbers');
            
        } else {
            buttons.id = `${operators[i - 10]}`;
            container.appendChild(buttons.cloneNode());
            document.querySelector(`#${operators[i - 10]}`).textContent = `${symbols[i - 10]}`;
        }
    }
}

function add(number1, number2) {
    return number1 + number2;
}

function subtract(number1, number2) {
    return number1 - number2;
}

function multiply(number1, number2) {
    return number1 * number2;
}

function divide(number1, number2) {
    return number1 / number2;
}

function operate(operator, number1, number2) {
    operator(number1, number2);
}

function updateNumbers(e) {
    if (e.target.tagName === 'BUTTON' && e.target.classList.contains('numbers')) {
        number1 = Number("" + number1 + e.target.innerText);
        display.innerText = number1;
    }
}

getUI();

container.addEventListener("click", updateNumbers);