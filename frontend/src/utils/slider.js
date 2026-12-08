/**
 * Scroll a snap carousel by whole cards (width measured from the real DOM,
 * so it stays aligned on phones, tablets and desktops).
 */
export function scrollByCard(track, dir) {
  if (!track || !track.firstElementChild) return;
  const cs = getComputedStyle(track);
  const gap = parseFloat(cs.columnGap || cs.gap) || 0;
  const step = track.firstElementChild.getBoundingClientRect().width + gap;
  const perView = Math.max(1, Math.floor((track.clientWidth + gap) / step + 0.05));
  const max = track.scrollWidth - track.clientWidth;
  const next = track.scrollLeft + (dir === 'next' ? 1 : -1) * step * perView;
  const snapped = Math.round(next / step) * step;
  track.scrollTo({ left: Math.max(0, Math.min(max, snapped)), behavior: 'smooth' });
}
