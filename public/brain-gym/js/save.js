window.MeditGames = window.MeditGames || {};

/* ฟังก์ชันบันทึกคะแนนกลาง ทุกเกมเรียกตัวนี้ตัวเดียว
   ตอนนี้เป็นโหมดทดลอง (แค่ log ในคอนโซล) ยังไม่ต่อฐานข้อมูล

   ตอนต่อ Supabase ให้ตั้ง adapter ก่อนเกมเริ่ม เช่น
     MeditGames.adapter = async (row) => {
       const { error } = await supabase.from('game_scores').insert(row);
       if (error) throw error;
       return { ok: true };
     };
   (ชื่อตารางและคอลัมน์ให้ตกลงกับคนที่ 1 อีกที และต้องมี RLS ให้บันทึกได้เฉพาะของตัวเอง) */
/* ฝังในเว็บ MeditSkill ด้วย iframe:
   ?embed=1    หน้า /games เปิดทีละเกม ไม่บันทึก: ซ่อนปุ่มกลับหน้าแรก (จะพาไปหน้ารวมเกมในกรอบ) และข้อความบันทึก
   ?embed=save หน้า /app/games เปิดหน้ารวมเกม (index.html) ในกรอบ: กดเข้าเกม/กลับหน้าแรกได้ตามต้นฉบับ
               และส่งคะแนนให้เว็บแม่บันทึกผ่าน postMessage
   ลิงก์ในต้นฉบับไม่พก ?embed ต่อ จึงจำโหมดไว้ใน sessionStorage ให้หน้าถัดไปในกรอบเดียวกัน
   ทุกโหมดส่งความสูงให้ iframe ยืดตามเนื้อหา */
(function () {
  if (window.parent === window) return;
  var KEY = 'meditskill-embed';
  var q = new URLSearchParams(location.search).get('embed');
  var mode = q;
  try {
    if (q) sessionStorage.setItem(KEY, q); else mode = sessionStorage.getItem(KEY);
  } catch (e) { /* ปิด storage ไว้: ใช้ค่าจาก URL อย่างเดียว */ }
  if (!mode) return;
  var css = document.createElement('style');
  // ใช้ธีมสว่างของเว็บแม่ (src/app/globals.css) แทนธีมมืด ซ่อนพื้นหลังดาวและแถบโลโก้ (เว็บแม่มีหัวเว็บอยู่แล้ว)
  css.textContent = (mode === 'save' ? '' : '.backrow,#gohome,.save-note{display:none!important}') +
    ':root{--bg:#fff;--panel:#fff;--line:#e1e5f0;--orange:#c2540a;--orange-hi:#a84808;--gold:#a66f00;' +
    '--text:#141d4a;--soft:#4e5878;--muted:#6b7394}' +
    '.fx-bg,.topbar{display:none!important}body{min-height:0;background:var(--bg)}' +
    '.hero-title{background-image:linear-gradient(100deg,var(--gold) 25%,var(--orange) 45%,var(--gold) 65%)!important}' +
    '.free-badge{color:#fff;background:#16804a}';
  document.head.appendChild(css);

  var seq = 0;
  MeditGames.adapter = function (row) {
    if (mode !== 'save') return Promise.resolve({ ok: true });
    var id = ++seq;
    return new Promise(function (resolve, reject) {
      function onMsg(e) {
        if (e.origin !== location.origin || !e.data || e.data.type !== 'meditskill:saved' || e.data.id !== id) return;
        window.removeEventListener('message', onMsg);
        clearTimeout(timer);
        if (e.data.ok) resolve({ ok: true }); else reject(new Error('save failed'));
      }
      var timer = setTimeout(function () { window.removeEventListener('message', onMsg); reject(new Error('timeout')); }, 15000);
      window.addEventListener('message', onMsg);
      window.parent.postMessage({ type: 'meditskill:score', id: id, row: row }, location.origin);
    });
  };

  function sendHeight() {
    window.parent.postMessage({ type: 'meditskill:height', h: document.documentElement.scrollHeight }, location.origin);
  }
  window.addEventListener('load', function () {
    sendHeight();
    if (window.ResizeObserver) new ResizeObserver(sendHeight).observe(document.body);
  });
})();

MeditGames.saveScore = async function (p) {
  var row = {
    game_id: p.gameId,
    pillar: p.pillar,
    age_group: p.ageGroup,
    score: p.score,
    max_score: p.maxScore,
    duration_sec: p.durationSec,
    played_at: new Date().toISOString()
  };
  if (typeof MeditGames.adapter === 'function') {
    var r = await MeditGames.adapter(row);
    return r || { ok: true };
  }
  console.log('[MeditGames] demo save', row);
  return { ok: true, demo: true };
};
