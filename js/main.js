{
const mb = document.querySelector('.menu'), nav = document.querySelector('nav');
if (mb && nav) {
  mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
}
const cf = document.getElementById('cform');
if (cf) {
  const err = document.getElementById('f-err'), ok = document.getElementById('f-ok');
  cf.addEventListener('submit', e => {
    e.preventDefault(); err.textContent = ''; ok.textContent = '';
    const f = Object.fromEntries(new FormData(cf)), bad = [];
    const mark = (id, b) => document.getElementById(id).setAttribute('aria-invalid', b);
    mark('f-ad', !f.ad.trim()); if (!f.ad.trim()) bad.push('adınızı');
    const d = f.tel.replace(/\D/g, ''); mark('f-tel', d.length < 10); if (d.length < 10) bad.push('geçerli bir telefon numarası');
    mark('f-msg', !f.mesaj.trim()); if (!f.mesaj.trim()) bad.push('sorunun kısa açıklamasını');
    if (bad.length) { err.textContent = 'Lütfen ' + bad.join(', ') + ' yazın.'; cf.querySelector('[aria-invalid=true]').focus(); return; }
    const text = `Merhaba, web sitenizden yazıyorum.\nAd: ${f.ad.trim()}\nTelefon: ${f.tel.trim()}\nHizmet: ${f.hizmet}` + (f.ilce.trim() ? `\nİlçe: ${f.ilce.trim()}` : '') + `\nMesaj: ${f.mesaj.trim()}`;
    const url = 'https://wa.me/905514029686?text=' + encodeURIComponent(text);
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
    ok.textContent = 'WhatsApp açıldı. Mesajı göndermek için WhatsApp’ta Gönder’e basın.';
  });
}

/* gallery album */
const shots = [...document.querySelectorAll('.gallery-grid .shot')];
if (shots.length) {
  const items = shots.map(a => ({ src: a.getAttribute('href'), cap: (a.querySelector('span') || {}).textContent || a.querySelector('img').alt }));
  const arrow = d => `<svg viewBox="0 0 24 24"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const dlg = document.createElement('dialog'); dlg.className = 'lb'; dlg.setAttribute('aria-label', 'Fotoğraf albümü');
  dlg.innerHTML = `<div class="lb-top"><span class="lb-n" aria-live="polite"></span><button class="lb-x" type="button" aria-label="Kapat">×</button></div>
    <div class="lb-stage"><button class="lb-btn lb-prev" type="button" aria-label="Önceki fotoğraf">${arrow('M15 5l-7 7 7 7')}</button><img alt=""><button class="lb-btn lb-next" type="button" aria-label="Sonraki fotoğraf">${arrow('M9 5l7 7-7 7')}</button></div>
    <p class="lb-cap"></p>`;
  document.body.appendChild(dlg);
  const img = dlg.querySelector('img'), cap = dlg.querySelector('.lb-cap'), num = dlg.querySelector('.lb-n');
  let i = 0;
  const show = k => {
    i = (k + items.length) % items.length;
    img.src = items[i].src; img.alt = items[i].cap; cap.textContent = items[i].cap; num.textContent = `${i + 1} / ${items.length}`;
    new Image().src = items[(i + 1) % items.length].src; new Image().src = items[(i - 1 + items.length) % items.length].src;
  };
  shots.forEach((a, k) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); show(k);
    try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); }
    document.body.style.overflow = 'hidden';
  }));
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; shots[i].focus({ preventScroll: true }); });
  dlg.querySelector('.lb-prev').onclick = () => show(i - 1);
  dlg.querySelector('.lb-next').onclick = () => show(i + 1);
  dlg.querySelector('.lb-x').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('lb-stage')) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); } });
  let x0 = null;
  img.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
}
}
