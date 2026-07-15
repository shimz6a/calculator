const display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // eval is safe here as the input is controlled via UI buttons only
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}