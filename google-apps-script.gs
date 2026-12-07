/**
 * K-PARKING – Nhận dữ liệu form và ghi vào Google Sheets.
 * Cách dùng: mở Google Sheet > Tiện ích mở rộng > Apps Script > dán toàn bộ file này >
 * Triển khai > Triển khai mới > Loại: Ứng dụng web > Thực thi với tư cách: Tôi >
 * Người có quyền truy cập: Bất kỳ ai > Triển khai > sao chép "URL ứng dụng web" dán vào config.js (sheets.webAppUrl).
 * Mỗi lần sửa code này phải Triển khai > Quản lý bản triển khai > Chỉnh sửa > Phiên bản mới.
 */
const SHEET_NAME = 'Đăng ký';
const HEADERS = ['Thời gian', 'Họ và tên', 'Số điện thoại', 'Email', 'Tên đơn vị', 'Loại bãi xe', 'Số làn xe', 'Trang gửi', 'Trạng thái'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const p = e.parameter || {};
    if (p._honey) return json({ success: true });            // bot điền bẫy -> bỏ qua

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#ffe6d3');
      sh.setFrozenRows(1);
    }
    sh.appendRow([
      new Date(), p.name || '', "'" + (p.phone || ''),       // dấu ' giữ số 0 đầu của số điện thoại
      p.email || '', p.org || '', p.type || '', p.qty || '', p.page || '', 'Mới'
    ]);
    return json({ success: true });
  } catch (err) {
    return json({ success: false, message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return json({ ok: true, message: 'K-Parking form endpoint đang chạy' }); }

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
