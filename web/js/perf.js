/* ---- Perf: تشخیص قدرت گوشی و فعال‌سازی شتاب GPU / حالت سبک ----
   - tier "full": گوشی‌های قوی → همهٔ افکت‌ها + لایه‌های GPU
   - tier "lite": گوشی‌های ضعیف → بدون بلور/backdrop-filter/موشن‌بلور، فقط transform و opacity (کاملاً روی GPU)
   - اگر حین اجرا فریم‌ریت افت کند (زیر ~۴۵fps)، خودکار به lite می‌رود.
   - دستی: ?perf=lite یا ?perf=full در آدرس، یا localStorage.perf */
(function () {
  var d = document.documentElement, n = navigator, W = window;
  var conn = n.connection || {};
  var qs = /[?&]perf=(lite|full)/.exec(location.search), saved = null;
  try { saved = localStorage.getItem("perf"); } catch (e) {}
  var forced = qs ? qs[1] : saved;

  var mem = n.deviceMemory || 4;             // GB (Chrome/Android؛ در iOS تعریف نشده → فرض ۴)
  var cores = n.hardwareConcurrency || 4;
  var weak = mem <= 3 || cores <= 4 || conn.saveData === true ||
             matchMedia("(prefers-reduced-motion:reduce)").matches ||
             /Android [4-8][.;]/.test(n.userAgent);
  var lite = forced ? forced === "lite" : weak;

  var P = W.PERF = { lite: lite, set: set };

  function set(v, remember) {
    P.lite = v;
    d.classList.toggle("perf-lite", v);
    d.classList.toggle("perf-full", !v);
    if (remember) { try { localStorage.setItem("perf", v ? "lite" : "full"); } catch (e) {} }
  }
  set(lite, false);

  // فعال‌سازی لایهٔ GPU فقط بعد از اولین پینت (تا حافظهٔ اضافه در شروع مصرف نشود)
  requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("gpu"); }); });

  // اگر کاربر دستی انتخاب کرده یا از قبل lite است، نیازی به سنجش نیست
  if (forced || lite) return;

  // سنجش فریم‌ریت واقعی در ۲ ثانیهٔ اول؛ اگر افت کرد → lite (و برای دفعات بعد ذخیره)
  var frames = 0, slow = 0, last = performance.now(), t0 = last;
  (function loop(t) {
    var dt = t - last; last = t;
    if (t - t0 > 400) { frames++; if (dt > 24) slow++; }      // فریم > 24ms ≈ زیر ۴۵fps
    if (t - t0 < 2400 && !document.hidden) return requestAnimationFrame(loop);
    if (frames > 20 && slow / frames > 0.3) set(true, true);
  })(last);
})();
