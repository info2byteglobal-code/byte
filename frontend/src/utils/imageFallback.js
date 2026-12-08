/** onError handler for <img>: swaps a broken remote image for a branded placeholder. */
export const handleImgError = (e, label = 'Byte Global') => {
  e.target.onerror = null;
  e.target.src = `https://placehold.co/1200x800/0D1321/FFFFFF?text=${encodeURIComponent(label)}`;
};

export default handleImgError;
