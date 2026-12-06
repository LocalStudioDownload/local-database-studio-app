'use strict';
const walkthrough = document.querySelector('#demo video');
const motion = document.querySelector('[data-motion]');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelector('[data-watch-demo]')?.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  motion?.pause();
  walkthrough?.play().catch(() => {});
});
if (motion) {
  if (!motionPreference.matches) motion.play().catch(() => {});
  motionPreference.addEventListener('change', event => {
    if (event.matches) motion.pause();
  });
}

const dialog = document.querySelector('.lightbox');
const links = Array.from(document.querySelectorAll('[data-gallery] a'));
const preview = document.querySelector('#preview-image');
const heading = document.querySelector('#preview-heading');
let current = 0;
let opener;

function show(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  heading.textContent = link.dataset.title;
  preview.src = link.href;
  preview.alt = link.querySelector('img').alt;
}

if (typeof dialog?.showModal === 'function') {
  links.forEach((link,index)=>link.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(index);
    dialog.showModal();
  }));
  dialog.querySelectorAll('[data-nav]').forEach(button=>button.addEventListener('click',()=>show(current+Number(button.dataset.nav))));
  dialog.addEventListener('keydown',event=>{
    if (event.key==='ArrowLeft') show(current-1);
    if (event.key==='ArrowRight') show(current+1);
  });
  dialog.addEventListener('close',()=>opener?.focus());
}
