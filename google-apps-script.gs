/**
 * K-PARKING – Nhận dữ liệu form: ghi vào Google Sheets VÀ gửi email thông báo bằng Gmail của bạn.
 *
 * CÁCH CÀI (làm một lần):
 * 1. Tạo Google Sheet mới > Tiện ích mở rộng > Apps Script > xóa mã mẫu > dán toàn bộ file này > Lưu.
 * 2. Sửa NOTIFY_EMAIL bên dưới thành email muốn nhận thông báo.
 * 3. Triển khai > Triển khai mới > Loại: Ứng dụng web
 *    Thực thi với tư cách: Tôi | Người có quyền truy cập: Bất kỳ ai > Triển khai.
 * 4. Google hỏi cấp quyền (Google Sheets + gửi email): chọn tài khoản > Nâng cao > Tiếp tục > Cho phép.
 * 5. Sao chép "URL ứng dụng web" dán vào config.js (webAppUrl).
 * Mỗi lần sửa code: Triển khai > Quản lý bản triển khai > Chỉnh sửa (biểu tượng bút) > Phiên bản mới > Triển khai.
 */
const NOTIFY_EMAIL = 'hngiang84@gmail.com';   // email nhận thông báo khách đăng ký
const SAVE_TO_SHEET = true;                   // ghi vào Google Sheets
const SEND_EMAIL = true;                      // gửi email thông báo
const SHEET_NAME = 'Đăng ký';
const HEADERS = ['Thời gian', 'Họ và tên', 'Số điện thoại', 'Email', 'Tên đơn vị', 'Loại bãi xe', 'Số làn xe', 'Trang gửi', 'Trạng thái'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const p = e.parameter || {};
    if (p._honey) return json({ success: true });             // bot điền ô bẫy -> bỏ qua

    if (SAVE_TO_SHEET) {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      if (sh.getLastRow() === 0) {
        sh.appendRow(HEADERS);
        sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#ffe6d3');
        sh.setFrozenRows(1);
      }
      sh.appendRow([new Date(), p.name || '', "'" + (p.phone || ''), p.email || '', p.org || '',
                    p.type || '', p.qty || '', p.page || '', 'Mới']);   // dấu ' giữ số 0 đầu của SĐT
    }

    if (SEND_EMAIL) sendNotification(p);
    return json({ success: true });
  } catch (err) {
    return json({ success: false, message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function sendNotification(p) {
  const rows = [['Họ và tên', p.name], ['Số điện thoại', p.phone], ['Email', p.email],
                ['Tên đơn vị', p.org], ['Loại bãi xe', p.type], ['Số làn xe dự kiến', p.qty],
                ['Thời gian gửi', p.time], ['Trang gửi', p.page]];
  const html = '<h3 style="color:#f26a14">Có khách đăng ký tư vấn K-Parking</h3>' +
    '<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' +
    rows.map(r => '<tr><td style="border:1px solid #e7ebf1;background:#fff3ea"><b>' + esc(r[0]) + '</b></td>' +
                  '<td style="border:1px solid #e7ebf1">' + esc(r[1] || '(không điền)') + '</td></tr>').join('') + '</table>';
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: String(p.subject || 'Đăng ký tư vấn mới từ website K-Parking').slice(0, 150),
    htmlBody: html,
    replyTo: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email || '') ? p.email : NOTIFY_EMAIL,  // bấm Trả lời là gửi cho khách
    name: 'Website K-Parking'
  });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function doGet() { return json({ ok: true, message: 'K-Parking form endpoint đang chạy' }); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
