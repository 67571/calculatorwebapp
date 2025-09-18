let display = document.getElementById("display");

function appendChar(char) {
  display.value += char;
}

function clearDisplay() {
  display.value = "";
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    alert("Invalid Expression");
  }
}

// Keyboard input handling
document.addEventListener("keydown", function(event) {
  if ((event.key >= '0' && event.key <= '9') || "+-*/.".includes(event.key)) {
    display.value += event.key;
  } else if (event.key === "Enter") {
    calculateResult();
  } else if (event.key === "Backspace") {
    deleteChar();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
