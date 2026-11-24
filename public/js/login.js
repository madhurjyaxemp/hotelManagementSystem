const form = document.getElementById("loginForm");
const message = document.getElementById("message");

// 1. Add Event Listener to the form on submit

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const data = {
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
    };

    const emailRegex = /^[a-zA-z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let error = "";
    if (!emailRegex.test(data.email)) {
      error = "Provide a vaild email id";
    }
    // if (!passwordRegex.test(data.password)) {
    //   error = error + "Password must have letter alpabate and special char";
    // }

    if (error) {
      throw new Error(error);
    }

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (response.ok) {
      window.location.href = "../index.html";
    } else {
      message.textContent = result.message || "Connection Failed";
    }
  } catch (error) {
    message.textContent = error.message;
  }
});
