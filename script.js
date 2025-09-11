const container = document.getElementById("container");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const image = document.getElementById("image");
const caption = document.getElementById("caption");
const alertBox = document.getElementById("alertBox");

// Switch Login/Register
showRegister.addEventListener("click", () => {
  container.classList.add("active");
  image.src = "https://cdn-icons-png.flaticon.com/512/747/747376.png";
  caption.textContent = "Join Us Today!";
});
showLogin.addEventListener("click", () => {
  container.classList.remove("active");
  image.src = "https://cdn-icons-png.flaticon.com/512/295/295128.png";
  caption.textContent = "Welcome Back!";
});

// Show alert messages
function showAlert(message, type = "info") {
  alertBox.textContent = message;
  alertBox.className = `alert ${type} show`;
  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 3000);
}

// Dummy login
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  if(user === "admin" && pass === "1234") {
    showAlert("Login Successful 🎉", "success");
  } else {
    showAlert("Invalid username or password ❌", "error");
  }
});

// Dummy register
document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  const user = document.getElementById("regUser").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPass").value.trim();

  if(user && email && pass) {
    showAlert("Account created ✅", "success");
    container.classList.remove("active");
    image.src = "https://cdn-icons-png.flaticon.com/512/295/295128.png";
    caption.textContent = "Welcome Back!";
  } else {
    showAlert("Please fill all fields ❌", "error");
  }
});
