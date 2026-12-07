/* K-Parking – Xử lý form "Đăng ký dịch vụ":
   kiểm tra dữ liệu → gửi email (FormSubmit) + ghi vào Google Sheets (Apps Script).
   Mọi thiết lập nằm trong config.js */
(() => {
  const CFG = window.KPARKING_CONFIG;
  const form = document.getElementById('form');
  if (!form) return;
  if (!CFG) { console.error('Thiếu config.js – hãy nạp config.js trước form-handler.js'); return; }

  const err = document.getElementById('err');
  const toast = document.getElementById('toast');
  const btn = form.querySelector('button[type="submit"]');
  const btnText = btn.textContent;
  const M = CFG.messages || {};

  const notify = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4500);
  };

  const validate = () => {
    const f = form.elements;
    ['name', 'phone', 'email'].forEach(k => f[k].classList.remove('bad'));
    if (!f.name.value.trim()) { f.name.classList.add('bad'); f.name.focus(); return 'Vui lòng nhập họ và tên.'; }
    if (!/^(\+?84|0)\d{9}$/.test(f.phone.value.replace(/[\s.-]/g, ''))) { f.phone.classList.add('bad'); f.phone.focus(); return 'Số điện thoại chưa đúng, ví dụ 0912345678.'; }
    if (!f.email.value.trim() || !f.email.checkValidity()) { f.email.classList.add('bad'); f.email.focus(); return 'Vui lòng nhập email hợp lệ.'; }
    return '';
  };

  const collect = () => {
    const f = form.elements;
    return {
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      email: f.email.value.trim(),
      org: f.org.value.trim(),
      type: f.type.value,
      qty: f.qty.value,
      time: new Date().toLocaleString('vi-VN'),
      page: location.href
    };
  };

  // --- Gửi email qua FormSubmit ---
  const sendEmail = async (d) => {
    const c = CFG.email;
    const res = await fetch('https://formsubmit.co/ajax/' + (c.alias || c.recipient), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        'Họ và tên': d.name,
        'Số điện thoại': d.phone,
        'email': d.email,                               // dùng làm địa chỉ trả lời
        'Tên đơn vị': d.org || '(không điền)',
        'Loại bãi xe': d.type || '(không chọn)',
        'Số làn xe dự kiến': d.qty || '(không điền)',
        'Thời gian gửi': d.time,
        '_subject': c.subject,
        '_template': 'table',
        '_captcha': 'false',
        '_honey': ''
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'FormSubmit lỗi');
  };

  // --- Ghi vào Google Sheets qua Apps Script ---
  // Dùng no-cors nên trình duyệt không đọc được phản hồi; chỉ lỗi mạng mới báo thất bại.
  const sendSheet = async (d) => {
    await fetch(CFG.webAppUrl, {
      method: 'POST',
      mode: 'no-cors',
      body: new URLSearchParams({ ...d, subject: (CFG.email && CFG.email.subject) || '', _honey: '' })
    });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = validate();
    err.textContent = msg;
    if (msg) return;

    const d = collect();
    const tasks = [];
    const E = CFG.email || {}, S = CFG.sheets || {};
    // 1) FormSubmit (chỉ khi chọn provider = 'formsubmit')
    if (E.provider === 'formsubmit' && (E.recipient || E.alias)) tasks.push(['FormSubmit', sendEmail(d)]);
    // 2) Apps Script: ghi Google Sheets và/hoặc gửi email bằng Gmail của bạn
    if (S.enabled || E.provider === 'appsscript') {
      if (CFG.webAppUrl) tasks.push(['Apps Script', sendSheet(d)]);
      else console.warn('Chưa có webAppUrl trong config.js nên chưa ghi Sheets / gửi email qua Apps Script');
    }
    if (!tasks.length) { err.textContent = M.notConfigured || 'Chưa cấu hình nơi nhận.'; return; }

    btn.disabled = true;
    btn.textContent = 'ĐANG GỬI...';
    const results = await Promise.allSettled(tasks.map(t => t[1]));
    results.forEach((r, i) => { if (r.status === 'rejected') console.error('Gửi ' + tasks[i][0] + ' lỗi:', r.reason); });

    // Thành công nếu ít nhất một nơi nhận được dữ liệu (không mất khách)
    if (results.some(r => r.status === 'fulfilled')) {
      form.reset();
      err.textContent = '';
      notify(M.success || 'Đã gửi đăng ký.');
    } else {
      err.textContent = M.error || 'Chưa gửi được, vui lòng thử lại.';
    }
    btn.disabled = false;
    btn.textContent = btnText;
  });
})();
