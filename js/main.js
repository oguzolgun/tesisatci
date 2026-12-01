{
const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* header: transparent over hero, solid after scroll */
const hdr = document.querySelector('header'), bar = document.querySelector('.bar');
if (document.body.classList.contains('home') && hdr) {
  const sync = () => {
    const bh = bar ? bar.offsetHeight : 0, y = window.scrollY;
    const solid = y > 40;
    hdr.classList.toggle('solid', solid);
    hdr.style.top = solid ? '0px' : Math.max(0, bh - y) + 'px';
  };
  addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
}

/* mobile menu */
const mb = document.querySelector('.menu'), nav = document.querySelector('nav');
if (mb && nav) {
  mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); if (o && hdr) hdr.classList.add('solid'); });
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
}

/* gallery */
const strip = document.getElementById('strip');
if (strip) {
  const photos = [["dukkan","Hamidiye'deki dükkânımız"],["kacak","Dinleme cihazıyla su kaçağı tespiti"],["kuvet","Serbest duran küvet montajı"],["gider","Restoran mutfağında makineli gider açma"],["lavabo","Çift lavabolu banyo tadilatı"],["kombi","Kombi ve petek tesisatı bağlantıları"],["dus","Siyah profilli duşakabin uygulaması"],["otopark","Otopark tavanında ana hat müdahalesi"]];
  strip.innerHTML = photos.map(([f, c], i) => `<figure><button type="button" data-i="${i}" aria-label="Büyüt: ${c}"><img src="img/${f}.jpg" alt="${c}" loading="lazy"></button><figcaption>${c}</figcaption></figure>`).join('');
  const step = d => { const f = strip.querySelector('figure'); strip.scrollBy({ left: d * (f.offsetWidth + 18), behavior: rm ? 'auto' : 'smooth' }); };
  document.getElementById('prev').onclick = () => step(-1); document.getElementById('next').onclick = () => step(1);
  strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  const lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbc = document.getElementById('lbc');
  strip.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; const [f, c] = photos[b.dataset.i]; lbi.src = `img/${f}.jpg`; lbi.alt = c; lbc.textContent = c; try { lb.showModal(); } catch (_) {} });
  document.getElementById('lbx').onclick = () => lb.close(); lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
}

/* neighbourhoods */
const hoodsEl = document.getElementById('hoods');
if (hoodsEl) {
  const hoods = ["Hamidiye","Alemdağ","Taşdelen","Merkez","Cumhuriyet","Hüseyinli","Nişantepe","Sultançiftliği","Mimar Sinan","Mehmet Akif","Çamlık","Ekşioğlu","Güngören","Soğukpınar","Çatalmeşe","Aydınlar","Reşadiye","Ömerli"];
  hoodsEl.innerHTML = hoods.map((h, i) => `<li${i ? '' : ' class="home"'}>${h}${i ? '' : ' (dükkânımız)'}</li>`).join('');
}

