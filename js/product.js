fetch("https://6950ad6070e1605a10884a2e.mockapi.io/api/v1/flashsale")
  .then((response) => response.json())
  .then((data) => {
    displayFlashsale(data);
    displayTop(data);
    displayRec(data);
  })
  .catch((err) => console.log(err));

function displayFlashsale(items) {
  console.log(items);

  items.sort(() => 0.5 - Math.random());

  flashsaleList.innerHTML = "";
  items.forEach((data) => {
    const template = `<div class="flashsale-item d-flex flex-column">
          <a href="./html/product.html?id=${data.id}" style="text-decoration: none;">
            <img src="${data["flashsale-img"]}" alt="" />
            <p class="text-danger">${data.price}</p>
            <p class="text-decoration-line-through text-secondary">${data.saledPrice}</p>
            <div
              class="progress position-relative mb-2"
              role="progressbar"
              aria-label="Danger example"
              aria-valuenow="25"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                class="position-absolute top-50 start-50 translate-middle text-white fw-bold fs-6"
                style="width: 100%"
              >
                Đang Bán Chạy
              </div>
              <div
                class="progress-bar progress-bar-striped bg-danger progress-bar-animated"
                style="width: 25%"
              ></div>
            </div>
          </a>
        </div>`;
    flashsaleList.insertAdjacentHTML("beforeend", template);
  });
}

function displayTop(items) {
  console.log(items);

  items.sort(() => 0.5 - Math.random());

  topList.innerHTML = "";
  items.forEach((data) => {
    const template = `<div class="top-item">
          <img src="${data["top-img"]}" alt="" />
          <div class="top-item-desc">${data.desc}</div>
          <p>${data.name}</p>
        </div>`;
    topList.insertAdjacentHTML("beforeend", template);
  });
}

function displayRec(items) {
  console.log(items);
  items.sort(() => 0.5 - Math.random());

  recList.innerHTML = "";
  items.forEach((data) => {
    const template = `<div class="card">
          <div class="card-image">
            <img src="${data["flashsale-img"]}" alt="" />
            <div class="discount-badge">${data.discount}</div>
          </div>
          <div class="card-content">
            <h3 class="product-title">
              ${data.name}
            </h3>
            <div class="price-container">
              <span class="price">${data.price}</span>
              <span class="sold">${data.desc}</span>
            </div>
            <div class="card-buttons">
              <a class="btn btn-more" href="./html/product.html?id=${data.id}"><p>Mua ngay</p></a>
            </div>
          </div>
        </div>`;
    recList.insertAdjacentHTML("beforeend", template);
  });
}
