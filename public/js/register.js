const form = document.getElementById("register-from");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "Hello world";

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    password: document.getElementById("password").value,
  };
  try {
    // Validating input from font end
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

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log(result);

    if (response.ok) {
      window.location.href = "../index.html";
    } else {
      message.textContent = result.message;
    }
  } catch (error) {
    message.textContent = "Could not connect to the server";
  }
  // message.textContent = result;
});
