let calcluation_el = document.getElementById("calcuation");
let number1 = document.getElementById("num1");
let number2 = document.getElementById("num2");

function add() {
    let val1 = parseInt(number1.value, 10)
    let val2 = parseInt(number2.value, 10)
    let result = val1 + val2

    calcluation_el.textContent = result
}

function sub() {
    let val1 = parseInt(number1.value, 10)
    let val2 = parseInt(number2.value, 10)
    let result = val1 - val2

    calcluation_el.textContent = result
}

function multi() {
    let val1 = parseInt(number1.value, 10)
    let val2 = parseInt(number2.value, 10)
    let result = val1 * val2

    calcluation_el.textContent = result
}

function divide() {
    let val1 = parseFloat(number1.value, 10)
    let val2 = parseFloat(number2.value, 10)
    let result = val1 / val2

    calcluation_el.textContent = result
}