/* thermal scan panel */
const scan = document.getElementById('scan');
if (scan) {
  const wsvg = document.getElementById('wsvg'), svg = document.getElementById('tsvg'), read = document.getElementById('read'), hint = document.getElementById('hint');
  if (matchMedia('(hover:none)').matches) hint.textContent = 'Parmağınızı duvarda gezdirin';
  let W = 0, H = 0, R = 80, reg = {}, leak = {}, user = false, idle = 0, t0 = performance.now(), raf = 0;
  const draw = () => {
    W = scan.clientWidth; H = scan.clientHeight; R = W < 500 ? 64 : 82;
    reg = { x0: R * .9, x1: W - R * .9, y0: R * .9, y1: H - R - 40 };
    leak = { x: W * .64, y: H * .58 };
    const hy = H * .24, vx = W * .3, lx = W * .86;
    const P = `M-20 ${hy} H${lx} V${H + 20} M${vx} ${hy} V${H + 20} M${vx} ${leak.y} H${leak.x} M-20 ${H * .86} H${W + 20} M${lx} ${hy} V-20`;
    const tw = W < 500 ? 72 : 96, th = tw / 2;
    wsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    wsvg.innerHTML = `<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F8FA"/><stop offset="1" stop-color="#E9ECF0"/></linearGradient>
      <pattern id="tp" width="${tw}" height="${th * 2}" patternUnits="userSpaceOnUse"><rect x="1.5" y="1.5" width="${tw - 3}" height="${th - 3}" rx="2" fill="url(#tg)"/><rect x="${-tw / 2 + 1.5}" y="${th + 1.5}" width="${tw - 3}" height="${th - 3}" rx="2" fill="url(#tg)"/><rect x="${tw / 2 + 1.5}" y="${th + 1.5}" width="${tw - 3}" height="${th - 3}" rx="2" fill="url(#tg)"/></pattern>
      <radialGradient id="st"><stop offset="0" stop-color="#9C7A3C" stop-opacity=".26"/><stop offset=".6" stop-color="#9C7A3C" stop-opacity=".1"/><stop offset="1" stop-color="#9C7A3C" stop-opacity="0"/></radialGradient>
      <radialGradient id="cr" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#C7CED9"/><stop offset="1" stop-color="#7D8798"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="#D3D9E0"/><rect width="${W}" height="${H}" fill="url(#tp)"/>
      <ellipse cx="${leak.x}" cy="${leak.y + R * .5}" rx="${R * .9}" ry="${R * 1.5}" fill="url(#st)"/>
      ${[[vx, hy], [lx, H * .86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="url(#cr)" stroke="#8A94A6"/><circle cx="${x}" cy="${y}" r="6" fill="#9AA3B2"/><rect x="${x - 3}" y="${y - 27}" width="6" height="24" rx="3" fill="url(#cr)" stroke="#8A94A6" stroke-width=".8"/>`).join('')}`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><radialGradient id="lk"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".25" stop-color="#FFC233"/><stop offset=".55" stop-color="#FF5A1F" stop-opacity=".85"/><stop offset="1" stop-color="#C1124F" stop-opacity="0"/></radialGradient><filter id="gl"><feGaussianBlur stdDeviation="8"/></filter><linearGradient id="bgt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#170B3B"/><stop offset="1" stop-color="#36115E"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#bgt)"/>
      <path d="${P}" fill="none" stroke="#B3175A" stroke-width="30" filter="url(#gl)"/>
      <path d="${P}" fill="none" stroke="#F0742B" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="${leak.x}" cy="${leak.y + 16}" rx="${R}" ry="${R * 1.3}" fill="url(#lk)" filter="url(#gl)"/>
      <circle cx="${leak.x}" cy="${leak.y}" r="8" fill="#FFF8D6"/>`;
    if (!user) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  };
  const set = (x, y) => {
    scan.style.setProperty('--x', x + 'px'); scan.style.setProperty('--y', y + 'px'); scan.style.setProperty('--r', R + 'px');
    const d = Math.hypot(x - leak.x, y - leak.y), t = 19 + 18.6 * Math.exp(-d / (R * 1.3)), on = d < R * .55;
    read.textContent = (on ? 'Kaçak: ' : '') + t.toFixed(1).replace('.', ',') + ' °C'; read.classList.toggle('on', on);
  };
  const tick = now => {
    if (user) return;
    if (rm) { set(leak.x - R * .2, leak.y - R * .1); return; }
    const s = (now - t0) / 1000, cx = (reg.x0 + reg.x1) / 2, cy = (reg.y0 + reg.y1) / 2, ax = (reg.x1 - reg.x0) / 2, ay = (reg.y1 - reg.y0) / 2;
    const k = .5 * (1 + Math.cos(s * .5)), c = (v, a, b) => Math.min(b, Math.max(a, v));
    set(c((1 - k) * (cx + ax * Math.sin(s * .9)) + k * leak.x, reg.x0, reg.x1), c((1 - k) * (cy + ay * Math.sin(s * 1.3)) + k * leak.y, reg.y0, reg.y1));
    raf = requestAnimationFrame(tick);
  };
  const move = e => {
    const r = scan.getBoundingClientRect();
    user = true; clearTimeout(idle); set(e.clientX - r.left, e.clientY - r.top); hint.style.opacity = 0;
    idle = setTimeout(() => { user = false; t0 = performance.now(); raf = requestAnimationFrame(tick); }, 2500);
  };
  scan.addEventListener('pointermove', move); scan.addEventListener('pointerdown', move);
  const ro = new ResizeObserver(draw); ro.observe(scan);
}

/* contact form → WhatsApp */
const cf = document.getElementById('cform');
if (cf) {
  const err = document.getElementById('f-err'), ok = document.getElementById('f-ok');
  cf.addEventListener('submit', e => {
    e.preventDefault(); err.textContent = ''; ok.textContent = '';
    const f = Object.fromEntries(new FormData(cf)), bad = [];
    const mark = (id, b) => document.getElementById(id).setAttribute('aria-invalid', b);
    mark('f-ad', !f.ad.trim()); if (!f.ad.trim()) bad.push('adınızı');
    const digits = f.tel.replace(/\D/g, ''); mark('f-tel', digits.length < 10); if (digits.length < 10) bad.push('geçerli bir telefon numarası');
    mark('f-msg', !f.mesaj.trim()); if (!f.mesaj.trim()) bad.push('sorunun kısa açıklamasını');
    if (bad.length) { err.textContent = 'Lütfen ' + bad.join(', ') + ' yazın.'; cf.querySelector('[aria-invalid=true]').focus(); return; }
    const text = `Merhaba, web sitenizden yazıyorum.\nAd: ${f.ad.trim()}\nTelefon: ${f.tel.trim()}\nHizmet: ${f.hizmet}` + (f.mahalle.trim() ? `\nMahalle: ${f.mahalle.trim()}` : '') + `\nMesaj: ${f.mesaj.trim()}`;
    const url = 'https://wa.me/905302183910?text=' + encodeURIComponent(text);
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
    ok.textContent = 'WhatsApp açıldı. Mesajı göndermek için WhatsApp’ta Gönder’e basın.';
  });
}
}
