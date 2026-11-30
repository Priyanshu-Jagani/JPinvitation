const rsvpForm = document.querySelector('#rsvp-form');
const fallbackLink = document.querySelector('.fallback-rsvp');

rsvpForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const details = new FormData(rsvpForm);
  const name = details.get('guest').trim();

  if (!name) {
    rsvpForm.elements.guest.value = '';
    rsvpForm.reportValidity();
    return;
  }

  const phone = details.get('phone').trim();
  const message = [
    'નમસ્તે! પાર્થ અને જીજ્ઞાશાના લગ્નનું આમંત્રણ આપવા બદલ આભાર.',
    `નામ: ${name}`,
    `કુલ સભ્યો: ${details.get('count')}`,
  ];
  if (phone) message.push(`મોબાઇલ: ${phone}`);

  const destination = new URL(fallbackLink.href);
  destination.searchParams.set('text', message.join('\n'));
  window.location.assign(destination.href);
});

rsvpForm.hidden = false;
fallbackLink.hidden = true;

const music = document.querySelector('#wedding-music');
const musicToggle = document.querySelector('.music-toggle');
musicToggle.hidden = false;

musicToggle.addEventListener('click', async () => {
  if (!music.paused) {
    music.pause();
    return;
  }

  try {
    await music.play();
  } catch {
    musicToggle.setAttribute('aria-pressed', 'false');
  }
});

music.addEventListener('playing', () => musicToggle.setAttribute('aria-pressed', 'true'));
music.addEventListener('pause', () => musicToggle.setAttribute('aria-pressed', 'false'));
