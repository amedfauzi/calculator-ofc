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

            const thisButton = document.querySelector(`#${operators[i - 10]}`)
            thisButton.textContent = `${symbols[i - 10]}`;
            thisButton.classList.add('operators');
        }
    }
}

const operations = {
    add: function (number1, number2) {
        return number1 + number2;
    },
    subtract: function (number1, number2) {
        return number1 - number2;
    },
    multiply: function (number1, number2) {
        return number1 * number2;
    },
    divide: function (number1, number2) {
        return number1 / number2;
    },
}

function operate(operator, number1, number2) {
    return operations[operator](number1, number2);
}

function updateNumbers(e) {
    const equalsButton = document.querySelector('#equals');
    if (e.target.id === 'clear') {
        number1 = 0;
        number2 = 0;
        operator = '';
        display.innerText = '';
    } else if (e.target.classList.contains('numbers') && operator === "") {
        if (number2 === '') {number1 = 0};
        number1 = Number("" + number1 + e.target.innerText);
        display.innerText = number1;
        equalsButton.disabled = true;
    } else if (e.target.classList.contains('operators') && number2 != '' && e.target.id != 'equals') {
        operator = e.target.id;
        display.innerText = `${number1} ${document.querySelector(`#${operator}`).innerHTML} ${number2}`;
    } else if (e.target.classList.contains('operators') && operator != "") {
        equalsButton.disabled = true;
        if (e.target.id === 'equals') {
            number1 = operate(operator, number1, number2);
            number2 = '';
            operator = '';
            display.innerText = number1;
        } else {
            number2 = '';
            operator = e.target.id;
            display.innerText = `${number1} ${e.target.innerText} `;
        }
    } else if (e.target.classList.contains('operators') && e.target.id != 'equals') {
        display.innerText = `${number1} ${e.target.innerText} `;
        operator = e.target.id;
    } else if (e.target.classList.contains('numbers') && operator != "") {
        equalsButton.disabled = false;
        number2 = Number("" + number2 + e.target.innerText);
        display.innerText = `${number1} ${document.querySelector(`#${operator}`).innerHTML} ${number2}`;
    }
}

getUI();

container.addEventListener("click", updateNumbers);