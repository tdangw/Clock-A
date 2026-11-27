// script.js
// Khởi tạo đồng hồ
document.addEventListener('DOMContentLoaded', () => {
  createClockNumbers();
  updateClock();
  updateDigitalClock();
  updateDate();

  setInterval(updateClock, 30); // Kim giây mượt
  setInterval(updateDigitalClock, 1000);
});

// Cập nhật đồng hồ
let lastSecond = new Date().getSeconds();
let secondAngle = lastSecond * 6; // góc ban đầu đúng theo hệ thống

function updateClock() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  const ms = now.getMilliseconds();

  const hourDeg = (h % 12) * 30 + m * 0.5;
  const minuteDeg = m * 6 + s * 0.1;

  // ✅ KHẮC PHỤC LỆCH GIỜ: Reset góc mỗi khi chuyển phút mới
  if (lastSecond === 59 && s === 0) {
    secondAngle = 0; // reset góc kim giây về 0° đúng với giây hệ thống
  } else if (s !== lastSecond) {
    secondAngle += 6; // cộng thêm 6° mỗi giây
  }

  lastSecond = s;

  const secondDeg = secondAngle + (ms / 1000) * 6; // chuyển động mượt giữa mỗi giây

  document.querySelector(
    '.hour-hand'
  ).style.transform = `rotate(${hourDeg}deg)`;
  document.querySelector(
    '.minute-hand'
  ).style.transform = `rotate(${minuteDeg}deg)`;
  document.querySelector(
    '.second-hand'
  ).style.transform = `rotate(${secondDeg}deg)`;

  // dot sáng dần
  document.querySelectorAll('.clock-dot').forEach((dot) => {
    const sec = parseInt(dot.dataset.second);
    dot.classList.toggle('active', sec <= s);
  });
}

// Đồng hồ số - digital clock
function updateDigitalClock() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  const s = now.getSeconds().toString().padStart(2, '0');
  document.querySelector('.digital-clock').textContent = `${h}:${m}:${s}`;
}

// Đồng bộ chuẩn giờ thực tế:
function syncDigitalClock() {
  updateDigitalClock();

  const now = new Date();
  const delay = 1000 - now.getMilliseconds(); // Thời gian đến đúng giây tiếp theo

  setTimeout(() => {
    updateDigitalClock(); // Chạy lần đầu tiên đúng giây
    setInterval(updateDigitalClock, 1000); // Tiếp tục đúng mỗi giây
  }, delay);
}

// Khởi chạy đồng hồ số khi trang được tải
document.addEventListener('DOMContentLoaded', syncDigitalClock);

function updateDate() {
  const now = new Date();
  const day = now.getDate().toString().padStart(2, '0');
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const year = now.getFullYear();
  const weekday = now.getDay();
  const weekdays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  document.querySelector(
    '.date'
  ).textContent = `${weekdays[weekday]} - ${day}/${month}/${year}`;
}

function createClockNumbers() {
  const clock = document.querySelector('.clock');
  const container = document.createElement('div');
  container.className = 'clock-numbers';

  for (let i = 0; i < 60; i++) {
    const angle = i * 6 - 90;
    const radius = 48;
    const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
    const y = 50 + radius * Math.sin((angle * Math.PI) / 180);
    const dot = document.createElement('div');
    dot.className = i % 5 === 0 ? 'clock-dot hour-dot' : 'clock-dot';
    dot.dataset.second = i; // gán dữ liệu phút/giây

    dot.style.left = `${x}%`;
    dot.style.top = `${y}%`;
    container.appendChild(dot);
  }

  for (let i = 1; i <= 12; i++) {
    const angle = i * 30 - 90;
    const x = 50 + 40 * Math.cos((angle * Math.PI) / 180);
    const y = 50 + 40 * Math.sin((angle * Math.PI) / 180);
    const div = document.createElement('div');
    div.className = 'clock-number';
    div.style.left = `${x}%`;
    div.style.top = `${y}%`;
    div.textContent = i;
    container.appendChild(div);
  }

  clock.appendChild(container);
}
