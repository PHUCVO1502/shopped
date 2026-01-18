let productList = [];
fetch("https://6950ad6070e1605a10884a2e.mockapi.io/api/v1/flashsale")
  .then((response) => response.json())
  .then((data) => {
    productList = data;
  })
  .catch((err) => console.log(err));

const searchInput = document.querySelector(".search-input");
const searchDropdown = document.querySelector(".search-dropdown");
const searchContainer = document.querySelector(".search-container");
const searchBtn = document.querySelector("#search-btn");

searchInput.addEventListener("focus", () => {
  if (searchInput.value.trim()) {
    filterAndDisplay(searchInput.value);
  }
});

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim();
  if (query.length > 0) {
    filterAndDisplay(query);
  } else {
    searchDropdown.classList.add("d-none");
  }
});

function filterAndDisplay(query) {
  const filtered = productList.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  const items = [
    `<p class="search-shop-item m-0 p-1">Tìm "<strong>${escapeHtml(
      query
    )}</strong>"</p>`,
    ...filtered.map(
      (product) =>
        `<a class="search-result-item m-0 p-1" style="text-decoration: none; color: black;" href="/html/product.html?id=${product.id}">${highlightMatch(
          product.name,
          query
        )}</a>`
    ),
  ];

  searchDropdown.innerHTML = items.join("");
  searchDropdown.classList.remove("d-none");

  document.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      searchDropdown.classList.add("d-none");
    });
  });

  document.querySelector(".search-shop-item")?.addEventListener("click", () => {
    searchDropdown.classList.add("d-none");
  });
}

function highlightMatch(text, query) {
  const regex = new RegExp(`(${escapeHtml(query)})`, "gi");
  return text.replace(regex, "<strong>$1</strong>");
}

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

searchBtn.addEventListener("click", (e) => {
  if (!searchContainer.contains(e.target)) {
    searchDropdown.classList.add("d-none");
  }
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchDropdown.classList.add("d-none");
  }
});
