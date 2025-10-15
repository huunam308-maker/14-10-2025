document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
    return;
  }

  const userTableBody = document.getElementById("userTableBody");
  const userForm = document.getElementById("userForm");
  const logoutBtn = document.getElementById("logoutBtn");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  function renderUsers() {
    userTableBody.innerHTML = "";
    users.forEach((user, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td>
          <button class="action-btn edit-btn" data-index="${index}">Sửa</button>
          <button class="action-btn delete-btn" data-index="${index}">Xóa</button>
        </td>
      `;
      userTableBody.appendChild(row);
    });
  }

  userForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const role = document.getElementById("role").value.trim();

    if (name && email && role) {
      users.push({ name, email, role });
      localStorage.setItem("users", JSON.stringify(users));
      renderUsers();
      userForm.reset();
    }
  });

  userTableBody.addEventListener("click", function (e) {
    const index = e.target.dataset.index;
    if (e.target.classList.contains("delete-btn")) {
      users.splice(index, 1);
      localStorage.setItem("users", JSON.stringify(users));
      renderUsers();
    } else if (e.target.classList.contains("edit-btn")) {
      const user = users[index];
      const newName = prompt("Nhập họ tên mới:", user.name);
      const newEmail = prompt("Nhập email mới:", user.email);
      const newRole = prompt("Nhập vai trò mới:", user.role);

      if (newName && newEmail && newRole) {
        users[index] = { name: newName, email: newEmail, role: newRole };
        localStorage.setItem("users", JSON.stringify(users));
        renderUsers();
      }
    }
  });

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    window.location.href = "login.html";
  });

  renderUsers();
});
