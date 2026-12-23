/* Drill videos — plays each drill's own video inside the app.
   Loaded after main.js. Tapping "Watch the drill" opens the video in place
   instead of leaving the page. Every id below was opened and checked. */
(function () {
  'use strict';

  var VIDEOS = {
    /* wrist prep — Tom Merrick, Strong Wrist Routine */
    'S89dl42KlE0': { v: 'S89dl42KlE0', t: 0, en: 'Wrist prep', ar: 'تسخين الرسغ' },
    /* come down — Paul Twyman, how to fall or bail from a handstand safely */
    'R4rtp-xPbDY': { v: 'KE1z_SKTJyo', t: 0, en: 'Come down', ar: 'النزول بأمان' },
    /* wall walk — Andrew Alinda, wall walk tutorial */
    '9TKfShDYax4': { v: '9TKfShDYax4', t: 0, en: 'Wall walk', ar: 'مشي على الحيطة' },
    /* chest to wall — Andrew Alinda, chest to wall drills */
    'eDZhIGQXf8I': { v: 'eDZhIGQXf8I', t: 0, en: 'Chest to wall', ar: 'الصدر على الحيطة' },
    /* hollow hold — GMB, hollow body hold progression */
    'LlDNef_Ztsc': { v: 'LlDNef_Ztsc', t: 0, en: 'Hollow hold', ar: 'ثبات الهولو' },
    /* shoulder taps — Margaux Alvarez, plank shoulder taps */
    'PLCjpxQI2Cs': { v: 'PLCjpxQI2Cs', t: 0, en: 'Shoulder taps', ar: 'لمس الكتف' },
    /* kick-up — Tom Merrick, kick up every time */
    'zNyGK6z7iKo': { v: 'zNyGK6z7iKo', t: 0, en: 'Kick-up', ar: 'نطة للحيطة' },
    /* toe pulls — Emmet Louis, toe pulls */
    'J9-7QXCsPL0': { v: 'J9-7QXCsPL0', t: 0, en: 'Toe pulls', ar: 'سحب صوابع الرجل' },
    /* heel pulls — Emmet Louis, heel pulls */
    'OYehg2ruMN0': { v: 'OYehg2ruMN0', t: 0, en: 'Heel pulls', ar: 'سحب الكعب' },
    /* freestanding — Tom Merrick, complete handstand guide, balance part */
    '2-3wv5kLNnw': { v: '2-3wv5kLNnw', t: 445, en: 'Freestanding', ar: 'هاندستاند حر' }
  };

  var ID_RE = /(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/;

  function videoFor(href) {
    var m = ID_RE.exec(href || '');
    if (!m) return null;
    var key = m[1];
    return VIDEOS[key] || null;
  }

  var overlay = null;

  function close() {
    if (!overlay) return;
    var o = overlay;
    overlay = null;
    o.classList.remove('dv-open');
    document.removeEventListener('keydown', onKey, true);
    document.body.style.overflow = o.dataset.prevOverflow || '';
    window.setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 180);
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function open(info) {
    close();
    var prevOverflow = document.body.style.overflow;

    var o = document.createElement('div');
    o.className = 'drill-video';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute('aria-label', info.en + ' — video');
    o.dataset.prevOverflow = prevOverflow;

    var frameClass = info.vert ? 'dv-frame dv-vert' : 'dv-frame';
    var src = 'https://www.youtube-nocookie.com/embed/' + info.v +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1' +
      (info.t ? '&start=' + info.t : '');

    o.innerHTML =
      '<div class="dv-backdrop" data-close="1"></div>' +
      '<div class="dv-box">' +
        '<div class="dv-head">' +
          '<div class="dv-title"><span>' + info.en + '</span>' +
            '<span dir="rtl">' + info.ar + '</span></div>' +
          '<button type="button" class="dv-close" aria-label="Close video" data-close="1">' +
            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="' + frameClass + '"><iframe src="' + src + '" title="' + info.en +
          '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
          'allowfullscreen referrerpolicy="strict-origin-when-cross-origin" loading="eager"></iframe></div>' +
        '<div class="dv-foot">' +
          '<a href="https://www.youtube.com/watch?v=' + info.v + (info.t ? '&t=' + info.t + 's' : '') +
            '" target="_blank" rel="noopener">Open on YouTube</a>' +
          '<button type="button" class="dv-done" data-close="1">Close</button>' +
        '</div>' +
      '</div>';

    o.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { e.preventDefault(); close(); }
    });

    document.body.appendChild(o);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey, true);
    overlay = o;
    requestAnimationFrame(function () { o.classList.add('dv-open'); });
    var btn = o.querySelector('.dv-close');
    if (btn) btn.focus();
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var info = videoFor(a.getAttribute('href'));
    if (!info) return;
    e.preventDefault();
    e.stopPropagation();
    open(info);
  }, true);

  /* styles, kept in the app's palette so it reads as part of the program */
  var css = document.createElement('style');
  css.textContent = [
    '.drill-video{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;',
    'padding:16px;opacity:0;transition:opacity .18s ease}',
    '.drill-video.dv-open{opacity:1}',
    '.drill-video .dv-backdrop{position:absolute;inset:0;background:rgba(4,6,9,.82);backdrop-filter:blur(6px)}',
    '.drill-video .dv-box{position:relative;width:100%;max-width:920px;background:#0b0e13;border:1px solid rgba(244,247,246,.14);',
    'border-radius:14px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6);transform:translateY(6px);transition:transform .18s ease}',
    '.drill-video.dv-open .dv-box{transform:none}',
    '.drill-video .dv-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;',
    'border-bottom:1px solid rgba(244,247,246,.10)}',
    '.drill-video .dv-title{display:flex;flex-direction:column;gap:2px;font-size:15px;line-height:1.25;color:#f4f7f6}',
    '.drill-video .dv-title span[dir="rtl"]{font-size:13px;color:rgba(244,247,246,.62)}',
    '.drill-video .dv-close{background:none;border:0;color:#f4f7f6;padding:6px;border-radius:8px;cursor:pointer;line-height:0}',
    '.drill-video .dv-close:hover{background:rgba(244,247,246,.08)}',
    '.drill-video .dv-frame{position:relative;width:100%;aspect-ratio:16/9;background:#000}',
    '.drill-video .dv-frame.dv-vert{aspect-ratio:9/16;max-width:420px;margin:0 auto;background:#000}',
    '.drill-video .dv-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}',
    '.drill-video .dv-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px}',
    '.drill-video .dv-foot a{color:#12b981;font-size:13px;text-decoration:none}',
    '.drill-video .dv-foot a:hover{text-decoration:underline}',
    '.drill-video .dv-done{background:rgba(244,247,246,.08);color:#f4f7f6;border:1px solid rgba(244,247,246,.16);',
    'border-radius:999px;padding:8px 16px;font-size:14px;cursor:pointer;font-family:inherit}',
    '.drill-video .dv-done:hover{background:rgba(244,247,246,.14)}',
    '@media (max-width:520px){.drill-video{padding:0}.drill-video .dv-box{border-radius:0;max-width:none;',
    'border-left:0;border-right:0}.drill-video .dv-head{padding:10px 12px}}'
  ].join('');
  document.head.appendChild(css);
})();
