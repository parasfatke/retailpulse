// Live page: talks to the Flask backend using fetch()
var API = "http://localhost:5000";

// make an HTML table from the data that comes from the backend
function makeTable(data) {
  var html = "<div class='scroll'><table><tr>";
  for (var i = 0; i < data.columns.length; i++) {
    html += "<th>" + data.columns[i] + "</th>";
  }
  html += "</tr>";
  for (var r = 0; r < data.rows.length; r++) {
    html += "<tr>";
    for (var c = 0; c < data.rows[r].length; c++) {
      html += "<td>" + data.rows[r][c] + "</td>";
    }
    html += "</tr>";
  }
  return html + "</table></div>";
}

// Button 1: load the live numbers
function loadStats() {
  fetch(API + "/api/stats")
    .then(function (response) { return response.json(); })
    .then(function (data) {
      document.getElementById("stats").innerHTML = makeTable(data);
      document.getElementById("status").innerText = "Connected to MySQL";
    })
    .catch(function () {
      document.getElementById("status").innerText = "Backend is not running. Run: python app.py";
    });
}

// Button 2: run the SQL typed in the box
function runSql() {
  var sql = document.getElementById("sql").value;
  fetch(API + "/api/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sql: sql })
  })
    .then(function (response) { return response.json(); })
    .then(function (data) {
      if (data.error) {
        document.getElementById("output").innerText = "Error: " + data.error;
      } else {
        document.getElementById("output").innerHTML = makeTable(data);
      }
    })
    .catch(function () {
      document.getElementById("output").innerText = "Backend is not running.";
    });
}

loadStats();   // run once when the page opens
