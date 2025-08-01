// -----
// FOR student registration (index.html)
// ----
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const studentClass = document.getElementById("class").value;

    const res = await fetch("/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, roll, class: studentClass }),
    });

    const data = await res.json();

    const msg = document.getElementById("message");
    msg.textContent = data.message;
    msg.style.color = "green";

    // Clear form
    form.reset();
  });
}

// -----
// FOR showing student list (students.html)
// ----
if (window.location.pathname.includes("students.html")) {
  fetch('/students')
    .then(response => response.json())
    .then(data => {
      const tableBody = document.getElementById("studentsTableBody");

      data.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${student.name}</td>
          <td>${student.roll}</td>
          <td>${student.class}</td>
        `;

        tableBody.appendChild(row);
      });
    })
    .catch(error => {
      console.error('Error fetching students:', error);
    });
}