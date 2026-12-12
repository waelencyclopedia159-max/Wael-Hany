/* ============================================================
   Wael's videos — edit this list only.
   Put each .mp4 file next to index.html (e.g. videos/clinic-1.mp4)
   and write its path in `src`. Leave src empty for a placeholder.
   `reel` = the short showreel that plays on the home-page tile.
   ============================================================ */
window.WH = {
  medical: {
    name: 'Medical reels', short: 'Healthcare', ratio: '9/16',
    line: 'Clinic campaigns and doctor-led content built to earn trust in the first second.',
    reel: [],
    items: [
      { src: '', title: 'Clinic campaign reel', client: '[Client name]', platform: 'Instagram' },
      { src: '', title: 'Doctor explainer series', client: '[Client name]', platform: 'Reels' },
      { src: '', title: 'Before & after story', client: '[Client name]', platform: 'TikTok' }
    ]
  },
  education: {
    name: 'Educational reels', short: 'Education', ratio: '9/16',
    line: 'Lessons and explainers cut so people learn something and keep watching.',
    reel: [],
    items: [
      { src: '', title: 'Course lesson cut-down', client: '[Platform]', platform: 'Reels' },
      { src: '', title: 'Teacher talking-head', client: '[Client name]', platform: 'TikTok' },
      { src: '', title: 'AI product explainer', client: '[Client name]', platform: 'Shorts' }
    ]
  },
  sports: {
    name: 'Sports reels', short: 'Sports', ratio: '9/16',
    line: 'Match-day energy: fast cuts, sound design and graphics that hit on the beat.',
    reel: [],
    items: [
      { src: '', title: 'Match-day edit', client: '[Club name]', platform: 'TikTok' },
      { src: '', title: 'Player highlight', client: '[Client name]', platform: 'Instagram' },
      { src: '', title: 'Training hype reel', client: '[Client name]', platform: 'Reels' }
    ]
  },
  realestate: {
    name: 'Real estate reels', short: 'Real estate', ratio: '9/16',
    line: 'Property tours and launches that sell the space, the light and the lifestyle.',
    reel: [],
    items: [
      { src: '', title: 'Property tour reel', client: '[Developer name]', platform: 'Instagram' },
      { src: '', title: 'Project launch teaser', client: '[Developer name]', platform: 'Reels' },
      { src: '', title: 'Agent walkthrough', client: '[Agency name]', platform: 'TikTok' }
    ]
  },
  longform: {
    name: 'Long-form content', short: 'Long-form', ratio: '16/9',
    line: 'YouTube videos, podcasts and courses where the story has room to breathe.',
    reel: [],
    items: [
      { src: '', title: 'YouTube episode', client: '[Channel name]', platform: 'YouTube' },
      { src: '', title: 'Podcast edit', client: '[Show name]', platform: 'YouTube' },
      { src: '', title: 'Online course module', client: '[Platform]', platform: 'Course' }
    ]
  }
};

/* ---------- shared helpers (no need to edit) ---------- */
window.WHU = {
  logo: '<svg viewBox="81.3 18.5 359.3 221.5" aria-hidden="true"><path pathLength="1" d="M150.63 18.5L224.63 18.5L118.31 240L81.31 162.92Z" fill="currentColor"/><path pathLength="1" d="M258.63 18.5L332.63 18.5L226.31 240L189.31 162.92Z" fill="currentColor"/><path pathLength="1" d="M366.63 18.5L440.63 18.5L334.31 240L297.31 162.92Z" fill="#C6FF3D"/></svg>',
  pad: n => String(n).padStart(2, '0'),
  tc(f) { const p = this.pad; return `${p(Math.floor(f / 90000))}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`; },
  srcs(cat) { const c = window.WH[cat]; const r = c.reel.filter(Boolean); return r.length ? r : c.items.map(i => i.src).filter(Boolean); },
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
    let i = 0; v.src = list[0];
    v.addEventListener('ended', () => { i = (i + 1) % list.length; v.src = list[i]; v.play().catch(() => {}); });
    v.addEventListener('loadedmetadata', () => { if (list.length === 1) v.loop = true; });
    el.innerHTML = ''; el.appendChild(v);
    if (autoplay) v.play().catch(() => {});
    return v;
  },
  /* A still frame of a video drawn as a pencil storyboard sketch (SVG filter #edge on the page). */
  sketch(src, sec) { return `<video src="${src}#t=${sec}" muted playsinline preload="metadata" style="filter:url(#edge)"></video>`; }
};
