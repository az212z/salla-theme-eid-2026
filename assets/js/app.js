
(function(){
  const target = new Date('2026-03-20T23:59:59+03:00').getTime();
  const el = document.getElementById('countdown');
  if(!el) return;
  const tick = ()=>{
    const now = Date.now();
    const d = target - now;
    if(d <= 0){ el.textContent = 'انتهى وقت العرض — تابع العروض الجديدة 🎉'; return; }
    const days = Math.floor(d/(1000*60*60*24));
    const hrs = Math.floor((d%(1000*60*60*24))/(1000*60*60));
    const mins = Math.floor((d%(1000*60*60))/(1000*60));
    el.textContent = `⏳ ينتهي العرض خلال: ${days} يوم ${hrs} ساعة ${mins} دقيقة`;
  };
  tick();
  setInterval(tick, 60000);
})();
