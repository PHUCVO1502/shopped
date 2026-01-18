// Get the full query string part of the URL (e.g., "?user=JohnDoe&id=123")
const queryString = window.location.search;

// Create a URLSearchParams object to easily extract parameters
const urlParams = new URLSearchParams(queryString);

// Get the value of the 'user' parameter
const id = urlParams.get("id");

console.log(id);

fetch("https://6950ad6070e1605a10884a2e.mockapi.io/api/v1/flashsale/" + id)
  .then((response) => response.json())
  .then((data) => {
    displayDetailProduct(data);
  })
  .catch((err) => console.log(err));

function displayDetailProduct(product) {
  const detailContainer = document.querySelector(".detail-product-container");

  detailContainer.innerHTML = "";

  const template = `
       <div class="container p-4 product-main-section">
        <div class="product-wrapper">
          <div class="product-images-col">
            <div><img class="main-image" src="${product["flashsale-img"]}" alt="" /></div>
            <div class="social-share-row">
              <div class="share-icons">
                Chia sẻ:
                <span style="color: #3b5999"
                  ><i class="fa-brands fa-facebook-messenger"></i
                ></span>
                <span style="color: #3b5999"
                  ><i class="fa-brands fa-facebook"></i
                ></span>
                <span style="color: #e60023"
                  ><i class="fa-brands fa-pinterest"></i
                ></span>
                <span style="color: #1da1f2"
                  ><i class="fa-brands fa-twitter"></i
                ></span>
              </div>
              <div class="like-action">
                <i class="fa-regular fa-heart"></i> <span>Đã thích (1,1k)</span>
              </div>
            </div>
          </div>

          <div class="product-details-col">
            <h1 class="product-title">
              <span class="badge-favorite">Yêu thích+</span>
              ${product.name}
            </h1>

            <div class="meta-info">
              <span class="rating">5.0</span>
              <span class="stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </span>
              <span class="separator">|</span>
              <span class="rating-count">16,4k</span>
              <span style="color: #555; margin-left: 5px">Đánh Giá</span>
              <span class="separator">|</span>
              <span class="sold-count">${product.desc}</span>
            </div>

            <div class="price-section">
              <span class="original-price">${product.saledPrice}</span>
              <span class="current-price">
                <span class="currency-symbol">₫</span>${product.price}
              </span>
              <span class="discount-badge">${product.discount}</span>
            </div>

            <div class="info-row">
              <div class="row-label">Mã giảm giá của Shop</div>
              <div class="row-content">
                <span class="shop-voucher-tag">Giảm 8%</span>
                <span class="shop-voucher-tag">Giảm ₫5k</span>
                <span class="shop-voucher-tag">Giảm ₫15k</span>
              </div>
            </div>

            <div class="info-row">
              <div class="row-label">Deal Sốc</div>
              <div class="row-content">
                <span class="deal-badge">Mua Kèm Deal Sốc</span>
              </div>
            </div>

            <div class="info-row">
              <div class="row-label">Vận Chuyển</div>
              <div class="row-content">
                <div class="shipping-info">
                  <div class="shipping-icon">
                    <i class="fa-solid fa-truck-fast"></i>
                  </div>
                  <div>
                    <div class="freeship-badge">
                      <i class="fa-solid fa-truck-plane freeship-icon-img"></i>
                      <span>Miễn phí vận chuyển</span>
                    </div>
                    <div style="margin-bottom: 5px">
                      <span style="color: var(--text-secondary)"
                        >Vận Chuyển Tới</span
                      >
                      <span style="margin-left: 10px; font-weight: 500"
                        >Phường Bến Nghé, Quận 1</span
                      >
                      <i
                        class="fa-solid fa-chevron-down"
                        style="margin-left: 5px; font-size: 12px"
                      ></i>
                    </div>
                    <div>
                      <span style="color: var(--text-secondary)"
                        >Phí Vận Chuyển</span
                      >
                      <span style="margin-left: 10px; font-weight: 500"
                        >₫0</span
                      >
                      <i
                        class="fa-solid fa-chevron-down"
                        style="margin-left: 5px; font-size: 12px"
                      ></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="info-row"
              style="
                align-items: center;
                border-top: 1px solid #f1f1f1;
                padding-top: 20px;
              "
            >
              <div class="row-content" style="display: flex">
                <div class="policy-item">
                  <i class="fa-solid fa-rotate-left policy-icon"></i>
                  <span>Trả hàng miễn phí 15 ngày</span>
                </div>
                <div class="policy-item">
                  <i
                    class="fa-solid fa-shield-halved policy-icon"
                    style="color: #00bfa5"
                  ></i>
                  <span
                    >Bảo hiểm
                    <span class="policy-text-highlight"
                      >Thiệt hại sản phẩm</span
                    ></span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="product-description-container">
        <div class="section-header">Chi tiết sản phẩm</div>
        <div class="section-content">
          <div class="spec-row">
            <div class="spec-label">Danh Mục</div>
            <div class="spec-value">
              <a href="#" class="spec-link">Shopee</a> >
              <a href="#" class="spec-link">Phụ Kiện & Trang Sức Nữ</a> >
              <a href="#" class="spec-link">Móc khóa</a>
            </div>
          </div>
          <div class="spec-row">
            <div class="spec-label">Chất liệu</div>
            <div class="spec-value">Nhựa cao cấp / Acrylic</div>
          </div>
          <div class="spec-row">
            <div class="spec-label">Số lượng hàng khuyến mãi</div>
            <div class="spec-value">414</div>
          </div>
          <div class="spec-row">
            <div class="spec-label">Số lượng hàng còn lại</div>
            <div class="spec-value">12.345</div>
          </div>
          <div class="spec-row">
            <div class="spec-label">Gửi từ</div>
            <div class="spec-value">TP. Hồ Chí Minh</div>
          </div>
        </div>
    `;
  detailContainer.insertAdjacentHTML("beforeend", template);
}
