
const employees = JSON.parse(
    localStorage.getItem("employees")
) || [];

// Department counts
const departmentCounts = {};

employees.forEach(employee => {

    const department =
        employee.department || "Not Provided";

    departmentCounts[department] =
        (departmentCounts[department] || 0) + 1;

});

// Display statistics
document.getElementById("totalCount").textContent =
    employees.length;

document.getElementById("departmentCount").textContent =
    Object.keys(departmentCounts).length;

document.getElementById("fresherCount").textContent =
    employees.filter(employee =>
        employee.experience === "Fresher"
    ).length;

document.getElementById("departmentTotal").textContent =
    employees.length;


// Department Overview
const departmentStats =
    document.getElementById("departmentStats");

if (employees.length === 0) {

    departmentStats.textContent =
        "No employee records available.";

} else {

    Object.entries(departmentCounts)
        .sort((a, b) => b[1] - a[1])
        .forEach(([department, count]) => {

            const percentage =
                Math.round((count / employees.length) * 100);

            const row = document.createElement("div");
            row.className = "department-row";

            const meta = document.createElement("div");
            meta.className = "department-meta";

            const name = document.createElement("span");
            name.textContent = department;

            const value = document.createElement("span");
            value.textContent = `${count} (${percentage}%)`;

            meta.append(name, value);

            const track = document.createElement("div");
            track.className = "department-track";

            const fill = document.createElement("div");
            fill.className = "department-fill";

            fill.style.width = `${percentage}%`;

            track.appendChild(fill);

            row.append(meta, track);

            departmentStats.appendChild(row);

        });

}


// Recently Added Employees
const recentEmployees =
    document.getElementById("recentEmployees");

const latestEmployees =
    employees.slice(-5).reverse();

if (latestEmployees.length === 0) {

    recentEmployees.textContent =
        "No recent employees available.";

} else {

    const table = document.createElement("table");
    table.className = "recent-table";

    const thead = document.createElement("thead");

    thead.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Employee ID</th>
        </tr>
    `;

    const tbody = document.createElement("tbody");

    latestEmployees.forEach(employee => {

        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent =
            employee.employeeName || "Not Provided";

        const department = document.createElement("td");
        department.textContent =
            employee.department || "Not Provided";

        const id = document.createElement("td");

        const chip = document.createElement("span");
        chip.className = "employee-chip";
        chip.textContent =
            employee.employeeId || "N/A";

        id.appendChild(chip);

        row.append(name, department, id);

        tbody.appendChild(row);

    });

    table.append(thead, tbody);

    recentEmployees.appendChild(table);

}
