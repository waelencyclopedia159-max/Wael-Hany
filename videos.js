/* ============================================================
   Wael's videos — edit this list only.
   Put each .mp4 file next to index.html (e.g. videos/clinic-1.mp4)
   and write its path in `src`. Leave src empty for a placeholder.
   A .jpg with the same name beside each .mp4 is its cover image.
   `youtube: 'https://…'` on one video adds a Full video button (`full` = its length).
   `ratio` on one video overrides the category's shape.
   `reel` = the short showreel (edited shots only) that plays on the home-page tile.
   The storyboard sketches beside each video live in boards.js.
   ============================================================ */
window.WH = {
  medical: {
    name: 'Medical reels', short: 'Healthcare', ratio: '9/16',
    line: 'Clinic campaigns and doctor-led content built to earn trust in the first second.',
    reel: ['reels/medical.mp4'],
    items: [
      { src: 'videos/retatrutide.mp4', title: 'Retatrutide: the peptide trend', client: 'Yasser Podcast', platform: 'Before & after' },
      { src: 'videos/peptides.mp4', title: 'What is a peptide?', client: 'Yasser Podcast', platform: 'Before & after' },
      { src: 'videos/peptide-safety.mp4', title: 'Peptides vs performance enhancers', client: 'Yasser Podcast', platform: 'Before & after' }
    ]
  },
  education: {
    name: 'Educational reels', short: 'Education', ratio: '9/16',
    line: 'Lessons and explainers cut so people learn something and keep watching.',
    reel: ['reels/education.mp4'],
    items: [
      { src: 'videos/four-subjects.mp4', title: 'Pay for three, study four', client: 'Himam Education', platform: 'Before & after' },
      { src: 'videos/before-the-grade.mp4', title: 'Don’t wait for the grade', client: 'Himam Education', platform: 'Before & after' },
      { src: 'videos/since-2020.mp4', title: 'One place, sixty-five teachers', client: 'Himam Education', platform: 'Before & after' },
      { src: 'videos/rashed-premiere.mp4', title: 'Premiere Pro shortcuts', client: 'Rashed', platform: 'Before & after' }
    ]
  },
  fitness: {
    name: 'Fitness reels', short: 'Fitness', ratio: '9/16',
    line: 'Training, supplements and gym vlogs: fast cuts, sound design and graphics that hit on the beat.',
    reel: ['reels/fitness.mp4'],
    items: [
      { src: 'videos/supplements.mp4', title: 'Supplements', client: 'Talking head', platform: 'Before & after' },
      { src: 'videos/compound-isolation.mp4', title: 'Compound vs isolation exercises', client: 'Talking head', platform: 'Before & after' },
      { src: 'videos/gym-vlog.mp4', title: 'Gym vlog', client: 'Vlog', platform: 'Before & after' }
    ]
  },
  ads: {
    name: 'Digital ads', short: 'Campaigns', ratio: '9/16',
    line: 'Short ads and campaign videos that land the offer before the thumb moves on.',
    reel: ['reels/ads.mp4'],
    items: [
      { src: 'videos/manazel-albudoor.mp4', title: 'Two flats, one deed', client: 'Manazel Albudoor', platform: 'Voice-over to motion' },
      { src: 'videos/cda-dubai.mp4', title: 'Sign language workshop', client: 'CDA Dubai', platform: 'Before & after' },
      { src: 'videos/bahaa.mp4', title: 'The virality formula', client: 'Bahaa', platform: 'Before & after' },
      { src: 'videos/rashed-abdo.mp4', title: 'Promo ad', client: 'Rashed Abdo', platform: 'Before & after' }
    ]
  },
  longform: {
    name: 'Long-form content', short: 'Long-form', ratio: '16/9',
    line: 'YouTube videos, podcasts and courses where the story has room to breathe.',
    reel: ['reels/longform.mp4'],
    items: [
      { src: 'videos/pancreas.mp4', title: 'Growing a pancreas in a pig', client: 'VET115', platform: 'Before & after', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=i7VAUNp78mU', full: '8:54' },
      { src: 'videos/sugar-coverup.mp4', title: 'The sugar cover-up', client: 'Bahaa', platform: 'Voice-over to motion', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=v2TjcET_ajc', full: '10:53' },
      { src: 'videos/pig-virus.mp4', title: 'The virus inside the pig', client: 'VET115', platform: 'Before & after', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=i7VAUNp78mU', full: '8:54' },
      { src: 'videos/sugar-names.mp4', title: 'The hidden names of sugar', client: 'Bahaa', platform: 'Before & after', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=v2TjcET_ajc', full: '10:53' },
      { src: 'videos/mad-cow.mp4', title: 'Mad cow disease: the prion story', client: 'VET115', platform: 'Before & after', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=KB3BHPceV9s', full: '8:18' },
      { src: 'videos/first-stock-market.mp4', title: 'The first stock market', client: 'Bahaa', platform: 'Before & after', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=58ZLwrujF1s', full: '20:43' },
      { src: 'videos/intro-washeek.mp4', title: 'State budget explainer', client: 'Ministry of Labour, Oman', platform: 'Before & after', ratio: '9/16' },
      { src: 'videos/phone-trade.mp4', title: 'Trading, explained with a phone', client: 'Bahaa', platform: 'Voice-over to motion', ratio: '9/16', youtube: 'https://www.youtube.com/watch?v=58ZLwrujF1s', full: '20:43' }
    ]
  }
};

/* ---------- shared helpers (no need to edit) ---------- */
window.WHU = {
  logo: '<svg viewBox="81.3 18.5 359.3 221.5" aria-hidden="true"><path pathLength="1" d="M150.63 18.5L224.63 18.5L118.31 240L81.31 162.92Z" fill="currentColor"/><path pathLength="1" d="M258.63 18.5L332.63 18.5L226.31 240L189.31 162.92Z" fill="currentColor"/><path pathLength="1" d="M366.63 18.5L440.63 18.5L334.31 240L297.31 162.92Z" fill="#C6FF3D"/></svg>',
  pad: n => String(n).padStart(2, '0'),
  tc(f) { const p = this.pad; return `${p(Math.floor(f / 90000))}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`; },
  srcs(cat) { const c = window.WH[cat]; const r = c.reel.filter(Boolean); return r.length ? r : c.items.map(i => i.src).filter(Boolean); },
  cover: src => src.replace(/\.mp4$/, '.jpg'),
  /* A showreel box: plays the clips one after another, or an animated placeholder. */
  reel(el, cat, autoplay) {
    const list = this.srcs(cat);
    if (!list.length) {
      el.innerHTML = `<div class="ph"><span class="ph-tc">00:00:00:00</span><span class="ph-bars">${'<i></i>'.repeat(7)}</span><span class="ph-t">Showreel · add videos</span></div>`;
      const t = el.querySelector('.ph-tc'); let f = 0;
      setInterval(() => { f += 2; t.textContent = this.tc(f); }, 80);
      return;
    }
    const v = document.createElement('video');
    Object.assign(v, { muted: true, playsInline: true, preload: 'metadata' });
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    let i = 0; v.poster = this.cover(list[0]); v.src = list[0];
    v.addEventListener('ended', () => { i = (i + 1) % list.length; v.src = list[i]; v.play().catch(() => {}); });
    v.addEventListener('loadedmetadata', () => { if (list.length === 1) v.loop = true; });
    el.innerHTML = ''; el.appendChild(v);
    if (autoplay) v.play().catch(() => {});
    return v;
  },
  /* Storyboard sketches of a category, in order */
  shots(cat) { return window.WH[cat].items.flatMap(v => (window.WHB || {})[v.src.replace(/^videos\/|\.mp4$/g, '')] || []); }
};
