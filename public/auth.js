(() => {
  const SESSION_KEY = 'kevman_staff_session_v2';
  const nameEl = document.getElementById('currentUserName');
  const pillEl = document.getElementById('userPill');
  const isSandbox = new URLSearchParams(location.search).get('sandbox') === '1';

  if (isSandbox) {
    if (nameEl) nameEl.textContent = 'Demo Hotel';
    const ipadLink = document.querySelector('a[href="/ipad"]');
    if (ipadLink) ipadLink.href = '/ipad?sandbox=1';
    return;
  }

  const existing = localStorage.getItem(SESSION_KEY);
  if (existing) {
    try {
      const user = JSON.parse(existing);
      if (nameEl && user?.name) nameEl.textContent = user.name;
    } catch {}
    if (pillEl) {
      pillEl.onclick = () => {
        if (confirm('Switch user / Logout?')) {
          localStorage.removeItem(SESSION_KEY);
          location.reload();
        }
      };
    }
    return;
  }

  const overlay = document.createElement('div');
  overlay.id = 'kevmanLoginOverlay';
  overlay.style.cssText = [
    'position:fixed', 'inset:0', 'z-index:99999',
    'background:linear-gradient(135deg,#2a0912,#4B1220)',
    'display:flex', 'align-items:center', 'justify-content:center',
    'padding:20px', 'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif'
  ].join(';');

  overlay.innerHTML = `
    <div style="width:100%;max-width:400px;background:#fff;border-radius:14px;padding:28px 24px;box-shadow:0 20px 50px rgba(0,0,0,0.35);color:#1e293b;">
      <div style="text-align:center;margin-bottom:18px;">
        <div style="display:inline-block;background:#fdf2f4;color:#4B1220;border:1px solid #D4AF37;font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px;margin-bottom:8px;">Hotel Miramonti • Wine Cellar</div>
        <h2 style="margin:0;font-size:22px;color:#4B1220;">Kevman Vino</h2>
        <p style="margin:4px 0 0;font-size:13px;color:#64748b;">Staff Login (Kevin / Manjum)</p>
      </div>
      <div id="kvLoginErr" style="display:none;background:#fee2e2;color:#b91c1c;padding:8px 10px;border-radius:6px;font-size:12px;margin-bottom:10px;"></div>
      <div style="margin-bottom:12px;">
        <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Username or Email</label>
        <input id="kvEmail" type="text" placeholder="kevin or manjum" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;box-sizing:border-box;" />
      </div>
      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Password</label>
        <input id="kvPass" type="password" placeholder="Enter password" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;box-sizing:border-box;" />
      </div>
      <button id="kvLoginBtn" style="width:100%;padding:11px;border:none;border-radius:8px;background:#4B1220;color:#fff;font-size:14px;font-weight:700;cursor:pointer;">Sign In</button>
      <div style="margin-top:14px;padding-top:12px;border-top:1px solid #e2e8f0;text-align:center;">
        <a href="/app?sandbox=1" style="font-size:12.5px;font-weight:600;color:#6B1D2F;text-decoration:none;">🧪 Try Empty Hotel Sandbox (Add Your Own Wines) →</a>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const errEl = document.getElementById('kvLoginErr');
  const submit = async () => {
    errEl.style.display = 'none';
    const email = document.getElementById('kvEmail').value.trim();
    const password = document.getElementById('kvPass').value;
    try {
      const r = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await r.json();
      if (!r.ok) {
        errEl.textContent = data.error || 'Invalid credentials';
        errEl.style.display = 'block';
        return;
      }
      localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
      if (nameEl && data.user?.name) nameEl.textContent = data.user.name;
      if (pillEl) {
        pillEl.onclick = () => {
          if (confirm('Switch user / Logout?')) {
            localStorage.removeItem(SESSION_KEY);
            location.reload();
          }
        };
      }
      overlay.remove();
    } catch {
      errEl.textContent = 'Connection error';
      errEl.style.display = 'block';
    }
  };

  document.getElementById('kvLoginBtn').onclick = submit;
  document.getElementById('kvPass').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submit();
  });
})();
