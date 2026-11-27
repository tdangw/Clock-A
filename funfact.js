// funfact.js

const funFacts = [
  'Bạch tuộc có 3 tim!',
  'Sét nóng hơn cả Mặt Trời!',
  'Bạn không thể hắt hơi khi nhắm mắt mở!',
  'Mèo tạo hơn 100 âm thanh khác nhau!',
  'Trái tim cá voi nặng như xe hơi!',
  'Chuột cười khi bị cù!',
  'Mắt đà điểu lớn hơn cả não nó!',
  'Mật ong không bao giờ hỏng!',
  'Cá heo ngủ với một nửa não!',
  'Gấu trúc ăn 12 tiếng mỗi ngày!',
  'Chuối có chất phóng xạ!',
  'Cá vàng có trí nhớ 3 tháng!',
  'Tắc kè đổi màu vì tâm trạng!',
  'Chim cánh cụt cầu hôn bằng đá!',
  'Thỏ không thể nôn!',
  'Cú mèo không thể xoay mắt!',
  'Bướm nếm bằng chân!',
  'Bò có bạn thân!',
  'Bạch tuộc có máu xanh!',
  'Chó thấy màu xanh và vàng!',
  'Ốc sên có thể ngủ 3 năm!',
  'Cá mập có hơn 3000 răng!',
  'Gấu Bắc Cực thuận tay trái!',
  'Cá ngựa là loài cha mang thai!',
  'Sứa không có não!',
  'Chuột lang không biết bơi!',
  'Cú mèo không thể lắc đầu lộn vòng!',
  'Gián có thể sống không đầu!',
  'Kiến không ngủ!',
  'Tôm hùm có thể sống hơn 100 năm!',
  'Cá voi hát để giao tiếp!',
  'Ếch có thể đóng băng và sống lại!',
  'Thằn lằn mọc lại đuôi!',
  'Mèo không cảm nhận được vị ngọt!',
  'Gấu mèo rửa đồ ăn bằng nước!',
  'Sư tử cái đi săn!',
  'Chuồn chuồn sống vài tuần!',
  'Loài rùa biết nhớ đường về nhà!',
  'Rắn nuốt mồi cả con!',
  'Hươu cao cổ không phát ra âm!',
  'Ngựa có thể ngủ đứng!',
  'Voi buồn khi mất bạn!',
  'Bướm nhớ được hình ảnh!',
  'Cá heo có tên gọi riêng!',
  'Kiến có thể nâng gấp 50 lần trọng lượng!',
  'Thằn lằn nháy mắt bằng 3 mí!',
  'Chim cú nghe tốt nhất về đêm!',
  'Hải ly dùng đuôi để bơi!',
  'Mèo xoay người khi rơi!',
  'Rắn ngửi bằng lưỡi!',
  'Cá mập cảm nhận điện!',
  'Dơi là thú biết bay duy nhất!',
  'Ếch có tai nằm trên da!',
  'Chuồn chuồn bay lùi được!',
  'Gấu trúc đỏ không phải gấu!',
  'Chó biết đếm đến 5!',
  'Bò có thể khóc!',
  'Tắc kè không có mí mắt!',
  'Cá ngựa khi yêu giữ đuôi nhau!',
  'Sứa có thể bất tử!',
  'Cá voi không ngủ sâu!',
  'Ngỗng nhớ người từng giúp chúng!',
  'Mèo có thể nháy mắt chậm để nói yêu!',
  'Thỏ quay tai 180 độ!',
  'Voi giao tiếp bằng âm siêu trầm!',
  'Chim cánh cụt biết trượt tuyết!',
  'Chó phát hiện bệnh bằng mũi!',
  'Bọ ngựa cái ăn đầu con đực khi giao phối!',
  'Cá có thể mơ khi ngủ!',
  'Chó sói hú để giữ nhóm!',
  'Cá heo có EQ cao!',
  'Cú mèo nghe bằng lông tai!',
  'Thằn lằn đổi màu để giao tiếp!',
  'Chim hồng hạc đứng một chân để giữ ấm!',
  'Ếch nghe bằng miệng!',
  'Rùa thở bằng mông!',
  'Cá mập không bao giờ ngủ hoàn toàn!',
  'Hải cẩu có râu siêu nhạy!',
  'Mèo có dấu chân độc nhất!',
  'Cá heo biết soi gương!',
  'Cú mèo quay đầu 270 độ!',
  'Chuột đồng biết nhảy múa!',
  'Cá vàng có thể phân biệt khuôn mặt!',
  'Vịt có tiếng kêu không vang vọng!',
  'Gấu trúc ngủ 10 tiếng/ngày!',
  'Cá sấu nuốt đá để lặn!',
  'Chó con học ngôn ngữ cơ thể sớm!',
  'Rùa nước ngọt sống hơn 100 tuổi!',
  'Chim có thể nhớ bản đồ trời!',
  'Chuột cống có trí nhớ cực tốt!',
  'Rái cá nắm tay nhau khi ngủ!',
  'Cá ngừ bơi không dừng!',
  'Sứa phát sáng trong bóng tối!',
  'Chim cánh cụt có bạn trọn đời!',
  'Mèo nhà từng làm thị trưởng ở Mỹ!',
  'Chó có thể phát hiện động đất!',
  'Sư tử đực ngủ 20h/ngày!',
  'Ếch có da thở được!',
  'Bạch tuộc biết mở hũ!',
  'Chim biết hát theo điệu nhạc!',
];

let isTyping = false;

function typeFunFact(text, el, i = 0) {
  if (i < text.length) {
    el.textContent += text.charAt(i);
    setTimeout(() => typeFunFact(text, el, i + 1), 40);
  } else {
    isTyping = false;
  }
}

function updateFunFact() {
  if (isTyping) return;
  const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
  const el = document.getElementById('fun-fact');
  if (el) {
    isTyping = true;
    el.textContent = '# ';
    setTimeout(() => typeFunFact(fact, el), 200);
  }
}

// Gọi từ HTML hoặc script khác
window.updateFunFact = updateFunFact;

// Tự khởi động nếu cần
document.addEventListener('DOMContentLoaded', () => {
  updateFunFact();
  setInterval(updateFunFact, 30000);
  const el = document.getElementById('fun-fact');
  if (el) {
    el.addEventListener('click', updateFunFact);
  }
});
