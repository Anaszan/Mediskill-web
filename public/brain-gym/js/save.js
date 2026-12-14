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
/* ฝังในเว็บ MeditSkill ด้วย iframe (?embed=1 หน้า /games ไม่บันทึก, ?embed=save หน้า /app/games บันทึก):
   ซ่อนปุ่มกลับหน้าแรก ส่งความสูงให้ iframe ยืดตามเนื้อหา
   และตอน embed=save ส่งคะแนนให้เว็บแม่บันทึกผ่าน postMessage */
(function () {
  var mode = new URLSearchParams(location.search).get('embed');
  if (window.parent === window || !mode) return;
  var css = document.createElement('style');
  // ซ่อนเฉพาะปุ่มกลับหน้าแรก (ลิงก์ออกนอกเว็บ) พื้นหลัง หัวโลโก้ ช่วงวัย และสีทั้งหมดคงตามต้นฉบับ
  css.textContent = '.backrow,#gohome' + (mode === 'save' ? '' : ',.save-note') +
    '{display:none!important}body{min-height:0}';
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
