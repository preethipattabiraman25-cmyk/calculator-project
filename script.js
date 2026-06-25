let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// INPUT
function appendValue(value) {
  display.value += value;
}

// CLEAR
function clearDisplay() {
  display.value = "";
}

// DELETE
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// CALCULATE + HISTORY
function calculate() {
  try {
    let result = eval(display.value);
    
    let expression = display.value + " = " + result;

    display.value = result;

    // add to history
    let li = document.createElement("li");
    li.textContent = expression;
    historyList.prepend(li);

  } catch {
    display.value = "Error";
  }
}

// DARK MODE TOGGLE
function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

// default theme
document.body.classList.add("light");