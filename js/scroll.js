const right2 = document.querySelector("#arrow-right2");
const flashsaleList = document.querySelector("#flashsale-list");
const left2 = document.querySelector("#arrow-left2");
console.log(right2);
const right3 = document.querySelector("#arrow-right3");
const topList = document.querySelector(".top-list");
const left3 = document.querySelector("#arrow-left3");
console.log(topList);
const recList = document.querySelector(".rec-list");
const moreBtn = document.querySelector(".see-more");

right2.addEventListener("click", () => {
  flashsaleList.scrollBy({
    top: 0,
    left: 500,
    behavior: "smooth",
  });

  if (
    flashsaleList.scrollLeft >=
    flashsaleList.scrollWidth - flashsaleList.clientWidth - 500
  ) {
    right2.classList.add("d-none");
  }

  left2.classList.remove("d-none");
});

left2.addEventListener("click", () => {
  flashsaleList.scrollBy({
    top: 0,
    left: -501,
    behavior: "smooth",
  });

  if (flashsaleList.scrollLeft - 501 <= 0) {
    left2.classList.add("d-none");
  }
  right2.classList.remove("d-none");
});

right3.addEventListener("click", () => {
  topList.scrollBy({
    top: 0,
    left: 500,
    behavior: "smooth",
  });

  if (topList.scrollLeft >= topList.scrollWidth - topList.clientWidth - 500) {
    right3.classList.add("d-none");
  }

  left3.classList.remove("d-none");
});

left3.addEventListener("click", () => {
  topList.scrollBy({
    top: 0,
    left: -501,
    behavior: "smooth",
  });

  if (topList.scrollLeft - 501 <= 0) {
    left3.classList.add("d-none");
  }
  right3.classList.remove("d-none");
});

moreBtn.addEventListener("click", () => {
  recList.style.maxHeight = "none";
  moreBtn.style.display = "none";
});
