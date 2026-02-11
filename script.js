const display = document.querySelector('#display');
const buttons = document.querySelector('.buttons');

let expression = '';

function updateDisplay(value) {
  display.value = value;
}

function calculate() {
  if (!expression) {
    return;
  }

  const sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/');

  try {
    const result = Function(`"use strict"; return (${sanitized})`)();

    if (!Number.isFinite(result)) {
      throw new Error('Invalid result');
    }

    expression = String(result);
    updateDisplay(expression);
  } catch {
    expression = '';
    updateDisplay('Error');
  }
}

function appendValue(value) {
  if (display.value === 'Error') {
    expression = '';
  }

  if (value === '.' && /(?:^|[+\-*/%])\d*\.\d*$/.test(expression)) {
    return;
  }

  expression += value;
  updateDisplay(expression || '0');
}

buttons.addEventListener('click', (event) => {
  const button = event.target.closest('button');

  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === 'clear') {
    expression = '';
    updateDisplay('0');
    return;
  }

  if (action === 'delete') {
    expression = expression.slice(0, -1);
    updateDisplay(expression || '0');
    return;
  }

  if (action === 'equals') {
    calculate();
    return;
  }

  if (value) {
    appendValue(value);
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key;

  if (/^[0-9.+\-*/%]$/.test(key)) {
    appendValue(key);
    return;
  }

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
    return;
  }

  if (key === 'Backspace') {
    expression = expression.slice(0, -1);
    updateDisplay(expression || '0');
    return;
  }

  if (key === 'Escape') {
    expression = '';
    updateDisplay('0');
  }
});
