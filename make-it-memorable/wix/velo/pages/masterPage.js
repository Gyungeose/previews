// masterPage.js (runs on every page)
// Keeps the "Get a quote" button's count badge in step with the basket.
// Header elements: #basketCount (text inside a small circle), #basketBadge (the circle container).
import { getBasket } from 'public/basket.js';

export function refreshBadge() {
  const n = getBasket().items.length;
  $w('#basketCount').text = String(n);
  if (n) $w('#basketBadge').show('fade', { duration: 150 });
  else $w('#basketBadge').hide();
}

$w.onReady(() => {
  refreshBadge();
});
