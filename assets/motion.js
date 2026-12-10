/* Анимации прототипа: вход страницы, переходы, появление блоков, подсветка */
(function () {
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var css = '' +
    'html.mo-pre body{opacity:0}' +
    'html.mo-on body{opacity:1;transition:opacity .45s ' + EASE + '}' +
    'html.mo-out body{opacity:0;transform:translateY(-6px);transition:opacity .22s ease,transform .22s ease}' +
    '.mo-rv{opacity:0;transform:translateY(26px) scale(.985);will-change:opacity,transform}' +
    '.mo-rv.mo-in{opacity:1;transform:none;transition:opacity .7s ' + EASE + ' var(--mo-d,0s),transform .8s ' + EASE + ' var(--mo-d,0s)}' +
    '.mo-w{display:inline-block;overflow:hidden;vertical-align:bottom;padding:.12em 0 .2em;margin:-.12em 0 -.2em}' +
    '.mo-w>span{display:inline-block;transform:translateY(105%);transition:transform .8s ' + EASE + ' var(--mo-d,0s)}' +
    '.mo-in-h .mo-w>span{transform:none}' +
    '.mo-hv{transition:transform .35s ' + EASE + ',box-shadow .35s ' + EASE + ',filter .35s}' +
    '@media (hover:hover){.mo-hv:hover{transform:translateY(-4px);box-shadow:0 18px 40px -18px rgba(20,22,26,.35)}}' +
    '.mo-hv:active{transform:translateY(-1px) scale(.99)}' +
    '.mo-hv img{transition:transform .7s ' + EASE + '}.mo-hv:hover img{transform:scale(1.035)}' +
    '.mo-bt{transition:transform .2s ' + EASE + ',filter .2s}.mo-bt:hover{filter:brightness(1.08)}.mo-bt:active{transform:scale(.96)}' +
    '.topnav a{position:relative}.topnav a::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:2px;background:#D72E2E;transform:scaleX(0);transform-origin:left;transition:transform .35s ' + EASE + '}' +
    '.topnav a:hover::after{transform:scaleX(1)}' +
    '.mo-hdr{animation:moHdr .7s ' + EASE + ' both}' +
    '.mo-hdr .topnav a{animation:moNav .55s ' + EASE + ' both}' +
    '@keyframes moHdr{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}' +
    '@keyframes moNav{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}' +
    '.mo-bar{position:fixed;left:0;top:0;height:3px;width:100%;background:#D72E2E;transform-origin:left;transform:scaleX(0);z-index:100000;pointer-events:none}' +
    '.mo-bar.go{transform:scaleX(.85);transition:transform .9s cubic-bezier(.1,.6,.2,1)}' +
    '.mo-spot{position:fixed;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;pointer-events:none;z-index:2;background:radial-gradient(circle,rgba(255,255,255,.16),rgba(255,255,255,0) 65%);opacity:0;transition:opacity .3s}' +
    '@media (prefers-reduced-motion: reduce){.mo-rv,.mo-w>span{opacity:1!important;transform:none!important;transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (RM) return;

  var root = document.documentElement;
  root.classList.add('mo-pre');

  function same(a) {
    if (!a || !a.getAttribute) return false;
    var h = a.getAttribute('href');
    if (!h || h.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/.test(h) || a.target === '_blank') return false;
    return /\.html(\?|#|$)/.test(h);
  }

  function hasTransform(el) {
    var t = el.style.transform || getComputedStyle(el).transform;
    return t && t !== 'none';
  }

  function splitWords(h) {
    if (h.dataset.moSplit) return; h.dataset.moSplit = 1;
    var i = 0;
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var parts = c.textContent.split(/(\s+)/), f = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
            var w = document.createElement('span'); w.className = 'mo-w';
            var s = document.createElement('span'); s.textContent = p; s.style.setProperty('--mo-d', (i++ * 0.06) + 's');
            w.appendChild(s); f.appendChild(w);
          });
          c.parentNode.replaceChild(f, c);
        } else if (c.nodeType === 1 && c.tagName !== 'BR' && c.tagName !== 'SVG' && c.tagName !== 'svg') walk(c);
      });
    })(h);
  }

  function clipped(el) {
    for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      var c = getComputedStyle(p);
      if (c.overflow !== 'visible' || c.overflowX !== 'visible' || c.overflowY !== 'visible') {
        var r = p.getBoundingClientRect(), q = el.getBoundingClientRect();
        if (q.top - r.top < 8) return true;
      }
    }
    return false;
  }
  function setup() {
    // шапка и меню
    var nav = document.querySelector('.topnav');
    if (nav) {
      var hdr = nav.parentElement; while (hdr && hdr.parentElement && hdr.parentElement !== document.body && hdr.getBoundingClientRect().height < 50) hdr = hdr.parentElement;
      if (hdr && !hasTransform(hdr)) hdr.classList.add('mo-hdr');
      [].slice.call(nav.children).forEach(function (a, k) { a.style.animationDelay = (0.15 + k * 0.04) + 's'; });
    }
    // заголовки: слова выезжают
    var heads = [].slice.call(document.querySelectorAll('h1,h2')).filter(function (h) {
      var cs = getComputedStyle(h), fs = parseFloat(cs.fontSize); return fs >= 26 && !/flex|grid/.test(cs.display) && !h.closest('.s3d') && h.offsetParent;
    });
    heads.forEach(splitWords);
    // карточки и блоки
    var all = [].slice.call(document.querySelectorAll('body *'));
    var picked = [];
    all.forEach(function (el) {
      if (el.closest('.mo-hdr,.s3d,canvas,svg,.tl,[data-no-mo]') && !el.matches('.s3d')) return;
      if (/^(SCRIPT|STYLE|BR|SPAN|B|I|SVG|PATH|NAV|BUTTON|INPUT|OPTION)$/.test(el.tagName)) return;
      var cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return;
      var r = el.getBoundingClientRect();
      if (r.width < 140 || r.height < 70 || r.width > innerWidth * 0.8 || r.height > 760) return;
      var rad = parseFloat(cs.borderTopLeftRadius) || 0;
      var big = el.tagName === 'IMG' || rad >= 14 || el.matches('.cc,.bt,.ln');
      if (!big) return;
      for (var k = 0; k < picked.length; k++) if (picked[k].contains(el)) return;
      if (hasTransform(el)) return;
      // Inside a horizontal strip, cards come in sideways: no rise-from-below.
      for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        var ox = getComputedStyle(a).overflowX; if (ox === 'auto' || ox === 'scroll') return;
      }
      picked.push(el);
    });
    picked.forEach(function (el) {
      el.classList.add('mo-rv');
      if (el.tagName === 'A' && !el.classList.contains('bt') && !el.querySelector('.tl') && !clipped(el)) el.classList.add('mo-hv');
    });
    // кнопки
    [].slice.call(document.querySelectorAll('button,a')).forEach(function (b) {
      if (b.classList.contains('mo-hv')) return;
      var r = b.getBoundingClientRect(); if (r.height > 0 && r.height <= 64 && r.width <= 320 && !hasTransform(b)) b.classList.add('mo-bt');
    });

    // наблюдатель появления
    var io = new IntersectionObserver(function (es) {
      var batch = es.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
      batch.sort(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
      batch.forEach(function (el, k) {
        io.unobserve(el);
        if (el.tagName === 'H1' || el.tagName === 'H2') { el.classList.add('mo-in-h'); return; }
        el.style.setProperty('--mo-d', Math.min(k * 0.07, 0.5) + 's');
        el.classList.add('mo-in');
        setTimeout(function () { el.classList.remove('mo-rv', 'mo-in'); el.style.removeProperty('--mo-d'); }, 1500 + k * 70);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    picked.forEach(function (el) { io.observe(el); });
    heads.forEach(function (h) { io.observe(h); });

    // мягкий блик под курсором на тёмных крупных карточках
    var spot = document.createElement('div'); spot.className = 'mo-spot'; document.body.appendChild(spot);
    document.addEventListener('mousemove', function (e) {
      var t = e.target.closest && e.target.closest('.mo-hv');
      if (t) {
        var bg = getComputedStyle(t).backgroundColor.match(/\d+/g);
        var dark = bg && (bg.length < 4 || +bg[3] !== 0) && (+bg[0] + +bg[1] + +bg[2]) < 300;
        spot.style.opacity = dark ? 1 : 0; spot.style.left = e.clientX + 'px'; spot.style.top = e.clientY + 'px';
      } else spot.style.opacity = 0;
    }, { passive: true });
  }

  function enter() {
    setup();
    requestAnimationFrame(function () { root.classList.add('mo-on'); root.classList.remove('mo-pre'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enter); else enter();

  // переход между страницами
  var bar = document.createElement('div'); bar.className = 'mo-bar';
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a'); if (!same(a)) return;
    e.preventDefault();
    var href = a.href;
    document.body.appendChild(bar); requestAnimationFrame(function () { bar.classList.add('go'); });
    root.classList.add('mo-out');
    setTimeout(function () { location.href = href; }, 230);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { root.classList.remove('mo-out'); bar.classList.remove('go'); } });
})();
