// notes.js - quản lý ghi chú và popup

let notes = JSON.parse(localStorage.getItem('notes') || '[]');

function saveNote() {
  const content = document.getElementById('noteInput').value.trim();
  if (!content) return alert('Không thể lưu ghi chú rỗng!');
  const id = Date.now();
  notes.push({ id, content });
  localStorage.setItem('notes', JSON.stringify(notes));
  document.getElementById('noteInput').value = '';
  renderNotes();
}

function renderNotes() {
  const container = document.getElementById('notesList');
  if (!container) return;
  container.innerHTML = '';
  notes
    .slice()
    .reverse()
    .forEach((note) => {
      const div = document.createElement('div');
      div.className = 'note-item';
      const p = document.createElement('p');
      p.textContent = note.content;
      const btn = document.createElement('button');
      btn.textContent = '🗑️';
      btn.onclick = () => deleteNote(note.id);
      div.appendChild(p);
      div.appendChild(btn);
      container.appendChild(div);
    });
}

function deleteNote(id) {
  if (!confirm('Bạn muốn xóa ghi chú này?')) return;
  notes = notes.filter((n) => n.id !== id);
  localStorage.setItem('notes', JSON.stringify(notes));
  renderNotes();
}

function toggleNotesPopup() {
  closeAllPopups();
  const popup = document.createElement('div');
  popup.className = 'popup-panel';
  popup.innerHTML = `
    <div class="popup-content">
      <p>📓 Ghi chú mới:</p>
      <textarea id="noteInput" placeholder="Nhập ghi chú..." rows="3" style="width: 90%; border-radius: 6px; padding: 8px;"></textarea>
      <br />
      <button onclick="saveNote()">💾 Lưu</button>
      <button onclick="closeAllPopups()">❌ Đóng</button>
      <div id="notesList" style="margin-top: 10px;"></div>
    </div>
  `;
  document.body.appendChild(popup);
  renderNotes();
}

function closeAllPopups() {
  document.querySelectorAll('.popup-panel').forEach((p) => p.remove());
}

window.toggleNotesPopup = toggleNotesPopup;

window.saveNote = saveNote;
window.renderNotes = renderNotes;
window.deleteNote = deleteNote;
