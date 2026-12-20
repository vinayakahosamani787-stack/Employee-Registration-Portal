const fields = {
  personalDetails: ["employeeName", "dob", "gender", "email", "phone", "address"],
  departmentDetails: ["employeeId", "department", "designation", "joiningDate"],
  qualificationDetails: ["qualification", "specialization", "university", "passingYear"],
  experienceDetails: ["experience", "previousCompany", "previousDesignation", "duration", "skills"],
  emergencyDetails: ["contactName", "relationship", "emergencyPhone", "emergencyAddress"]
};
const labels = {
  employeeName: "Employee Name", dob: "Date of Birth", gender: "Gender", email: "Email", phone: "Phone", address: "Address",
  employeeId: "Employee ID", department: "Department", designation: "Designation", joiningDate: "Joining Date",
  qualification: "Qualification", specialization: "Specialization", university: "University", passingYear: "Passing Year",
  experience: "Experience", previousCompany: "Previous Company", previousDesignation: "Previous Designation", duration: "Duration", skills: "Skills",
  contactName: "Contact Name", relationship: "Relationship", emergencyPhone: "Emergency Phone", emergencyAddress: "Emergency Address"
};
const employees = JSON.parse(localStorage.getItem("employees") || "[]");
const selectedIndex = localStorage.getItem("viewEmployeeIndex");
let data = selectedIndex !== null ? employees[Number(selectedIndex)] : JSON.parse(localStorage.getItem("employeeDetails") || "null");
localStorage.removeItem("viewEmployeeIndex");
if (!data) {
  document.getElementById("profileCard").hidden = true;
  document.getElementById("missingMessage").hidden = false;
} else {
  document.getElementById("profileName").textContent = data.employeeName || "Employee Details";
  for (const [containerId, keys] of Object.entries(fields)) {
    const container = document.getElementById(containerId);
    keys.forEach(key => {
      const item = document.createElement("div"); item.className = "detail-item";
      const strong = document.createElement("strong"); strong.textContent = labels[key];
      const span = document.createElement("span"); span.textContent = data[key] || "Not Provided";
      item.append(strong, span); container.appendChild(item);
    });
  }
}
document.getElementById("printBtn").addEventListener("click", () => window.print());
