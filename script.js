'use strict';

const video = document.querySelector('#trailer-video');
const startVideo = document.querySelector('#video-start');
startVideo.addEventListener('click', async () => {
  try { await video.play(); }
  catch { document.querySelector('#video-status').textContent = 'Video sa nepodarilo spustiť. Skúste tlačidlo prehrávania priamo vo videu.'; }
});
video.addEventListener('playing', () => { startVideo.hidden = true; });
video.addEventListener('error', () => { document.querySelector('#video-status').textContent = 'Trailer sa nepodarilo načítať. Skúste obnoviť stránku.'; });

const shots = [
  ['login', 'Začiatok zmeny — prihlasovacia obrazovka operátora 014.'],
  ['desktop', 'Doors 67 — pracovná plocha a upozornenie na novú správu.'],
  ['mail-messenger', 'Pošta a messenger — informácie a voľba odpovede v jednom prostredí.'],
  ['friendspace', 'FriendSpace — osobná komunikácia Paula Cartera.'],
  ['camera', 'Kamerová asistencia — servisná chodba a neidentifikovaná hrozba.'],
  ['remote-terminal', 'Vzdialený terminál — izolácia liniek PA systému.'],
  ['welcome-email', 'Prvý deň — uvítací e-mail od oddelenia HR.']
];
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
let currentShot = 0;
function showShot(index) {
  currentShot = (index + shots.length) % shots.length;
  const [name, caption] = shots[currentShot];
  lightboxImage.src = `assets/images/${name}.png`;
  lightboxImage.alt = caption;
  document.querySelector('#lightbox-counter').textContent = `${currentShot + 1} / ${shots.length}`;
}
document.querySelectorAll('[data-image]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault(); showShot(Number(link.dataset.image)); lightbox.showModal(); document.body.classList.add('modal-open');
}));
document.querySelector('#close-lightbox').addEventListener('click', () => lightbox.close());
document.querySelector('#previous-image').addEventListener('click', () => showShot(currentShot - 1));
document.querySelector('#next-image').addEventListener('click', () => showShot(currentShot + 1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); showShot(currentShot - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); showShot(currentShot + 1); }
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open'); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
