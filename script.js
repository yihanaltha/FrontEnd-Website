// ====== SLIDER LOGIC (3 kartu terlihat, center jadi aktif) ======
const viewport = document.getElementById('survey-viewport');
const track = document.getElementById('survey-track');

function updateActiveCard(){
  const cards = track.querySelectorAll('.card');
  const vpRect = viewport.getBoundingClientRect();
  const vpCenter = vpRect.left + vpRect.width / 2;

  let closest = null, minDelta = Infinity;
  cards.forEach(card => {
    const r = card.getBoundingClientRect();
    const cardCenter = r.left + r.width/2;
    const d = Math.abs(vpCenter - cardCenter);
    if (d < minDelta){ minDelta = d; closest = card; }
  });
  cards.forEach(c => c.classList.remove('active'));
  if (closest) closest.classList.add('active');
}

function getStep(){
  const first = track.querySelector('.card');
  if(!first) return 0;
  const gap = parseFloat(getComputedStyle(track).gap) || 24;
  return first.getBoundingClientRect().width + gap;
}

document.querySelector('.left-btn').addEventListener('click', () => {
  viewport.scrollBy({ left: -getStep(), behavior: 'smooth' });
});
document.querySelector('.right-btn').addEventListener('click', () => {
  viewport.scrollBy({ left:  getStep(), behavior: 'smooth' });
});

viewport.addEventListener('scroll', updateActiveCard);
window.addEventListener('resize', updateActiveCard);
updateActiveCard();
