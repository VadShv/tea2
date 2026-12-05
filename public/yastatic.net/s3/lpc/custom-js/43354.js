window.addEventListener("reactHydrated", () => {

  /* ─── Device type ─── */
  const isTouch = window.matchMedia('(max-width: 767px)').matches;

  /* ─── Desktop config ─── */
  const LIGHT_RADIUS   = 220;
  const BLUR_AMOUNT    = 12;
  const SCALE_BASE     = 1;
  const SCALE_BLURRED  = 0.88;  // scale when auto-blurred
  const SCALE_MAX      = 1.07;
  const SCALE_RADIUS   = 350;
  const LEVITATE_RANGE = 18;
  const LEVITATE_SPEED = 0.0008;

  /* ─── Mobile config ─── */
  const LEVITATE_RANGE_MOBILE = 12;
  const LEVITATE_SPEED_MOBILE = 0.0006;

  /* ─── Auto-blur config (desktop only) ─── */
  const BLUR_INTERVAL   = 1800;
  const BLUR_TRANSITION = 0.6;

  /* ─── Elements ─── */
  const container = document.getElementById('main__blur');
  if (!container) return;

  const items = Array.from(container.querySelectorAll('.blur'));

  /* ─── Cursor state (desktop only) ─── */
  let mouseX = -9999;
  let mouseY = -9999;

  if (!isTouch) {
    document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
    document.addEventListener('mouseleave', () => { mouseX = -9999; mouseY = -9999; });
  }

  /* ─── Levitation params per element ─── */
  const levitateParams = items.map(() => ({
    offsetX:    Math.random() * Math.PI * 2,
    offsetY:    Math.random() * Math.PI * 2,
    speedMult:  0.6 + Math.random() * 0.8,
    rangeMultX: 1.1 + Math.random() * 0.6,
    rangeMultY: 0.7 + Math.random() * 0.6,
  }));

  /* ─── Scale interpolation state ─── */
  const currentScales = items.map((_, i) => (new Set([0, 4]).has(i) ? SCALE_BASE : SCALE_BLURRED));

  const lerp = (a, b, t) => a + (b - a) * t;

  /* ─── Auto-blur state: indices 0 and 4 start unblurred (items 1 and 5) ─── */
  const unblurredSet = new Set([0, 4]);
  const baseBlur     = items.map((_, i) => unblurredSet.has(i) ? 0 : BLUR_AMOUNT);

  /* ─── Rotate blur: swap one unblurred → blurred, one blurred → unblurred ─── */
  function rotateBlur() {
    const blurred   = items.map((_, i) => i).filter(i => !unblurredSet.has(i));
    const unblurred = [...unblurredSet];

    const toShow = blurred[Math.floor(Math.random() * blurred.length)];
    const toHide = unblurred[Math.floor(Math.random() * unblurred.length)];

    unblurredSet.delete(toHide);
    unblurredSet.add(toShow);

    baseBlur[toShow] = 0;
    baseBlur[toHide] = BLUR_AMOUNT;
  }

  /* ─── Initial styles ─── */
  items.forEach((el, i) => {
    el.style.willChange = 'transform, filter';

    if (isTouch) {
      el.style.filter = 'none';
    } else {
      /* filter and scale both transition via CSS for auto-blur animation */
      el.style.transition = `filter ${BLUR_TRANSITION}s ease, transform ${BLUR_TRANSITION}s ease`;
      el.style.filter     = `blur(${baseBlur[i]}rem)`;
    }
  });

  if (!isTouch) setInterval(rotateBlur, BLUR_INTERVAL);

  /* ─── Main loop ─── */
  function tick(timestamp) {
    items.forEach((el, i) => {
      const p = levitateParams[i];

      if (isTouch) {
        const t  = timestamp * LEVITATE_SPEED_MOBILE * p.speedMult;
        const lx = Math.sin(t + p.offsetX) * LEVITATE_RANGE_MOBILE * p.rangeMultX;
        const ly = Math.cos(t + p.offsetY) * LEVITATE_RANGE_MOBILE * p.rangeMultY;

        el.style.transform = `translate(${lx}rem, ${ly}rem)`;

      } else {
        const t  = timestamp * LEVITATE_SPEED * p.speedMult;
        const lx = Math.sin(t + p.offsetX) * LEVITATE_RANGE * p.rangeMultX;
        const ly = Math.cos(t + p.offsetY) * LEVITATE_RANGE * p.rangeMultY;

        const rect    = el.getBoundingClientRect();
        const centerX = rect.left + rect.width  / 2;
        const centerY = rect.top  + rect.height / 2;
        const dist    = Math.hypot(mouseX - centerX, mouseY - centerY);

        /* Blur: cursor can locally unblur a blurred item; unblurred items stay at 0 */
        let blur = 0;
        if (!unblurredSet.has(i)) {
          const blurT = Math.min(1, Math.max(0, (dist - LIGHT_RADIUS * 0.4) / (LIGHT_RADIUS * 0.9)));
          blur = blurT * baseBlur[i];
        }

        /*
         * Scale:
         * — blurred items lerp toward SCALE_BLURRED as their base
         * — cursor hover raises scale toward SCALE_MAX for all items
         * — cursor effect takes priority over blur-shrink
         */
        const isBlurred    = !unblurredSet.has(i);
        const cursorScaleT = Math.max(0, 1 - dist / SCALE_RADIUS);
        const cursorTarget = SCALE_BASE + (SCALE_MAX - SCALE_BASE) * cursorScaleT;
        const autoTarget   = isBlurred ? SCALE_BLURRED : SCALE_BASE;

        /* blend: cursor hover wins when close, auto-blur scale wins when far */
        const targetScale  = cursorScaleT > 0
          ? cursorTarget
          : autoTarget;

        currentScales[i] = lerp(currentScales[i], targetScale, 0.06);

        el.style.transform = `translate(${lx}rem, ${ly}rem) scale(${currentScales[i]})`;
        el.style.filter    = `blur(${blur.toFixed(2)}rem)`;
      }
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  /* ─── Cursor aura (desktop only) ─── */
  if (!isTouch) {
    const aura = document.createElement('div');
    aura.id = 'blur-cursor-aura';

    Object.assign(aura.style, {
      position:      'fixed',
      width:         `${LIGHT_RADIUS * 2}rem`,
      height:        `${LIGHT_RADIUS * 2}rem`,
      borderRadius:  '50%',
      pointerEvents: 'none',
      zIndex:        '9999',
      background: `radial-gradient(
        circle,
        rgba(255,255,255,0.13) 0%,
        rgba(255,255,255,0.07) 35%,
        rgba(255,255,255,0.02) 60%,
        transparent 75%
      )`,
      filter:     'blur(4rem)',
      transform:  'translate(-50%, -50%)',
      transition: 'opacity 0.25s ease',
      opacity:    '0',
    });

    document.body.appendChild(aura);

    document.addEventListener('mousemove', (e) => {
      aura.style.left    = `${e.clientX}rem`;
      aura.style.top     = `${e.clientY}rem`;
      aura.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      aura.style.opacity = '0';
    });
  }

});
