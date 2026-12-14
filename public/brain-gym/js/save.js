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
/* ฝังในเว็บ MeditSkill ด้วย iframe เปิดหน้ารวมเกม (index.html) หน้าตา สี และเอฟเฟกต์ตามต้นฉบับทุกอย่าง:
   ?embed=1    หน้า /games ไม่บันทึก: ซ่อนแค่ข้อความ "บันทึกคะแนน"
   ?embed=save หน้า /app/games ส่งคะแนนให้เว็บแม่บันทึกผ่าน postMessage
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
  // min-height:0 ให้ความสูงหดตามเนื้อหาได้ (ไม่งั้น iframe สูงค้างเท่าเดิม)
  css.textContent = (mode === 'save' ? '' : '.save-note{display:none!important}') + 'body{min-height:0}';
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
