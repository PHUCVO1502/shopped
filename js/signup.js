const phone = document.querySelector("#phone");
const password = document.querySelector("#password");
const cfPassword = document.querySelector("#cf-password");
const next = document.querySelector(".next");

function clearInput() {
  phone.value = "";
  password.value = "";
  cfPassword.value = "";
}
const btnSubmit = document.querySelector(".button-submit");
btnSubmit.addEventListener("click", (e) => {
  e.preventDefault(); // Ngăn chặn hành vi mặc định load lại trang của thẻ form

  //   bắt lỗi bằng regex
  const regexPhone =
    /^(0|\+84)(3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5|8|9]|9[0-4|6-9])[0-9]{7}$/;

  const regexPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  console.log(regexPhone.test(phone.value));

  if (!regexPhone.test(phone.value)) {
    Toastify({
      text: "Số điện thoại không hợp lệ!",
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
  } else if (regexPhone.test(phone.value)) {
    next.classList.remove("d-none");
    phone.parentElement.classList.add("d-none");
    btnSubmit.textContent = "Đăng Ký";
    const account = {
      phone: phone.value,
    };
    if (regexPassword.test(password.value)) {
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
          background: "linear-gradient(to right, #3eb000ff, #50c93dff)",
        },
        onClick: function () {}, // Callback after click
      }).showToast();
      const account = {
        phone: phone.value,
        password: password.value,
      };
      // setTimeout(() => {
      localStorage.setItem("page", "signUp");
      window.location.href = "logIn.html";
      // }, 3000);

      // localStorage lưu trữ dữ liệu dưới dạng chuỗi, dùng stringify để chuyển object thành chuỗi

      localStorage.setItem("account", JSON.stringify(account));
      // localStorage.setItem("isRegister", true);
      localStorage.setItem("page", "signUp");
    }
  }
});
