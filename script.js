const mobileButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileButton && mobileMenu) {
  const openIcon = mobileButton.querySelector('[data-menu-icon="open"]');
  const closeIcon = mobileButton.querySelector('[data-menu-icon="close"]');

  function setMenuExpanded(expanded) {
    mobileMenu.classList.toggle('hidden', !expanded);
    mobileButton.setAttribute('aria-expanded', String(expanded));
    if (openIcon) openIcon.classList.toggle('hidden', expanded);
    if (closeIcon) closeIcon.classList.toggle('hidden', !expanded);
  }

  mobileButton.addEventListener('click', () => {
    setMenuExpanded(mobileMenu.classList.contains('hidden'));
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuExpanded(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuExpanded(false);
      mobileButton.focus();
    }
  });
}

const specialtyDetails = document.querySelectorAll('#specialty-list .specialty-item');
specialtyDetails.forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      specialtyDetails.forEach(other => {
        if (other !== item) other.open = false;
      });
    }
  });
});

const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  const nameField = bookingForm.elements.namedItem('name');
  const modalityField = bookingForm.elements.namedItem('modality');
  const shiftField = bookingForm.elements.namedItem('shift');
  const whatsapp = bookingForm.dataset.whatsapp;

  nameField.addEventListener('input', () => nameField.setCustomValidity(''));

  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameField.value.trim();
    const modality = modalityField ? modalityField.value : '';
    const shift = shiftField.value;

    if (!name) {
      nameField.setCustomValidity('Informe seu nome.');
      nameField.reportValidity();
      return;
    }

    const lines = [`Olá, Dra. Gracieli! Meu nome é ${name} e gostaria de agendar uma avaliação.`];
    if (modality) lines.push(`Modalidade de preferência: ${modality}.`);
    if (shift) lines.push(`Turno de preferência: ${shift}.`);

    const url = new URL(whatsapp);
    url.searchParams.set('text', lines.join('\n'));
    window.open(url.href, '_blank', 'noopener,noreferrer');
  });

  bookingForm.hidden = false;
}

const navLinks = Array.from(document.querySelectorAll('header nav[aria-label="Navegação principal"] a[href^="#"]'));
const navMap = new Map(
  navLinks
    .map(link => [document.querySelector(link.getAttribute('href')), link])
    .filter(([section]) => Boolean(section))
);

if (navMap.size > 0 && 'IntersectionObserver' in window) {
  const activeSections = new Set();
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeSections.add(entry.target);
      } else {
        activeSections.delete(entry.target);
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    });

    for (const [section, link] of navMap.entries()) {
      if (activeSections.has(section)) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'location');
        break;
      }
    }
  }, { rootMargin: '-25% 0px -60% 0px' });

  navMap.forEach((_, section) => navObserver.observe(section));
}

const videoCards = Array.from(document.querySelectorAll('[data-video-card]'));

videoCards.forEach(card => {
  const video = card.querySelector('video');
  const playBtn = card.querySelector('[data-video-play]');
  if (!video || !playBtn) return;

  video.controls = false;
  playBtn.hidden = false;

  playBtn.addEventListener('click', () => {
    videoCards.forEach(otherCard => {
      if (otherCard === card) return;
      const otherVideo = otherCard.querySelector('video');
      const otherBtn = otherCard.querySelector('[data-video-play]');
      if (otherVideo && !otherVideo.paused) otherVideo.pause();
      if (otherVideo) otherVideo.controls = false;
      if (otherBtn) otherBtn.hidden = false;
      otherCard.classList.remove('is-playing');
    });

    card.classList.add('is-playing');
    playBtn.hidden = true;
    video.controls = true;
    video.play().catch(() => {});
  });

  video.addEventListener('ended', () => {
    card.classList.remove('is-playing');
    video.controls = false;
    playBtn.hidden = false;
  });
});

