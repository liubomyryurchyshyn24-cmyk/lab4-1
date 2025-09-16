function insert(value) {
  document.getElementById("display").value += value;
}

function calculate() {
  let expr = document.getElementById("display").value;
  try {
    document.getElementById("display").value = eval(expr);
  } catch {
    document.getElementById("display").value = "Error";
  }
}

function clearDisplay() {
  document.getElementById("display").value = "";
}
