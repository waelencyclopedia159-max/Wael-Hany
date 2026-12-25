/* The player on the work pages: Plyr 3.8.4 (MIT, plyr.io) in the site's colours.
   With `hd` on, videos/720/name.mp4 plays first and videos/name.mp4 is the 1080p choice in settings. */
window.WHP = {
  live: [],
  html(src, title, hd) {
    const cover = src.replace(/\.mp4$/, '.jpg'), light = src.replace(/([^/]+)$/, '720/$1');
    const files = hd ? `<source src="${light}" type="video/mp4" size="720"><source src="${src}" type="video/mp4" size="1080">` : `<source src="${src}" type="video/mp4">`;
    return `<div class="tp" data-hd="${hd ? 1 : ''}"><video poster="${cover}" aria-label="${title}" playsinline preload="none">${files}</video></div>`;
  },
  /* call before the list is redrawn */
  clear() { this.live.splice(0).forEach(p => { try { p.destroy(); } catch (e) {} }); },
  setup(box) {
    const hd = !!box.dataset.hd;
    /* after a tap, phones also send fake mouse events that would hide the controls at once */
    let touch = false;
    box.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; }, true);
    for (const n of ['mouseenter', 'mouseleave']) box.addEventListener(n, e => { if (touch) e.stopPropagation(); }, true);
    this.live.push(new Plyr(box.querySelector('video'), {
      iconUrl: 'plyr.svg', blankVideo: '', ratio: getComputedStyle(box).getPropertyValue('--r').trim().replace('/', ':') || '9:16',
      controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'settings', 'fullscreen'],
      settings: hd ? ['quality', 'speed'] : ['speed'], quality: { default: 720, options: [1080, 720] },
      speed: { selected: 1, options: [.5, 1, 1.5, 2] }, storage: { enabled: false },
      fullscreen: { enabled: true, fallback: true, iosNative: true }
    }));
  }
};
