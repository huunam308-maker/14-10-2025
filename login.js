document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formdangnhap");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const validPassword = "123456";

  const errorBox = document.createElement("div");
  errorBox.classList.add("error-box");
  errorBox.style.display = "none";
  errorBox.style.color = "#fff";
  errorBox.style.background = "#ff4d4f";
  errorBox.style.padding = "10px";
  errorBox.style.borderRadius = "6px";
  errorBox.style.marginBottom = "10px";
  errorBox.style.textAlign = "center";
  errorBox.style.fontWeight = "500";
  form.prepend(errorBox);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (password === validPassword) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      window.location.href = "admin.html";
    } else {
      showError("Mật khẩu không đúng!");
    }
  });

  function showError(message) {
    errorBox.textContent = message;
    errorBox.style.display = "block";
  }

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (isLoggedIn === "true") {
    window.location.href = "admin.html";
  }
});
