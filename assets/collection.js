'use strict';

const studies = [
  {
    file: 'Pelagia', heading: ['An atlas of', 'imaginary plankton'], duration: '0:50',
    description: 'Six creatures drift through a drop of seawater. Stay with one, or let the current bring you the next.',
    alt: 'A luminous, five-armed Hollow Aster, with a star of dark water at its center.'
  },
  {
    file: 'Pelagia-II', heading: ['What the', 'Water Keeps'], duration: '0:54',
    description: 'A Commawheel passes a choir of glass bells. Long after the wheel has gone, the threads still tell you which way it went.',
    alt: 'A violet colony of glass bells tethered to a golden center by fine, curving threads.'
  },
  {
    file: 'Pelagia-III', heading: ['The First', 'Reply'], duration: '0:40',
    description: 'As each bell closes, it pushes a little water back. Follow the wheel in two seas to see how the choir changes its course.',
    alt: 'A turquoise Commawheel passes beneath a choir of violet bells.'
  },
  {
    file: 'Pelagia-IV', heading: ['The Late', 'Arrival'], duration: '1:06',
    description: 'Two wheels visit the choir at different times. They never meet. Can a bend in a thread carry something from one to the other?',
    alt: 'A ring of amber light expands from the delicate rim of Bell 27.'
  }
];

const get = id => document.getElementById(id);
const links = [...document.querySelectorAll('.index a')];
const about = get('about');
const theater = get('theater');
const video = theater.querySelector('video');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;

function displayStudy() {
  const n = Math.max(0, links.findIndex(link => link.hash === location.hash));
  if (n === current) return;
  if (theater.open) theater.close();
  if (about.open) about.close();
  const study = studies[n];
  const italic = document.createElement('em');
  italic.textContent = study.heading[1];
  get('title').replaceChildren(study.heading[0], document.createElement('br'), italic);
  get('number').textContent = String(n + 1).padStart(2,'0');
  get('description').textContent = study.description;
  get('length').textContent = study.duration;
  get('enter').href = study.file + '.html';
  get('enter').querySelector('span').textContent = n ? 'Enter the study' : 'Enter the atlas';
  get('print').href = study.file + '.jpg';
  get('other').hidden = n !== 3;
  get('film').href = 'films/' + study.file + '.mp4';
  get('filmTitle').textContent = study.heading.join(' ');
  get('art').src = 'assets/study-' + (n + 1) + '.webp';
  get('art').alt = study.alt;
  document.title = 'Pelagia · ' + study.heading.join(' ');
  links.forEach((link,i) => {
    if (i === n) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if (current !== -1) {
    window.scrollTo(0,0);
    if (!reducedMotion.matches) {
      for (const part of document.querySelectorAll('figure, .copy')) {
        part.animate([{opacity:.15},{opacity:1}], {duration:460,easing:'ease-out'});
      }
    }
  }
  current = n;
}

get('film').addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || !theater.showModal) return;
  e.preventDefault();
  video.src = e.currentTarget.href;
  theater.showModal();
  video.play().catch(() => { /* Native controls remain available. */ });
});
theater.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});
get('aboutButton').addEventListener('click', () => about.showModal());
for (const dialog of [about, theater]) {
  dialog.addEventListener('click', e => {
    const box = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right ||
        e.clientY < box.top || e.clientY > box.bottom)) dialog.close();
  });
}
document.addEventListener('keydown',e => {
  if (theater.open || about.open || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const next = (current + (e.key === 'ArrowRight' ? 1 : -1) + links.length) % links.length;
    location.hash = links[next].hash;
    if (links.includes(document.activeElement)) links[next].focus({preventScroll:true});
  }
});
window.addEventListener('hashchange',displayStudy);
displayStudy();
