/* ============================================================
   K-PARKING – FILE CẤU HÌNH FORM ĐĂNG KÝ
   Chỉ cần sửa file này, không cần đụng vào form-handler.js
   ============================================================ */
window.KPARKING_CONFIG = {

  /* 1. LINK GOOGLE APPS SCRIPT (bắt buộc nếu dùng Google Sheets hoặc gửi email bằng Gmail)
        Dán link dạng https://script.google.com/macros/s/.../exec  (xem hướng dẫn trong google-apps-script.gs) */
    webAppUrl: 'https://script.google.com/macros/s/AKfycbwXp-HXJMyduGqW0pCo9TNrr9ZIYSXoGyOTnyHt4e3uRRrm36rOlKdv_zH_sTzNUopF/exec',

  /* 2. LƯU KHÁCH VÀO GOOGLE SHEETS */
  sheets: {
    enabled: true                           // true = bật, false = tắt
  },

  /* 3. GỬI EMAIL THÔNG BÁO CÓ KHÁCH ĐĂNG KÝ
        provider:
          'appsscript' = gửi bằng Gmail của bạn qua Apps Script (khuyến nghị, không cần dịch vụ ngoài)
                         → email nhận được đặt trong google-apps-script.gs (NOTIFY_EMAIL)
          'formsubmit' = gửi qua dịch vụ FormSubmit.co (dùng recipient/alias bên dưới)
          'none'       = không gửi email */
  email: {
    provider: 'appsscript',
    subject: 'Đăng ký tư vấn mới từ website K-Parking',
    recipient: 'hngiang84@gmail.com',       // chỉ dùng khi provider = 'formsubmit'
    alias: ''                               // chỉ dùng khi provider = 'formsubmit'
  },

  /* 4. THÔNG BÁO HIỂN THỊ CHO KHÁCH */
  messages: {
    success: 'Đã gửi đăng ký. K-Parking sẽ liên hệ với bạn sớm.',
    error: 'Chưa gửi được. Vui lòng thử lại hoặc gọi 0988.388.000.',
    notConfigured: 'Form chưa được cấu hình nơi nhận. Vui lòng mở file config.js.'
  }
};
