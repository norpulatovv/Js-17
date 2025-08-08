let user = JSON.parse(localStorage.getItem("user"));

let logOut = document.getElementById("logOut")

let ism = document.getElementById("ism");

let familiya = document.getElementById("familiya")

let coin = document.getElementById("p1")

ism.textContent = user?.ism;

familiya.textContent = `${user.family}`

p1.textContent = `${user.coin}`

p2.textContent = `${user.hp}`

logOut.addEventListener("click", function () {
    localStorage.removeItem("user")
    window.location.href = "./index.html"
})

function isLogin() {
    if (!localStorage.getItem("user")) {
        window.location.href = "./index.html"
    }
}

isLogin()