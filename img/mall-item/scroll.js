const right2 = document.querySelector("#arrow-right2");
const flashsaleList = document.querySelector("#flashsale-list");
const left2 = document.querySelector("#arrow-left2");
console.log(right2);

right2.addEventListener("click", () => {
  flashsaleList.scrollBy({
    top: 0,
    left: 500,
    behavior: "smooth",
  });
  left2.classList.remove("d-none");
  if (flashsaleList.scrollRight - 501 <= 0) {
    right2.classList.add("d-none");
  }
});

left2.addEventListener("click", () => {
  flashsaleList.scrollBy({
    top: 0,
    left: -501,
    behavior: "smooth",
  });
  console.log(flashsaleList.scrollLeft);

  if (flashsaleList.scrollLeft - 501 <= 0) {
    left2.classList.add("d-none");
  }
});
