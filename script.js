let form = document.getElementById("form");
let login = document.getElementById("login");
let password = document.getElementById("password");
let hideSee = document.getElementById("hideSee");
let loginBtn = document.getElementById("loginBtn");
let error = document.getElementById("error");

alert("Login : 1300330\nParol: 29734")

let user = {
  ism: "Miraziz",
  family: "Norpulatov",
  login: "1300330",
  parol: 29734,
  coin: 500,
  hp: 11000,
  group: "nF-2308"
};

hideSee.addEventListener("click", () => {
  if (password.type == "password") {
    password.type = "text";
    hideSee.innerHTML = `<img src="./img/Eye.png">`;
  } else {
    password.type = "password";
    hideSee.innerHTML = `<img src="./img/Eye.png">`;
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (login.value == user.login && password.value == user.parol) {
    window.location.href = "./student.html";

    localStorage.setItem("user", JSON.stringify(user));
  } else {
    error.textContent = "Login yoki parol xato";
  }
});

function isbutton() {
  if (login.value.trim() !== "" && password.value.trim() !== "") {
    loginBtn.disabled = false;
    loginBtn.style.backgroundColor = "orangered"
  }
  else {
    loginBtn.style.backgroundColor = "#F69E86"
  }
};

login.addEventListener("input", isbutton);
password.addEventListener("input", isbutton);

function isLogin() {
  if (localStorage.getItem("user")) {
    window.location.href = "./student.html"
  }
};

isLogin();