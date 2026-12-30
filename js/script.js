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
