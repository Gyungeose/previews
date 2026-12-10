// Home page code
// Elements:
//   #tableStyler  Embed code element holding embeds/table-styler.html
//   #lookToast    small text/box shown after a look is saved (hidden on load)
//   #servicesRepeater repeater on the Services collection, with #planBtn in each item
import wixLocationFrontend from 'wix-location-frontend';
import { setLook } from 'public/basket.js';

$w.onReady(() => {
  // The styler iframe posts { type: 'mim-look', look: {...} } when the visitor sends a look.
  $w('#tableStyler').onMessage((event) => {
    const msg = event.data;
    if (!msg || msg.type !== 'mim-look') return;
    setLook(msg.look);
    $w('#lookToast').show('fade', { duration: 200 });
    setTimeout(() => $w('#lookToast').hide('fade', { duration: 200 }), 3500);
  });

  // "Plan this event" opens the quote page with the event type filled in.
  $w('#servicesRepeater').onItemReady(($item, item) => {
    $item('#planBtn').onClick(() => {
      wixLocationFrontend.to('/quote?event=' + encodeURIComponent(item.title));
    });
  });
});
