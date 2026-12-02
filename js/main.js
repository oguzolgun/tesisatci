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
}
