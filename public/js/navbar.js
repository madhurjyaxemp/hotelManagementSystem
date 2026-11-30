// Get the current USER
async function getCurrentUser() {
  try {
    const response = await fetch("/api/auth/me");
    if (!response.ok) return null;
    console.log("user already returned");
    const result = await response.json();
    return result.user;
  } catch (error) {
    return null;
  }
}

// Log Out
async function logOut() {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "./login.html";
}

function makeLink(text, href) {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = href;
  return a;
}

async function renderNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  const user = await getCurrentUser();

  nav.textContent = "";
  nav.append(makeLink("Home", "./index.html"));

  if (user) {
    console.log(` user is$(user)`);
    const hello = document.createElement("span");
    hello.textContent = `Hello ${user.name}`;

    const logoutBtn = document.createElement("button");
    logoutBtn.textContent = "Logout";
    logoutBtn.addEventListener("click", logOut);

    nav.append(hello, logOut);
  } else {
    nav.append(
      makeLink("login", "./login.html"),
      makeLink("register", "./register.html"),
    );
  }
}

renderNavbar();
