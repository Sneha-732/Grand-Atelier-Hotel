const hamburger = document.getElementById('hamb');
const nav = document.getElementById('nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
}

const photoFallbacks = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
];

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#382323"/><stop offset="1" stop-color="#15100e"/></linearGradient><pattern id="p" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0 46L46 0" stroke="#c5a36b" stroke-opacity=".09"/></pattern></defs><rect width="1200" height="800" fill="url(#g)"/><rect width="1200" height="800" fill="url(#p)"/><circle cx="600" cy="365" r="115" fill="none" stroke="#c5a36b" stroke-opacity=".65"/><text x="600" y="390" fill="#d7bd91" text-anchor="middle" font-family="Georgia,serif" font-size="76">G A</text><text x="600" y="540" fill="#e9dfd0" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" letter-spacing="8">THE GRAND ATELIER</text><text x="600" y="580" fill="#c5a36b" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" letter-spacing="5">GRAND HOTEL &amp; SANCTUARY</text></svg>`;
const fallbackData = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(fallbackSvg);

document.querySelectorAll('img').forEach((img) => {
  img.decoding = 'async';
  if (!img.hasAttribute('loading')) img.loading = 'lazy';
  img.addEventListener('error', () => {
    let tried = Number(img.dataset.fallbackTry || 0);
    while (tried < photoFallbacks.length) {
      const candidate = photoFallbacks[tried++];
      img.dataset.fallbackTry = String(tried);
      if (!img.src.includes(candidate.split('?')[0].split('/').pop())) {
        img.src = candidate;
        return;
      }
    }
    img.onerror = null;
    img.src = fallbackData;
    img.classList.add('image-fallback');
  });
});

const filterButtons = document.querySelectorAll('.filters button[data-filter]');
filterButtons.forEach((button) => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle('sel', item === button));
  document.querySelectorAll('.suitegroup[data-group]').forEach((group) => {
    group.hidden = selected !== 'all' && group.dataset.group !== selected;
  });
}));

const stayForm = document.getElementById('stayForm');
if (stayForm) {
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const today = new Date().toISOString().slice(0, 10);
  if (checkin) checkin.min = today;
  if (checkout) checkout.min = today;
  stayForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(stayForm).entries());
    const message = `Hello The Grand Atelier Hotel, I'd like to inquire about a stay.\nGuest: ${values.name}\nEmail: ${values.email}\nCheck-in: ${values.checkin}\nCheck-out: ${values.checkout}\nSuite: ${values.suite}\nGuests: ${values.guests}\nNotes: ${values.notes || 'None'}`;
    const feedback = document.getElementById('stayFeedback');
    if (feedback) feedback.textContent = 'Your stay inquiry is ready. Opening WhatsApp…';
    window.open(`https://wa.me/910000000000?text=${encodeURIComponent(message)}`, '_blank');
  });
}

const conciergeForm = document.getElementById('conciergeForm');
if (conciergeForm) {
  conciergeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(conciergeForm).entries());
    const feedback = document.getElementById('conciergeFeedback');
    if (feedback) {
      feedback.textContent = `Thank you, ${values.name}. Your note regarding "${values.subject}" has been prepared for our hotel concierge.`;
    }
    conciergeForm.reset();
  });
}
