// 1. Thiết lập thời điểm kết thúc (ví dụ 24/12/2025 00:00:00)
const deadline = new Date().getTime() + 2 * 18 * 60 * 60 * 1000;

function updateCountdown() {
const now = Date.now();
const diff = deadline - now;

if (diff <= 0) {
    // Nếu đã qua thời gian
    clearInterval(timerInterval);
    document.getElementById("countdown").innerHTML = "Đã kết thúc!";
    return;
}

// 2. Tính toán ngày/giờ/phút/giây
const days = Math.floor(diff / (1000 * 60 * 60 * 24));
const hours = Math.floor(
    (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
);
const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
const seconds = Math.floor((diff % (1000 * 60)) / 1000);

// 3. Cập nhật lên giao diện
document.getElementById("days").textContent = String(days).padStart(
    2,
    "0"
);
document.getElementById("hours").textContent = String(hours).padStart(
    2,
    "0"
);
document.getElementById("minutes").textContent = String(
    minutes
).padStart(2, "0");
document.getElementById("seconds").textContent = String(
    seconds
).padStart(2, "0");
}

// Chạy ngay lần đầu, sau đó cứ mỗi giây
updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);