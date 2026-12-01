/* ==========================================================================
   MADURAI BOOK EXPO — CINEMATIC CHOREOGRAPHY ENGINE
   Handles staggered editorial reveals, masked clips, and golden dust motes.
   ========================================================================== */

window.BillboardAnimator = (() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealScene(sceneEl) {
    if (!sceneEl) return;
    sceneEl.classList.remove('is-revealed');

    const targets = sceneEl.querySelectorAll('.anim-up, .anim-mask, .anim-mask-block, .anim-clip');
    targets.forEach((el) => {
      const delay = prefersReducedMotion ? 0 : Number(el.dataset.delay || 0);
      el.style.transitionDelay = `${delay}ms`;
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        sceneEl.classList.add('is-revealed');
      });
    });
  }

  function resetScene(sceneEl) {
    if (!sceneEl) return;
    sceneEl.classList.remove('is-revealed');
  }

  function spawnDust(containerId, count = 24) {
    const container = document.getElementById(containerId);
    if (!container || prefersReducedMotion) return;

    container.innerHTML = '';
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const mote = document.createElement('span');
      mote.className = 'dust-mote';
      mote.style.left = `${(Math.random() * 92 + 4).toFixed(1)}%`;
      mote.style.top = `${(Math.random() * 82 + 10).toFixed(1)}%`;
      mote.style.setProperty('--dur', `${(7 + Math.random() * 7).toFixed(2)}s`);
      mote.style.setProperty('--delay', `${(-Math.random() * 9).toFixed(2)}s`);
      frag.appendChild(mote);
    }
    container.appendChild(frag);
  }

  return {
    revealScene,
    resetScene,
    spawnDust,
    prefersReducedMotion
  };
})();
