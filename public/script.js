const button = document.getElementById("testButton");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  try {
    const response = await fetch("api/health");
    const data = await response.json();

    result.textContent = data.message;
  } catch (err) {
    result.textContent = "Could not connect to the backend";
    console.error(err);
  }
});
