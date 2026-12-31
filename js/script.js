/* Navigation and Eastern-time weekly countdown; no external dependencies. */
(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  if (toggle && nav) {
    document.documentElement.classList.add('js');
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.dataset.open = String(open);
    };
    setOpen(false);
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 760px)').matches) {
        setOpen(false);
        toggle.focus({preventScroll:true});
      }
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(max-width: 760px)').addEventListener('change', () => setOpen(false));
  }

  // Accessible photo viewer: grouped galleries, previous/next controls and keyboard support.
  const photoDialog = document.getElementById('photo-lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const photoLinks = [...document.querySelectorAll('.gallery-photo[data-gallery]')];
  if (photoDialog && lightboxImage && lightboxCaption && photoLinks.length) {
    const photoGroups = {
      serving: photoLinks.filter(link => link.dataset.gallery === 'serving').sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index)),
      teams: photoLinks.filter(link => link.dataset.gallery === 'teams').sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index))
    };
    let activeGroup = [];
    let activeIndex = 0;
    let lastTrigger = null;

    const showPhoto = (index) => {
      if (!activeGroup.length) return;
      activeIndex = (index + activeGroup.length) % activeGroup.length;
      const link = activeGroup[activeIndex];
      const image = link.querySelector('img');
      lightboxImage.src = link.href;
      lightboxImage.alt = image ? image.alt : link.getAttribute('aria-label') || 'TROUT Outreach photo';
      lightboxCaption.textContent = link.dataset.caption || lightboxImage.alt;
    };

    photoLinks.forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        activeGroup = photoGroups[link.dataset.gallery] || [];
        activeIndex = activeGroup.indexOf(link);
        lastTrigger = link;
        showPhoto(activeIndex);
        if (typeof photoDialog.showModal === 'function') {
          photoDialog.showModal();
          photoDialog.querySelector('[data-lightbox-close]').focus();
        } else {
          window.open(link.href, '_blank', 'noopener');
        }
      });
    });

    photoDialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => showPhoto(activeIndex - 1));
    photoDialog.querySelector('[data-lightbox-next]').addEventListener('click', () => showPhoto(activeIndex + 1));
    photoDialog.querySelectorAll('[data-lightbox-close]').forEach(button => {
      button.addEventListener('click', () => photoDialog.close());
    });
    photoDialog.addEventListener('click', event => {
      if (event.target === photoDialog) photoDialog.close();
    });
    photoDialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPhoto(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showPhoto(activeIndex + 1);
      }
    });
    photoDialog.addEventListener('close', () => {
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
      lightboxImage.removeAttribute('src');
    });
  }

  const zone = 'America/New_York';
  const eastern = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, year:'numeric', month:'numeric', day:'numeric',
    hour:'numeric', minute:'numeric', second:'numeric', hourCycle:'h23'
  });
  function parts(date) {
    return Object.fromEntries(eastern.formatToParts(date).filter(p=>p.type !== 'literal').map(p=>[p.type,Number(p.value)]));
  }
  // Convert a local Eastern calendar time to an instant, accounting for daylight savings time.
  function easternInstant(year, month, day, hour) {
    const desired = Date.UTC(year,month-1,day,hour);
    let guess = desired;
    for (let i=0;i<3;i++) {
      const p = parts(new Date(guess));
      const reported = Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
      guess += desired-reported;
    }
    return new Date(guess);
  }
  function nextOutreach(now) {
    const p = parts(now);
    const date = new Date(Date.UTC(p.year,p.month-1,p.day));
    const offset = (2-date.getUTCDay()+7)%7; // Tuesday = 2
    date.setUTCDate(date.getUTCDate()+offset);
    let event = easternInstant(date.getUTCFullYear(),date.getUTCMonth()+1,date.getUTCDate(),18);
    if (event < now) {
      date.setUTCDate(date.getUTCDate()+7);
      event = easternInstant(date.getUTCFullYear(),date.getUTCMonth()+1,date.getUTCDate(),18);
    }
    return event;
  }
  const dateText = document.getElementById('next-date');
  const countdown = document.getElementById('countdown');
  if (dateText && countdown) {
    const dateFormat = new Intl.DateTimeFormat('en-US',{timeZone:zone,weekday:'long',month:'long',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
    function update() {
      const now = new Date();
      const next = nextOutreach(now);
      const total = Math.max(0,Math.floor((next-now)/60000));
      const values = {days:Math.floor(total/1440),hours:Math.floor(total%1440/60),minutes:total%60};
      for (const [id,value] of Object.entries(values)) document.getElementById(id).textContent=String(value).padStart(2,'0');
      const label=dateFormat.format(next);
      if(dateText.textContent!==label) dateText.textContent=label;
      countdown.hidden=false;
    }
    update();
    setInterval(update,1000);
  }
})();
