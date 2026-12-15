// Load before styles and cloud scripts so navigation starts in the saved color scheme.
(() => {
  'use strict';
  const key = 'kma_theme_mode_v1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = new Map();
  function saved() {
    try { return localStorage.getItem(key) === 'dark'; }
    catch { return false; }
  }
  const requested = new URLSearchParams(location.search).get('theme');
  let dark = requested === 'dark' || (requested !== 'light' && saved());

  function render() {
    const root = document.documentElement;
    root.style.colorScheme = dark ? 'dark' : 'light';
    root.style.backgroundColor = dark ? '#0d1524' : '#f8f5ee';
    document.body?.classList.toggle('dark-mode', dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#0d1524' : '#9d111e';
    for (const refresh of controls.values()) refresh(dark);
  }

  // The public login gate and both signed-in views share the same radial reveal.
  function revealTheme(button, apply) {
    if (!button || reduced.matches || !document.startViewTransition) return apply();
    const rect=button.getBoundingClientRect();
    const x=rect.x + rect.width/2, y=rect.y + rect.height/2;
    const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    const transition=document.startViewTransition(apply);
    transition.ready.then(()=>{
      document.documentElement.animate(
        {clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${radius}px at ${x}px ${y}px)`]},
        {pseudoElement:'::view-transition-new(root)',duration:760,easing:'cubic-bezier(.32,.68,.25,1)'}
      );
    }).catch(()=>{}); // A second click can supersede the previous transition.
  }

  function toggle(event) {
    dark = !dark;
    // Save synchronously, even when navigation starts before the reveal finishes.
    try { localStorage.setItem(key, dark ? 'dark' : 'light'); } catch { /* In-memory only. */ }
    const url = new URL(location.href);
    if (url.searchParams.has('theme')) {
      url.searchParams.delete('theme');
      history.replaceState(history.state, '', url);
    }
    revealTheme(event?.currentTarget, render);
  }

  function bind(button, refresh) {
    if (!button) return;
    controls.set(button, refresh);
    refresh(dark);
    button.addEventListener('click', toggle);
  }

  function restore() {
    dark = saved();
    render();
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  window.KMA_THEME = { render, bind, toggle };
  render();
})();
