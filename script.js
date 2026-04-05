let employees = [];
let id = 1;

function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const profession = document.getElementById("profession").value.trim();
  const age = document.getElementById("age").value.trim();
  const message = document.getElementById("message");

  //Error handling
  if (!name || !profession || !age) {
    message.textContent = "Error: Please fill all fields";
    message.className = "error";
    return;
  }

  //Add employee object
  const newEmployee = {
    id: id++,
    name: name,
    profession: profession,
    age: age
  };

  employees.push(newEmployee);

  //Success message
  message.textContent = "Success: Employee added";
  message.className = "success";

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("profession").value = "";
  document.getElementById("age").value = "";

  renderEmployees();
}

function renderEmployees() {
  const container = document.getElementById("employees");

  if (employees.length === 0) {
    container.innerHTML = "You have 0 employees.";
    return;
  }

  container.innerHTML = "";

  employees.forEach(emp => {
    const div = document.createElement("div");
    div.className = "employee";

    div.innerHTML = `
      <span>${emp.id}. Name: ${emp.name}, Profession: ${emp.profession}, Age: ${emp.age}</span>
      <button onclick="deleteEmployee(${emp.id})">Delete User</button>
    `;

    container.appendChild(div);
  });
}

function deleteEmployee(empId) {
  employees = employees.filter(emp => emp.id !== empId);
  renderEmployees();
}

// Initial render
renderEmployees();