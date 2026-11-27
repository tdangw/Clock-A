// weather.js

const cityOptions = [
  { value: 'hochiminh', label: 'TP. Hồ Chí Minh' },
  { value: 'hanoi', label: 'Hà Nội' },
  { value: 'baclieu', label: 'Bạc Liêu' },
];

function normalizeCityName(city) {
  const map = {
    baclieu: 'Bạc Liêu',
    hanoi: 'Hà Nội',
    hochiminh: 'Ho Chi Minh',
    hcm: 'Ho Chi Minh',
    danang: 'Đà Nẵng',
    cantho: 'Cần Thơ',
    dalat: 'Đà Lạt',
    nhatrang: 'Nha Trang',
  };
  const clean = city
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '');
  return map[clean] || city;
}

let openWeatherApiKey = '';
let weatherRefreshTimer;
let selectedWeatherCity = 'hochiminh';

async function getWeather(city = selectedWeatherCity) {
  selectedWeatherCity = city || selectedWeatherCity;
  if (!openWeatherApiKey) {
    openWeatherApiKey = window.prompt('Nhập OpenWeather API key của bạn (chỉ dùng trong tab này):')?.trim() || '';
    if (!openWeatherApiKey) return;
  }
  const name = normalizeCityName(city);
  const url = 'https://api.openweathermap.org/data/2.5/weather?q=' + encodeURIComponent(name) + '&units=metric&lang=vi&appid=' + openWeatherApiKey;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.cod === 200) {
      document.querySelector('.city').textContent = data.name;
      document.querySelector('.weather-temp').textContent = `${Math.round(
        data.main.temp
      )}°C`;
      document.querySelector('.weather-desc').textContent =
        data.weather[0].description;
      document.querySelector(
        '.weather-icon'
      ).src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    } else {
      alert('Không tìm thấy thành phố.');
    }
  } catch {
    alert('Lỗi kết nối API thời tiết.');
  }
}

function updateCity() {
  const city = document.getElementById('cityInput').value.trim();
  if (city) getWeather(city);
}

function toggleWeatherPopup() {
  closeAllPopups();

  const popup = document.createElement('div');
  popup.className = 'popup-panel';
  popup.innerHTML = `
    <div class="popup-content">
      <p>🌤 Chọn tỉnh/thành phố:</p>
      <select id="citySelect" style="padding: 6px 12px; border-radius: 6px;"></select>
      <br /><br />
      <button id="confirmCity">✅ Xác nhận</button>
      <button id="cancelPopup">❌ Đóng</button>
    </div>
  `;

  document.body.appendChild(popup);

  const select = document.getElementById('citySelect');
  cityOptions.forEach((city) => {
    const opt = document.createElement('option');
    opt.value = city.value;
    opt.textContent = city.label;
    select.appendChild(opt);
  });

  document.getElementById('confirmCity').onclick = () => {
    getWeather(select.value);
    popup.remove();
  };

  document.getElementById('cancelPopup').onclick = () => popup.remove();
}

function closeAllPopups() {
  document.querySelectorAll('.popup-panel').forEach((p) => p.remove());
}

window.toggleWeatherPopup = toggleWeatherPopup;
window.getWeather = getWeather;


window.getWeather = getWeather;
window.updateCity = updateCity;
