/* ============================================================
   K-PARKING – FILE CẤU HÌNH FORM ĐĂNG KÝ
   Chỉ cần sửa file này, không cần đụng vào form-handler.js
   ============================================================ */
window.KPARKING_CONFIG = {

  /* 1. GỬI EMAIL (qua FormSubmit.co – miễn phí) */
  email: {
    enabled: true,                          // true = bật, false = tắt gửi email
    recipient: 'hngiang84@gmail.com',       // email nhận thông tin khách đăng ký
    alias: '',                              // mã ẩn email do FormSubmit gửi sau khi kích hoạt (nên dán vào để chống spam)
    subject: 'Đăng ký tư vấn mới từ website K-Parking'
  },

  /* 2. LƯU VÀO GOOGLE SHEETS (qua Google Apps Script) */
  sheets: {
    enabled: true,                          // true = bật, false = tắt lưu Google Sheets
      webAppUrl: 'https://script.google.com/macros/s/AKfycbxTOiLRi7V50JlxP1dAp2OK8tyhUZKwJr6dsrYJNf8xlh3ariE58wEEyEy6byOIKphW/exec'                           // dán link Web App (dạng https://script.google.com/macros/s/.../exec)
  },

  /* 3. THÔNG BÁO HIỂN THỊ CHO KHÁCH */
  messages: {
    success: 'Đã gửi đăng ký. K-Parking sẽ liên hệ với bạn sớm.',
    error: 'Chưa gửi được. Vui lòng thử lại hoặc gọi 0988388000.',
    notConfigured: 'Form chưa được cấu hình nơi nhận. Vui lòng mở file config.js.'
  }
};
