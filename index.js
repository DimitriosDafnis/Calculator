let buffer = "0";
let runningTotal = 0;
let previousOperator=null;
const display=document.querySelector('.display');
function buttonClick(buttonText) {
    if (isNaN(parseInt(buttonText))) {
        handleSymbol(buttonText);
    }else{
        handleNumber(buttonText);
    }
    rerender(display);
}
function handleMath(value) {
    if (buffer === "0") {
        return;
    }
    const intBuffer = parseInt(buffer);
    if (runningTotal === 0) {
        runningTotal = intBuffer;
    }else{
        flushOperation(intBuffer);
    }
    previousOperator = value;
    buffer = "0";
}
function flushOperation(intBuffer) {
    if (previousOperator === "+") {
        runningTotal += intBuffer;
    }else if (previousOperator === "-") {
        runningTotal -= intBuffer;
    }else if (previousOperator === "x") {
        runningTotal *= intBuffer;
    }else if (previousOperator === "÷") {
        runningTotal /= intBuffer;
    }
}
function handleNumber(number) {
    if (buffer === "0") {
        buffer = number;
    } else {
        buffer += number;
    }
}
function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = "0";
            break;
        case '=':
            if (previousOperator === null) {
                return;
            }
            flushOperation(parseInt(buffer));
            buffer= "" + runningTotal;
            runningTotal = 0;
            previousOperator = null;
            break;
        case '←':
            if (buffer.length === 1) {
                buffer = "0";
            }else{
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '-':
        case 'x':
        case '÷':
            handleMath(symbol);
            break;
    }
}
function rerender(display) {
    display.innerText = buffer;
}
function init() {
  document.querySelectorAll('.btn').forEach(function(button) {
    button.addEventListener('click', function(event) {
      buttonClick(event.target.textContent);
    }); 
  });
}
init();