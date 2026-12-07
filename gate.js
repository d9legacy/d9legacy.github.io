/* D9Legacy whole-site passcode gate (soft lock). Unlock persists per browser. */
(function () {
  var STORE_KEY = 'd9gate_unlocked_v1';
  try { if (window.localStorage.getItem(STORE_KEY) === 'open') return; } catch (e) {}

  var REV_CODE = '1937-9D'; /* reversed on purpose; this is a soft lock, not real security */
  function matches(v) {
    if (!v) return false;
    return v.trim().toUpperCase() === REV_CODE.split('').reverse().join('');
  }

  var prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  var ov = document.createElement('div');
  ov.setAttribute('id', 'd9gate');
  ov.innerHTML =
    '<style>' +
    '#d9gate{position:fixed;inset:0;z-index:2147483647;background:#0b0b0d;display:flex;align-items:center;justify-content:center;font-family:Georgia,\'Times New Roman\',serif;color:#f5d76e;}' +
    '#d9gate .d9g-card{text-align:center;padding:40px 28px;border:2px solid #d4af37;border-radius:14px;background:#111114;box-shadow:0 0 40px rgba(212,175,55,.25);max-width:340px;width:86%;}' +
    '#d9gate h1{margin:0 0 6px;font-size:30px;letter-spacing:4px;color:#d4af37;}' +
    '#d9gate p{margin:6px 0;font-size:15px;color:#e8d9a0;}' +
    '#d9gate .d9g-lock{font-size:40px;margin-bottom:8px;}' +
    '#d9gate input{margin:14px 0 10px;width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border-radius:8px;border:1px solid #d4af37;background:#0b0b0d;color:#f5d76e;outline:none;letter-spacing:2px;}' +
    '#d9gate button{width:100%;padding:12px;font-size:16px;font-weight:bold;letter-spacing:2px;border:none;border-radius:8px;background:#d4af37;color:#111;cursor:pointer;}' +
    '#d9gate .d9g-err{color:#ff6b6b;font-size:14px;min-height:18px;margin-top:8px;}' +
    '#d9gate .d9g-note{font-size:12px;color:#8f8465;margin-top:14px;}' +
    '</style>' +
    '<div class="d9g-card">' +
    '<div class="d9g-lock">&#128274;</div>' +
    '<h1>D9LEGACY</h1>' +
    '<p>This site is closed. Members only.</p>' +
    '<form id="d9gate-form" autocomplete="off">' +
    '<input id="d9gate-input" type="password" placeholder="Enter passcode" />' +
    '<button type="submit">UNLOCK</button>' +
    '</form>' +
    '<div class="d9g-err" id="d9gate-err"></div>' +
    '<div class="d9g-note">Only the owner has the code.</div>' +
    '</div>';

  document.documentElement.appendChild(ov);

  function open() {
    try { window.localStorage.setItem(STORE_KEY, 'open'); } catch (e) {}
    document.documentElement.style.overflow = prevOverflow;
    if (ov.parentNode) ov.parentNode.removeChild(ov);
  }

  function wire() {
    var form = document.getElementById('d9gate-form');
    var input = document.getElementById('d9gate-input');
    var err = document.getElementById('d9gate-err');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (matches(input.value)) { open(); }
      else { err.textContent = 'Wrong code. Try again.'; input.value = ''; input.focus(); }
    });
    input.focus();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else { wire(); }
})();
