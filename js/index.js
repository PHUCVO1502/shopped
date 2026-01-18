const page = localStorage.getItem("page");
const accountContainer1 = document.querySelector(".account-container1");
const accountContainer2 = document.querySelector(".account-container2");
const usernameSpan = document.getElementById("username");
const logOutBtn = document.querySelector(".dropdown-item");

if (page == "logIn") {
  Toastify({
    text: "Đăng nhập thành công!",
    duration: 3000,
    destination: "https://github.com/apvarun/toastify-js",
    newWindow: true,
    close: true,
    gravity: "top", // `top` or `bottom`
    position: "left", // `left`, `center` or `right`
    stopOnFocus: true, // Prevents dismissing of toast on hover
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    },
    onClick: function () {}, // Callback after click
  }).showToast();
  accountContainer1.classList.add("d-none");
  accountContainer2.classList.remove("d-none");
  const account = JSON.parse(localStorage.getItem("account"));
  usernameSpan.textContent = account.phone;
}

logOutBtn.addEventListener("click", () => {
  localStorage.setItem("page", "logOut");
  location.reload();
});
