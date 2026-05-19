// Find the display field once and reuse it for all button clicks.
const display = document.getElementById('display');

// Select every calculator button inside the container.
// Buttons can either append a value or perform a special action.
const buttons = document.querySelectorAll('.container button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value; // number or operator text
    const action = button.dataset.action; // clear, equals, toggle-sign, percent

    if (value !== undefined) {
      appendValue(value);
      return;
    }

    if (action === 'clear') {
      clearDisplay();
    } else if (action === 'equals') {
      calculateResult();
    } else if (action === 'toggle-sign') {
      toggleSign();
    } else if (action === 'percent') {
      applyPercent();
    }
  });
});

function appendValue(input) {
  // If the display currently shows an error, reset it first.
  if (display.value === 'Error') {
    display.value = '';
  }

  // Add the clicked button text to the end of the display.
  display.value += input;
}

function clearDisplay() {
  display.value = '';
}

function calculateResult() {
  const expression = display.value;
  if (!expression) return;

  try {
    // Evaluate the expression string like "7+3" and show the answer.
    display.value = eval(expression);
  } catch (error) {
    // If the expression is invalid, show an error message.
    display.value = 'Error';
  }
}

function toggleSign() {
  display.value = display.value.replace(/(-?)(\d+\.?\d*)$/, (match, sign, number) => {
    return sign === '-' ? number : `-${number}`;
  });
}

function applyPercent() {
  display.value = display.value.replace(/(\d+\.?\d*)$/, match => {
    return (parseFloat(match) / 100).toString();
  });
}