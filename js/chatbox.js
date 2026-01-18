let productList = [];
fetch("https://6950ad6070e1605a10884a2e.mockapi.io/api/v1/flashsale")
  .then((response) => response.json())
  .then((data) => {
    productList = data;
  })
  .catch((err) => console.log(err));

// --- CẤU HÌNH ---
// HÃY ĐIỀN API KEY CỦA BẠN VÀO DƯỚI ĐÂY
const API_KEY = "AIzaSyC95QxziOty6RZuSJcTs_tEnDpr7lkJH7U";
// Cách viết chuẩn cho model Gemini 1.5 Flash
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

// --- DOM ELEMENTS ---
// THÊM SELECTOR MỚI CHO NÚT TOGGLE
const chatbotToggler = document.querySelector("#chatbot-toggler");
const chatList = document.querySelector(".chat-list");
const chatInput = document.querySelector("#chat-input");
const sendButton = document.querySelector("#send-btn");
const themeToggler = document.querySelector("#theme-toggler");
const body = document.body;

let userMessage = null;
let isGenerating = false;

// --- CÁC HÀM HỖ TRỢ (HELPER FUNCTIONS) ---
const createChatElement = (html, className) => {
  const div = document.createElement("li");
  div.classList.add("message", className);
  div.innerHTML = html;
  return div;
};

const formatText = (text) => {
  let formatted = text.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
  formatted = formatted.replace(/\n/g, "<br>");
  return formatted;
};

// --- LOGIC CHÍNH (API & TYPING) ---
// (Phần này giữ nguyên như cũ)
const generateResponse = async (incomingChatLi) => {
  const messageElement = incomingChatLi.querySelector(".text");
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      // ĐÂY CHÍNH LÀ PHẦN SYSTEM INSTRUCTION TRONG CODE
      systemInstruction: {
        role: "system",
        parts: [
          {
            text:
              "Bạn là một trợ lý mua sắm trực tuyến thân thiện và hiểu biết chuyên về các sản phẩm điện tử tiêu dùng. Nhiệm vụ của bạn là giúp khách hàng tìm kiếm sản phẩm phù hợp dựa trên nhu cầu và sở thích của họ. Cung cấp thông tin chi tiết về các sản phẩm, so sánh tính năng, giá cả và đưa ra đề xuất cá nhân hóa để nâng cao trải nghiệm mua sắm của khách hàng. Bằng những thông tin sản phẩm sau: " +
              JSON.stringify(productList),
          },
        ],
      },
      contents: [
        {
          parts: [{ text: userMessage }],
        },
      ],
    }),
  };
  try {
    const response = await fetch(API_URL, requestOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error.message);
    const apiResponse = data.candidates[0].content.parts[0].text;
    messageElement.innerHTML = formatText(apiResponse);
    incomingChatLi.classList.remove("loading");
  } catch (error) {
    messageElement.innerHTML = `<span style="color: #ff5252;">Lỗi: ${error.message}</span>`;
    incomingChatLi.classList.remove("loading");
  } finally {
    isGenerating = false;
    chatList.scrollTo(0, chatList.scrollHeight);
  }
};

const showLoadingAnimation = () => {
  const html = `
    <div class="message-content">
      <span class="bot-icon material-symbols-rounded">smart_toy</span>
      <p class="text"></p>
      <div class="loading-indicator"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>
    </div>
  `;
  const incomingChatLi = createChatElement(html, "incoming");
  incomingChatLi.classList.add("loading");
  chatList.appendChild(incomingChatLi);
  chatList.scrollTo(0, chatList.scrollHeight);
  generateResponse(incomingChatLi);
};

const handleChat = () => {
  userMessage = chatInput.value.trim();
  if (!userMessage || isGenerating) return;
  isGenerating = true;
  chatInput.value = "";
  chatInput.style.height = "45px"; // Reset height (đã chỉnh trong CSS mới)
  const html = `<div class="message-content"><p class="text">${userMessage.replace(/\n/g, "<br>")}</p></div>`;
  const outgoingChatLi = createChatElement(html, "outgoing");
  chatList.appendChild(outgoingChatLi);
  chatList.scrollTo(0, chatList.scrollHeight);
  setTimeout(showLoadingAnimation, 600);
};

// --- SỰ KIỆN (EVENT LISTENERS) ---

// SỰ KIỆN MỚI: BẬT/TẮT CHATBOT
chatbotToggler.addEventListener("click", () => {
  body.classList.toggle("show-chatbot");
});

// Các sự kiện cũ (Giữ nguyên)
chatInput.addEventListener("input", () => {
  chatInput.style.height = "45px"; // Chiều cao mặc định mới
  chatInput.style.height = `${chatInput.scrollHeight}px`;
});

chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
    e.preventDefault();
    handleChat();
  }
});

sendButton.addEventListener("click", handleChat);

themeToggler.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  themeToggler.innerText = body.classList.contains("light-mode")
    ? "dark_mode"
    : "light_mode";
});
