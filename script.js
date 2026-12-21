
// ==========================================
// EMPLOYEE REGISTRATION PORTAL
// ==========================================

// Get HTML elements
const form = document.getElementById("employeeForm");
const steps = [...document.querySelectorAll(".form-step")];

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");

const progressFill = document.getElementById("progressFill");
const stepText = document.getElementById("stepText");
const progressPercent = document.getElementById("progressPercent");
const notice = document.getElementById("notice");

// Current form step
let currentStep = 0;

// Editing employee index
let editIndex = localStorage.getItem("editEmployeeIndex");

// Employee records
let employees = JSON.parse(
  localStorage.getItem("employees") || "[]"
);


// ==========================================
// SET PASSING YEAR LIMITS
// ==========================================

const passingYearInput = form.elements.namedItem("passingYear");

const currentYear = new Date().getFullYear();

if (passingYearInput) {
  passingYearInput.min = "1950";
  passingYearInput.max = String(currentYear);
  passingYearInput.step = "1";
}


// ==========================================
// SHOW NOTIFICATION
// ==========================================

function showNotice(message, isError = false) {

  notice.textContent = message;

  notice.classList.remove(
    "notice-success",
    "notice-error"
  );

  notice.classList.add(
    isError ? "notice-error" : "notice-success"
  );
}


// ==========================================
// DISPLAY CURRENT FORM STEP
// ==========================================

function showStep() {

  steps.forEach((step, i) => {

    step.classList.toggle(
      "active",
      i === currentStep
    );

  });

  const percent = Math.round(
    ((currentStep + 1) / steps.length) * 100
  );

  stepText.textContent =
    `Step ${currentStep + 1} of ${steps.length}`;

  progressPercent.textContent = `${percent}%`;

  progressFill.style.width = `${percent}%`;

  prevBtn.hidden = currentStep === 0;

  nextBtn.hidden = currentStep === steps.length - 1;

  submitBtn.hidden = currentStep !== steps.length - 1;
}


// ==========================================
// VALIDATE CURRENT FORM STEP
// ==========================================

function validateCurrentStep() {

  const fields = [
    ...steps[currentStep].querySelectorAll(
      "input, select, textarea"
    )
  ];

  for (const field of fields) {

    // Clear previous custom error
    field.setCustomValidity("");

    // ==================================
    // EMAIL VALIDATION
    // ==================================

    if (field.name === "email") {

      const email = field.value.trim();

      if (email === "") {

        field.setCustomValidity(
          "Please enter your email address."
        );

      }
      else {

        const emailPattern =
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {

          field.setCustomValidity(
            "Please enter a valid email address, e.g. name@gmail.com"
          );

        }

      }

    }


    // ==================================
    // EMPLOYEE ID VALIDATION
    // ==================================

    if (field.name === "employeeId") {

      const employeeId = field.value.trim();

      const employeeIdPattern =
        /^[A-Za-z0-9-]+$/;

      if (
        employeeId !== "" &&
        !employeeIdPattern.test(employeeId)
      ) {

        field.setCustomValidity(
          "Employee ID can contain only letters, numbers and hyphens."
        );

      }

    }


    // ==================================
    // PASSING YEAR VALIDATION
    // ==================================

    if (
      field.name === "passingYear" &&
      field.value.trim() !== ""
    ) {

      const year = Number(field.value);

      if (
        !Number.isInteger(year) ||
        year < 1950 ||
        year > new Date().getFullYear()
      ) {

        field.setCustomValidity(
          `Passing year must be between 1950 and ${new Date().getFullYear()}.`
        );

      }

    }


    // ==================================
    // CHECK FIELD VALIDITY
    // ==================================

    if (!field.checkValidity()) {

      if (field.name !== "email" &&
        field.name !== "employeeId" &&
        field.name !== "passingYear") {

        if (field.validity.valueMissing) {

          field.setCustomValidity(
            "Please fill out this field."
          );

        }

        else if (field.validity.typeMismatch) {

          field.setCustomValidity(
            "Please enter a valid value."
          );

        }

        else if (field.validity.patternMismatch) {

          field.setCustomValidity(
            "Please enter a valid value."
          );

        }

        else if (
          field.validity.rangeUnderflow ||
          field.validity.rangeOverflow
        ) {

          field.setCustomValidity(
            "Please enter a valid value within the allowed range."
          );

        }

        else if (field.validity.stepMismatch) {

          field.setCustomValidity(
            "Please enter a whole number."
          );

        }

        else {

          field.setCustomValidity(
            "Please enter a valid value."
          );

        }

      }

      field.reportValidity();

      field.focus();

      return false;

    }

  }

  return true;
}


// ==========================================
// GET EMPLOYEE RECORDS
// ==========================================

