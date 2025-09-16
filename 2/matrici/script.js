function generateTable() {
  const m = parseInt(document.getElementById("rows").value);
  const n = parseInt(document.getElementById("cols").value);
  let table = "<table>";
  let product = 1;

  for (let i = 1; i <= m; i++) {
    table += "<tr>";
    for (let j = 1; j <= n; j++) {
      let value = (-2 * i) / j;
      table += "<td>" + value.toFixed(2) + "</td>";
      if (j === n) {
        product *= value;
      }
    }
    table += "</tr>";
  }

  table += "</table>";
  document.getElementById("tableContainer").innerHTML = table;
  document.getElementById("result").innerText =
    "Добуток елементів останнього стовпчика = " + product.toFixed(2);
}
