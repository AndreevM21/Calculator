let runningTotal = 0;
let buffer = "0"; // всегда строка, чтобы удобно обрабатывать
let previousOperator = null;
let waitingForNewNumber = false; // ждём ли новое число

const screen = document.querySelector('.screen');

function buttonClick(value) {
    if (isNaN(value)) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C': // сброс
            buffer = "0";
            runningTotal = 0;
            previousOperator = null;
            break;
        case '=': // равно
            if (previousOperator == null) {
                return;
            }
            flushOperation(parseInt(buffer));
            previousOperator = null;
            buffer = String(runningTotal);
            runningTotal = 0;
            break;
        case '←': // удалить последний символ
            if (buffer.length === 1) {
                buffer = "0";
            } else {
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '−':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    const intBuffer = parseInt(buffer);

    if (runningTotal === 0) {
        runningTotal = intBuffer;
    } else {
        flushOperation(intBuffer);
    }

    previousOperator = symbol;
    waitingForNewNumber = true; // следующее число заменит текущее
}

function flushOperation(intBuffer) {
    if (previousOperator === '+') {
        runningTotal += intBuffer;
    } else if (previousOperator === '−') {
        runningTotal -= intBuffer;
    } else if (previousOperator === '×') {
        runningTotal *= intBuffer;
    } else if (previousOperator === '÷') {
        runningTotal /= intBuffer;
    }
}

function handleNumber(numberString) {
    if (buffer === "0" || waitingForNewNumber) {
        buffer = numberString;
        waitingForNewNumber = false;
    } else {
        buffer += numberString;
    }
}

function init() {
    document.querySelector('.calc-buttons')
        .addEventListener('click', function (event) {
            // защита: игнорируем клики не по кнопкам
            if (!event.target.closest('button')) return;
            buttonClick(event.target.innerText);
        });
}

init();
