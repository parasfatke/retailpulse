// RetailPulse - simple JavaScript

// 1. Dark mode button
function toggleDark() {
  document.body.classList.toggle("dark");
}

// 2. Show / hide a query output
function toggleOutput(id) {
  var box = document.getElementById(id);
  box.classList.toggle("hidden");
}

// 3. Search in a table: hide the rows that do not contain the typed text
function searchTable(inputId, tableId) {
  var text = document.getElementById(inputId).value.toLowerCase();
  var rows = document.getElementById(tableId).getElementsByTagName("tr");
  for (var i = 1; i < rows.length; i++) {          // i = 1 skips the header row
    var rowText = rows[i].innerText.toLowerCase();
    if (rowText.includes(text)) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}

// 4. Show one table at a time (tabs)
function showTab(name) {
  var tabs = document.getElementsByClassName("tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.add("hidden");
  }
  document.getElementById(name).classList.remove("hidden");
}

// 5. Feedback form validation
function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var result = document.getElementById("result");
  if (name == "" || email == "" || message == "") {
    result.innerText = "Please fill all the fields.";
  } else if (!email.includes("@")) {
    result.innerText = "Please enter a valid email.";
  } else {
    result.innerText = "Thank you " + name + "! Feedback received.";
  }
  return false;   // stops the page from reloading
}