function getEmployees() {

  return JSON.parse(
    localStorage.getItem("employees") || "[]"
  );

}


// ==========================================
// LOAD EMPLOYEE DETAILS FOR EDITING
// ==========================================

function loadEmployeeForEdit() {

  if (editIndex === null) return;

  const index = Number(editIndex);

  const record = employees[index];

  if (
    !record ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= employees.length
  ) {

    localStorage.removeItem("editEmployeeIndex");

    editIndex = null;

    return;

  }

  for (const [key, value] of Object.entries(record)) {

    const field = form.elements.namedItem(key);

    if (field) {

      field.value = value ?? "";

    }

  }

  showNotice(
    "Editing an existing employee record."
  );

}


// ==========================================
// NEXT BUTTON
// ==========================================

nextBtn.addEventListener("click", () => {

  if (!validateCurrentStep()) return;

  currentStep = Math.min(
    currentStep + 1,
    steps.length - 1
  );

  showStep();

});


// ==========================================
// PREVIOUS BUTTON
// ==========================================

prevBtn.addEventListener("click", () => {

  currentStep = Math.max(
    currentStep - 1,
    0
  );

  showStep();

});


// ==========================================
// RESET BUTTON
// ==========================================

resetBtn.addEventListener("click", () => {

  if (!confirm("Clear all fields in this form?")) {
    return;
  }

  form.reset();

  editIndex = null;

  localStorage.removeItem("editEmployeeIndex");

  currentStep = 0;

  showStep();

  showNotice("Form cleared.");

});


// ==========================================
// SUBMIT REGISTRATION FORM
// ==========================================

form.addEventListener("submit", event => {

  event.preventDefault();

  // Validate all five steps
  for (let i = 0; i < steps.length; i++) {

    currentStep = i;

    showStep();

    if (!validateCurrentStep()) {

      return;

    }

  }


  // ======================================
  // COLLECT FORM DATA
  // ======================================

  const data = Object.fromEntries(
    new FormData(form).entries()
  );

  // Normalize email and trim spaces
  data.email = data.email.trim().toLowerCase();

  data.employeeId = data.employeeId.trim();


  // ======================================
  // GET LATEST EMPLOYEE RECORDS
  // ======================================

  employees = getEmployees();


  // ======================================
  // CHECK EDITING STATUS
  // ======================================

  const editing = editIndex !== null;

  const currentIndex = editing
    ? Number(editIndex)
    : -1;


  // ======================================
  // CHECK DUPLICATE EMPLOYEE ID
  // ======================================

  const duplicateId = employees.some((item, i) => {

    return (
      String(item.employeeId).trim().toLowerCase() ===
      data.employeeId.toLowerCase() &&
      i !== currentIndex
    );

  });


  // ======================================
  // CHECK DUPLICATE EMAIL
  // ======================================

  const duplicateEmail = employees.some((item, i) => {

    return (
      String(item.email).trim().toLowerCase() ===
      data.email &&
      i !== currentIndex
    );

  });


  // ======================================
  // DUPLICATE EMPLOYEE ID MESSAGE
  // ======================================

  if (duplicateId) {

    currentStep = 1;

    showStep();

    form.elements.namedItem("employeeId").focus();

    showNotice(
      "This Employee ID is already registered.",
      true
    );

    return;

  }


  // ======================================
  // DUPLICATE EMAIL MESSAGE
  // ======================================

  if (duplicateEmail) {

    currentStep = 0;

    showStep();

    form.elements.namedItem("email").focus();

    showNotice(
      "This email address is already registered.",
      true
    );

    return;

  }


  // ======================================
  // UPDATE OR ADD EMPLOYEE
  // ======================================

  if (editing && employees[currentIndex]) {

    employees[currentIndex] = data;

  }
  else {

    employees.push(data);

  }


  // ======================================
  // SAVE EMPLOYEE RECORDS
  // ======================================

  localStorage.setItem(
    "employees",
    JSON.stringify(employees)
  );

  localStorage.setItem(
    "employeeDetails",
    JSON.stringify(data)
  );


  // ======================================
  // CLEAR EDITING INFORMATION
  // ======================================

  localStorage.removeItem("editEmployeeIndex");

  editIndex = null;


  // ======================================
  // RESET FORM AFTER SUCCESSFUL SUBMISSION
  // ======================================

  form.reset();

  currentStep = 0;

  showStep();


  // ======================================
  // SUCCESS MESSAGE
  // ======================================

  showNotice(
    editing
      ? "Employee record updated successfully."
      : "Employee registered successfully."
  );

});


// ==========================================
// INITIALIZE FORM
// ==========================================

loadEmployeeForEdit();

showStep();
