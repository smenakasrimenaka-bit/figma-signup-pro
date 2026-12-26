function signup() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const message = document.getElementById("message");

  if (!name || !email || !password) {
    message.textContent = "Please fill all fields!";
    message.style.color = "red";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "Enter a valid email!";
    message.style.color = "red";
    return;
  }

  if (password.length < 8) {
    message.textContent = "Password must be 8 characters!";
    message.style.color = "red";
    return;
  }

  message.textContent = "Account created successfully!";
  message.style.color = "green";
}