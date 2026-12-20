const body = document.getElementById("employeeTableBody");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const sortSelect = document.getElementById("sortSelect");
const noEmployees = document.getElementById("noEmployees");
const employeeCount = document.getElementById("employeeCount");
const notice = document.getElementById("notice");
let employees = JSON.parse(localStorage.getItem("employees") || "[]");

function save() { localStorage.setItem("employees", JSON.stringify(employees)); }
function say(message) { notice.textContent = message; }
function makeButton(label, className, handler) {
  const button = document.createElement("button");
  button.textContent = label; button.className = `small ${className || ""}`;
  button.addEventListener("click", handler); return button;
}
function displayEmployees() {
  employees = JSON.parse(localStorage.getItem("employees") || "[]");
  body.innerHTML = "";
  employeeCount.textContent = employees.length;
  const search = searchInput.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const rows = employees.map((employee, index) => ({ employee, index })).filter(({ employee }) =>
    (String(employee.employeeName || "").toLowerCase().includes(search) ||
      String(employee.employeeId || "").toLowerCase().includes(search)) &&
    (!department || employee.department === department)
  );
  const sortKey = sortSelect.value === "id" ? "employeeId" : sortSelect.value === "department" ? "department" : "employeeName";
  rows.sort((a, b) => String(a.employee[sortKey] || "").localeCompare(String(b.employee[sortKey] || "")));
  noEmployees.hidden = rows.length !== 0;
  for (const { employee, index } of rows) {
    const tr = document.createElement("tr");
    for (const value of [employee.employeeId, employee.employeeName, employee.department, employee.designation, employee.experience]) {
      const td = document.createElement("td"); td.textContent = value || "Not Provided"; tr.appendChild(td);
    }
    const actions = document.createElement("td"); actions.className = "no-print";
    actions.appendChild(makeButton("View", "", () => {
      localStorage.setItem("viewEmployeeIndex", String(index));
      location.href = "employee-details.html";
    }));
    actions.appendChild(makeButton("Edit", "secondary", () => {
      localStorage.setItem("editEmployeeIndex", String(index)); location.href = "index.html";
    }));
    actions.appendChild(makeButton("Delete", "danger", () => {
      if (!confirm(`Delete employee ${employee.employeeName || employee.employeeId}?`)) return;
      employees.splice(index, 1); save(); displayEmployees(); say("Employee record deleted.");
    }));
    tr.appendChild(actions); body.appendChild(tr);
  }
}
searchInput.addEventListener("input", displayEmployees);
departmentFilter.addEventListener("change", displayEmployees);
sortSelect.addEventListener("change", displayEmployees);

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
document.getElementById("csvBtn").addEventListener("click", () => {
  const data = JSON.parse(localStorage.getItem("employees") || "[]");
  if (!data.length) { say("There are no records to export."); return; }
  const keys = Object.keys(data[0]);
  const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [keys.map(quote).join(","), ...data.map(row => keys.map(key => quote(row[key])).join(","))].join("\r\n");
  downloadFile("employees.csv", csv, "text/csv;charset=utf-8;");
  say("CSV file exported.");
});
document.getElementById("backupBtn").addEventListener("click", () => {
  const data = JSON.stringify(JSON.parse(localStorage.getItem("employees") || "[]"), null, 2);
  downloadFile("employee-backup.json", data, "application/json");
  say("Backup downloaded.");
});
document.getElementById("restoreInput").addEventListener("change", async event => {
  const file = event.target.files[0]; if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported) || !imported.every(item => item && typeof item === "object" && item.employeeId && item.email)) {
      throw new Error("Invalid backup format");
    }
    if (!confirm("Restore this backup? It will replace the current employee records.")) return;
    employees = imported; save(); displayEmployees(); say("Backup restored successfully.");
  } catch { say("Could not restore: please select a valid employee backup JSON file."); }
  event.target.value = "";
});
displayEmployees();
