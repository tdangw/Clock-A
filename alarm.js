// alarm.js - xử lý báo thức

let alarms = JSON.parse(localStorage.getItem('alarms') || '[]');

function addAlarm() {
  const time = document.getElementById('alarmTime').value;
  if (!time) return alert('Vui lòng chọn giờ báo thức!');
  if (alarms.includes(time)) return alert('Giờ này đã có trong danh sách!');
  if (alarms.length >= 10) return alert('Tối đa 10 báo thức!');
  alarms.push(time);
  localStorage.setItem('alarms', JSON.stringify(alarms));
  renderAlarms();
}

function renderAlarms() {
  const ul = document.getElementById('alarmList');
  if (!ul) return;
  ul.innerHTML = '';
  alarms.forEach((time, index) => {
    const li = document.createElement('li');
    li.textContent = time;
    const btn = document.createElement('button');
    btn.textContent = '❌';
    btn.onclick = () => removeAlarm(index);
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function removeAlarm(index) {
  alarms.splice(index, 1);
  localStorage.setItem('alarms', JSON.stringify(alarms));
  renderAlarms();
}

function checkAlarms(currentTime) {
  if (alarms.includes(currentTime)) {
    alert('🔔 Báo thức đến giờ: ' + currentTime);
    alarms = alarms.filter((time) => time !== currentTime);
    localStorage.setItem('alarms', JSON.stringify(alarms));
    renderAlarms();
  }
}

function toggleAlarmsPopup() {
  closeAllPopups();
  const popup = document.createElement('div');
  popup.className = 'popup-panel';
  popup.innerHTML = `
    <div class="popup-content">
      <p>⏰ Thêm báo thức:</p>
      <input type="time" id="alarmTime" style="padding: 6px; border-radius: 6px;" />
      <br /><br />
      <button onclick="addAlarm()">➕ Thêm</button>
      <button onclick="closeAllPopups()">❌ Đóng</button>
      <ul id="alarmList" style="margin-top: 10px; text-align: left;"></ul>
    </div>
  `;
  document.body.appendChild(popup);
  renderAlarms();
}

function closeAllPopups() {
  document.querySelectorAll('.popup-panel').forEach((p) => p.remove());
}

window.toggleAlarmsPopup = toggleAlarmsPopup;

setInterval(() => {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  checkAlarms(`${h}:${m}`);
}, 60000);

window.addAlarm = addAlarm;
window.removeAlarm = removeAlarm;
window.renderAlarms = renderAlarms;
window.checkAlarms = checkAlarms;
