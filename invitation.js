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
    'નમસ્તે! જીજ્ઞાશા અને પાર્થના લગ્નનું આમંત્રણ આપવા બદલ આભાર.',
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

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets = document.querySelectorAll('[data-reveal]');
const closing = document.querySelector('.closing');
const celebration = document.querySelector('.celebration');
const activeAnimations = new Set();

function animateEntrance(element, keyframes, delay = 0) {
  const animation = element.animate(keyframes, {
    duration: 850,
    delay,
    easing: 'cubic-bezier(.18,.74,.22,1)',
    fill: 'backwards',
  });
  activeAnimations.add(animation);
  animation.onfinish = animation.oncancel = () => activeAnimations.delete(animation);
}

if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  const entranceObserver = new IntersectionObserver((entries, observer) => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motionPreference.matches || target.contains(document.activeElement)) continue;

      if (target === closing) {
        const colors = ['#ffe2a1', '#ee7999', '#ec9c62'];
        for (let index = 0; index < 21; index++) {
          const petal = document.createElement('i');
          petal.style.setProperty('--x', `${(index * 37) % 100}%`);
          petal.style.setProperty('--color', colors[index % colors.length]);
          petal.style.setProperty('--delay', `${(index % 7) * .11}s`);
          petal.style.setProperty('--drift', `${(index % 5 - 2) * 29}px`);
          petal.addEventListener('animationend', () => petal.remove(), {once: true});
          celebration.append(petal);
        }
      } else if (target.matches('.scene')) {
        animateEntrance(target.querySelector('img'), [
          {clipPath: 'inset(30% 9% 30% 9% round 35px)', scale: '1.17', opacity: .3},
          {clipPath: 'inset(0% round 0px)', scale: '1', opacity: 1},
        ]);
        animateEntrance(target.querySelector('div'), [
          {opacity: .25, translate: '0 30px'},
          {opacity: 1, translate: '0 0'},
        ], 160);
      } else if (target.matches('.gallery-grid')) {
        [...target.children].forEach((image, index) => {
          animateEntrance(image, [
            {opacity: .3, translate: '0 36px', rotate: index % 2 ? '6deg' : '-6deg', scale: '.88'},
            {opacity: 1, translate: '0 0', rotate: '0deg', scale: '1'},
          ], index * 115);
        });
      } else {
        const isEvent = target.matches('.schedule li');
        const isEven = target.matches('.schedule li:nth-child(even)');
        animateEntrance(target, [
          {opacity: .3, translate: isEvent ? (isEven ? '34px 15px' : '-34px 15px') : '0 45px', scale: '.96'},
          {opacity: 1, translate: '0 0', scale: '1'},
        ], isEven ? 115 : 0);
      }
    }
  }, {threshold: .12});

  revealTargets.forEach(target => entranceObserver.observe(target));
  entranceObserver.observe(closing);

  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) return;
    for (const animation of activeAnimations) animation.cancel();
    celebration.replaceChildren();
  });
}
