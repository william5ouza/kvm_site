// Areas page: scroll to #area-<county> on load (e.g. areas.html#area-dublin).
window.addEventListener('load', () => {
  if (!location.hash) return;
  const el = document.querySelector(location.hash);
  if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
});
