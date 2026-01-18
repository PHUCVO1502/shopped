const page = localStorage.getItem("page");

if (page == "signUp") {
  Toastify({
    text: "Đăng ký thành công!",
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
}

const btnSubmit = document.querySelector(".button-submit");
btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  const account = JSON.parse(localStorage.getItem("account"));
  console.log(account);
  if (
    account.phone === document.querySelector("#phone").value &&
    account.password === document.querySelector("#password").value
  ) {
    window.location.href = "http://127.0.0.1:5500/index.html#";
    localStorage.setItem("page", "logIn");
  } else {
    Toastify({
      text: "Sai số điện thoại hoặc mật khẩu!",
      duration: 3000,
      destination: "https://github.com/apvarun/toastify-js",
      newWindow: true,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "left", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: "linear-gradient(to right, #b00000ff, #c93d3dff)",
      },
      onClick: function () {}, // Callback after click
    }).showToast();
  }
});
