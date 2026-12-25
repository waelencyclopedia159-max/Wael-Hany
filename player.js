/* The timeline player on the work pages: video, timecode, and a filmstrip with a Premiere-style playhead.
   Each video needs three files beside it: name.jpg (cover), name-strip.jpg (14 frames in a row)
   and, when there is an HD button, 720/name.mp4 (the lighter copy that plays first). */
window.WHP = {
  html(src, title, hd) {
    const base = src.replace(/\.mp4$/, ''), light = hd ? src.replace(/([^/]+)$/, '720/$1') : src;
    return `<div class="tp" tabindex="-1"><div class="scr"><video src="${light}" ${hd ? `data-hd="${src}" data-sd="${light}"` : ''} poster="${base}.jpg" playsinline preload="none"></video><button class="hit" data-a="play" aria-label="Play or pause: ${title}"></button><span class="go"></span><span class="spin"></span></div>
<div class="row"><button class="ib" data-a="play" aria-label="Play or pause"></button>${hd ? '<button class="ib hd" data-a="hd" aria-pressed="false" aria-label="Play in 1080p">HD</button>' : ''}<span class="tc">00:00:00:00</span><button class="ib" data-a="mute" aria-label="Mute"></button><button class="ib" data-a="full" aria-label="Full screen"></button></div>
<div class="trk" role="slider" tabindex="0" aria-label="Position in the video" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="rul"></span><span class="film" style="background-image:url('${base}-strip.jpg')"><span class="dn"></span></span><span class="hd-line"><svg viewBox="0 0 13 15" aria-hidden="true"><path d="M1 1h11v7.5L6.5 14 1 8.5z"/></svg></span></div></div>`;
  },
  icon: Object.fromEntries(Object.entries({
    play: 'M8 5v14l11-7z', pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
    snd: 'M4 9v6h4l5 5V4L8 9zM15.5 8a5 5 0 0 1 0 8zM15 3.5v2.2a7 7 0 0 1 0 12.6v2.2a9 9 0 0 0 0-17z',
    mute: 'M4 9v6h4l5 5V4L8 9zM21 9.4 19.6 8 17.5 10.1 15.4 8 14 9.4l2.1 2.1-2.1 2.1 1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z',
    full: 'M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z'
  }).map(([k, d]) => [k, `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`])),
  setup(box) {
    const I = this.icon, q = s => box.querySelector(s), v = q('video'), trk = q('.trk'), line = q('.hd-line'), dn = q('.dn'), tc = q('.tc');
    const p2 = n => String(Math.floor(n)).padStart(2, '0');
    let raf = 0, drag = null, wanted = null, shown = '';
    q('.go').innerHTML = I.play; q('[data-a=full]').innerHTML = I.full;
    const state = () => {
      box.classList.toggle('on', !v.paused);
      q('.ib[data-a=play]').innerHTML = v.paused ? I.play : I.pause;
      q('.ib[data-a=mute]').innerHTML = v.muted ? I.mute : I.snd;
    };
    const paint = () => {
      const d = v.duration || 0, t = drag ?? wanted ?? v.currentTime, k = d ? Math.min(1, t / d) : 0, f = Math.floor(t * 30 + .01);
      line.style.transform = `translate3d(${k * 100}%,0,0)`; dn.style.transform = `scaleX(${k})`;
      const s = `${p2(f / 108000)}:${p2(f / 1800 % 60)}:${p2(f / 30 % 60)}:${p2(f % 30)}`;
      if (s !== shown) { shown = s; tc.textContent = s; }
      raf = v.paused && drag === null ? 0 : requestAnimationFrame(paint);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(paint); };
    /* one seek at a time, so dragging stays smooth */
    const go = t => { wanted = t; if (!v.seeking) v.currentTime = t; kick(); };
    v.addEventListener('seeked', () => { if (wanted !== null && Math.abs(v.currentTime - wanted) > .02) v.currentTime = wanted; else wanted = null; kick(); });
    const act = {
      play() { if (v.paused) v.play().catch(() => {}); else v.pause(); },
      mute() { v.muted = !v.muted; },
      full() {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
        else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
      },
      hd() {
        const b = q('.hd'), hi = b.getAttribute('aria-pressed') !== 'true', t = v.currentTime, run = !v.paused;
        b.setAttribute('aria-pressed', hi); v.preload = 'auto'; wanted = t; v.src = hi ? v.dataset.hd : v.dataset.sd;
        v.addEventListener('loadedmetadata', () => { if (t) v.currentTime = t; else wanted = null; if (run) v.play().catch(() => {}); }, { once: true });
        if (!run) v.load();
      }
    };
    box.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act[b.dataset.a](); });
    let start = null;
    const at = e => { const r = trk.getBoundingClientRect(); return Math.max(0, Math.min(.999, (e.clientX - r.left) / r.width)) * v.duration; };
    const move = e => { drag = at(e); go(drag); };
    trk.addEventListener('pointerdown', e => {
      if (e.button) return;
      trk.setPointerCapture(e.pointerId); start = e;
      if (v.duration) move(e);
      else { v.preload = 'auto'; v.addEventListener('loadedmetadata', () => { go(at(e)); }, { once: true }); }
    });
    trk.addEventListener('pointermove', e => { if (start && v.duration) move(e); });
    for (const n of ['pointerup', 'pointercancel']) trk.addEventListener(n, () => { start = null; drag = null; kick(); });
    box.addEventListener('keydown', e => {
      const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (s && v.duration) { e.preventDefault(); go(Math.max(0, Math.min(v.duration - .05, (wanted ?? v.currentTime) + s * (e.shiftKey ? 5 : 1)))); }
      else if (e.key === ' ' && e.target === trk) { e.preventDefault(); act.play(); }
    });
    for (const n of ['play', 'pause', 'volumechange', 'ended']) v.addEventListener(n, () => { state(); kick(); });
    v.addEventListener('timeupdate', () => { if (v.duration) trk.setAttribute('aria-valuenow', Math.round(v.currentTime / v.duration * 100)); });
    v.addEventListener('loadedmetadata', () => { trk.style.setProperty('--s', 100 / v.duration + '%'); kick(); });
    v.addEventListener('waiting', () => box.classList.add('wait'));
    for (const n of ['playing', 'canplay', 'pause']) v.addEventListener(n, () => box.classList.remove('wait'));
    state(); paint();
  }
};
