// Seasonal artistry for BSED 2213 Introduction to Linguistics: "the language of the season".
// Christmas (Dec 1–31, 2026) -> New Year (Jan 1–20, 2027) -> Lunar New Year (Jan 21 – Feb 6, 2027, Chinese New Year).
// Turns itself off after Feb 6, 2027 (Manila time). Everything sits in the maroon area under the banner image.
// Preview any phase with ?season=christmas | newyear | lunar | off
(function () {
  var hero = document.querySelector('.hero.banner'); if (!hero) return;
  var wrap = hero.querySelector('.wrap'), pic = hero.querySelector('picture'), title = hero.querySelector('.titleblock');
  if (!wrap || !title) return;

  // Date in Manila (UTC+8)
  var t = new Date(Date.now() + 8 * 3600 * 1000), y = t.getUTCFullYear(), md = (t.getUTCMonth() + 1) * 100 + t.getUTCDate();
  var phase = null;
  if (y === 2026 && md >= 1201) phase = 'christmas';
  if (y === 2027 && md >= 101 && md <= 120) phase = 'newyear';
  if (y === 2027 && md >= 121 && md <= 206) phase = 'lunar';
  var forced = (location.search.match(/[?&]season=(\w+)/) || [])[1];
  if (forced) phase = forced === 'off' ? null : forced;
  if (['christmas', 'newyear', 'lunar'].indexOf(phase) < 0) return;

  var late = phase === 'christmas' && md >= 1226 && !forced;
  var S = {
    christmas: {
      greet: late ? ['Maligayang Pasko at Manigong Bagong Taon!', 'Merry Christmas and a Happy New Year from BSED 2213']
                  : ['Maligayang Pasko!', 'Merry Christmas from BSED 2213'],
      tagL: '<span class="k">Word of the season</span><b class="w">Pasko</b><span class="g">“Christmas”</span>',
      tagR: '<span class="k">Where it came from</span><ol><li>Spanish <i>Pascua</i></li><li>Latin <i>pascha</i></li><li>Greek <i>páskha</i></li><li>Hebrew <i>pesaḥ</i>, “Passover”</li></ol><span class="m">Language contact · Module 11</span>',
      glyphs: ['a', 'ñ', 'ŋ', 'ə', 'λ', 'Я', 'ß', 'é', 'ç', 'ø', '한', 'あ', 'ʃ', 'θ'], colors: ['#ffffff', '#fff4d6', '#f2b705'],
      lights: ['#e3263c', '#f2b705', '#ffffff', '#3fae5a']
    },
    newyear: {
      greet: ['Manigong Bagong Taon!', 'Happy New Year 2027 from BSED 2213'],
      tagL: '<span class="k">Word of the month</span><b class="w">Enero</b><span class="g">“January”</span>',
      tagR: '<span class="k">Where it came from</span><ol><li>Spanish <i>enero</i></li><li>Latin <i>Iānuārius</i>, the month of Janus, god of doorways</li></ol><span class="m">Language change · Module 11</span>',
      glyphs: ['2', '0', '2', '7', 'a', 'ŋ', 'ə', 'λ', 'ñ', '✦'], colors: ['#f2b705', '#ffe08a', '#ffffff'],
      lights: ['#f2b705', '#ffe08a', '#ffffff']
    },
    lunar: {
      greet: ['Kiong Hee Huat Tsai!', 'Happy Lunar New Year · Year of the Goat · 6 February 2027'],
      tagL: '<b class="w fu">福</b><span class="g"><i>fú</i> “good fortune”</span>',
      tagR: '<span class="k">Why is it upside down?</span><p>倒 <i>dào</i> “upside down” sounds like 到 <i>dào</i> “arrive”. An upside-down 福 says “good fortune has arrived”: a pun built on homophony.</p><span class="m">Meaning · Module 8</span>',
      glyphs: ['福', '春', '吉', '喜', '安', '✦'], colors: ['#f2b705', '#ffd36b', '#ff6b6b'],
      lights: ['#e3263c', '#f2b705', '#ffd36b']
    }
  }[phase];

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  hero.classList.add('has-season', 'season-' + phase);

  // 1. Greeting in a speech bubble, above the course line
  var bub = document.createElement('p'); bub.className = 'season-bubble';
  bub.innerHTML = '<b>' + S.greet[0] + '</b> <span>' + S.greet[1] + '</span>';
  title.insertBefore(bub, title.firstChild);

  // Decorative layer covering only the maroon area (below the banner image)
  var layer = document.createElement('div'); layer.className = 'season-layer'; layer.setAttribute('aria-hidden', 'true');
  hero.insertBefore(layer, wrap);
  function place() { layer.style.top = (pic ? pic.offsetHeight : 0) + 'px'; }
  place();

  // 2. Waveform lights: a sound wave with seven syllable pulses, "Ma-li-ga-yang Pas-ko", lit at its peaks
  var NS = 'http://www.w3.org/2000/svg', wave = document.createElement('div'); wave.className = 'season-wave'; layer.appendChild(wave);
  function drawWave() {
    var w = layer.clientWidth || hero.clientWidth, h = 44, mid = 14, syl = 7, pts = [], lights = '';
    var cycles = Math.max(18, Math.round(w / 34));
    for (var i = 0; i <= w; i += 2) {
      var u = i / w, pulse = Math.pow(Math.max(0, Math.sin(Math.PI * syl * u)), 1.6);
      var amp = 3 + 9 * pulse, yv = mid + amp * Math.sin(2 * Math.PI * cycles * u);
      pts.push(i + ',' + yv.toFixed(1));
    }
    for (var k = 0; k < cycles; k++) {
      var uc = (k + 0.25) / cycles, x = uc * w, p = Math.pow(Math.max(0, Math.sin(Math.PI * syl * uc)), 1.6);
      if (p < 0.35) continue;
      var yc = mid + (3 + 9 * p), c = S.lights[k % S.lights.length];
      lights += '<g class="lt"><line x1="' + x.toFixed(1) + '" y1="' + (yc - 1).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (yc + 4).toFixed(1) + '" stroke="#c9a24a" stroke-width="1.2"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (yc + 8).toFixed(1) + '" r="5" fill="' + c + '" opacity=".25"/><circle cx="' + x.toFixed(1) + '" cy="' + (yc + 8).toFixed(1) + '" r="2.8" fill="' + c + '"/></g>';
    }
    wave.innerHTML = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><polyline points="' + pts.join(' ') +
      '" fill="none" stroke="' + (phase === 'lunar' ? '#f2b705' : '#f6d27a') + '" stroke-width="1.6" stroke-linejoin="round" opacity=".9"/>' + lights + '</svg>';
  }
  drawWave();

  // 3. Word-history gift tags hanging at both sides (wide screens only)
  ['l', 'r'].forEach(function (side) {
    var tag = document.createElement('div'); tag.className = 'season-tag season-tag-' + side;
    tag.innerHTML = '<i class="str"></i><div class="card">' + (side === 'l' ? S.tagL : S.tagR) + '</div>';
    layer.appendChild(tag);
  });

  // 4. Glyph snowfall: letters from many writing systems drift down (CJK blessings for Lunar New Year)
  if (!reduce) {
    var cv = document.createElement('canvas'); cv.className = 'season-snow'; layer.insertBefore(cv, layer.firstChild);
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), P = [];
    function size() { W = layer.clientWidth; H = layer.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function make(top) {
      return { x: Math.random() * W, y: top ? -20 : Math.random() * H, s: 11 + Math.random() * 11, v: .18 + Math.random() * .4,
        a: Math.random() * 6.28, r: (Math.random() - .5) * .6, o: (phase === 'lunar' ? .10 : .14) + Math.random() * (phase === 'lunar' ? .18 : .22),
        g: S.glyphs[Math.floor(Math.random() * S.glyphs.length)], c: S.colors[Math.floor(Math.random() * S.colors.length)] };
    }
    size(); var n = Math.round(Math.min(46, W / 28)); for (var i = 0; i < n; i++) P.push(make(false));
    var on = true, last = 0;
    function tick(ts) {
      if (!on) return; requestAnimationFrame(tick);
      if (ts - last < 33) return; last = ts; ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.y += p.v; p.a += .012; p.x += Math.sin(p.a) * .25; if (p.y > H + 20) P[i] = p = make(true);
        ctx.save(); ctx.globalAlpha = p.o; ctx.fillStyle = p.c; ctx.translate(p.x, p.y); ctx.rotate(p.r * Math.sin(p.a));
        ctx.font = (phase === 'lunar' ? '600 ' : '') + p.s + 'px Georgia, "Times New Roman", "Noto Serif", serif';
        ctx.textAlign = 'center'; ctx.fillText(p.g, 0, 0); ctx.restore();
      }
    }
    requestAnimationFrame(tick);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(tick); } else if (!v) on = false; }).observe(hero);
    window.addEventListener('resize', size);
  }

  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { place(); drawWave(); }, 150); });
  if (pic) { var img = pic.querySelector('img'); if (img && !img.complete) img.addEventListener('load', function () { place(); drawWave(); }); }
})();
