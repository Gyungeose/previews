// Quote page code
// Elements:
//   inputs: #nameInput, #phoneInput, #emailInput, #eventTypeDropdown, #eventDatePicker,
//           #guestsInput, #venueInput, #messageBox
//   #pickedRepeater  repeater listing basket items: #pickedTitle (text), #removeBtn (button)
//   #noPicks         text shown when the basket is empty
//   #lookText        text describing the saved table look (collapsed when none)
//   #submitBtn, #errorText (hidden), #formBox (container), #thanksBox (hidden container), #thanksTitle
import wixLocationFrontend from 'wix-location-frontend';
import { getBasket, removeItem, clearBasket } from 'public/basket.js';
import { submitQuote } from 'backend/quotes.web';

const EVENT_TYPES = ['Weddings', 'Bridal & Baby Showers', 'Birthdays & Milestones', 'Corporate & Galas',
  'Anniversaries & Vow Renewals', 'Picnics & Intimate Setups', 'Something else'];

$w.onReady(() => {
  $w('#eventTypeDropdown').options = EVENT_TYPES.map(t => ({ label: t, value: t }));
  const pre = wixLocationFrontend.query.event;
  if (pre && EVENT_TYPES.includes(pre)) $w('#eventTypeDropdown').value = pre;

  $w('#pickedRepeater').onItemReady(($item, item) => {
    $item('#pickedTitle').text = item.title;
    $item('#removeBtn').onClick(() => { removeItem(item._id); renderPicks(); });
  });
  renderPicks();

  $w('#submitBtn').onClick(send);
});

function renderPicks() {
  const b = getBasket();
  $w('#pickedRepeater').data = b.items.map(i => ({ _id: i.id, title: i.title }));
  if (b.items.length) { $w('#pickedRepeater').expand(); $w('#noPicks').collapse(); }
  else { $w('#pickedRepeater').collapse(); $w('#noPicks').expand(); }
  if (b.look) {
    $w('#lookText').text = `Table look: ${b.look.linen} linen, ${b.look.charger} chargers, ${b.look.floral} florals`;
    $w('#lookText').expand();
  } else {
    $w('#lookText').collapse();
  }
}

function toISODate(d) {
  if (!d) return '';
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

async function send() {
  $w('#errorText').hide();
  $w('#submitBtn').disable();
  $w('#submitBtn').label = 'Sending…';
  const b = getBasket();
  try {
    const res = await submitQuote({
      name: $w('#nameInput').value,
      phone: $w('#phoneInput').value,
      email: $w('#emailInput').value,
      eventType: $w('#eventTypeDropdown').value,
      eventDate: toISODate($w('#eventDatePicker').value),
      guestCount: $w('#guestsInput').value,
      venue: $w('#venueInput').value,
      message: $w('#messageBox').value,
      items: b.items,
      look: b.look
    });
    if (!res.ok) throw new Error(res.error);
    clearBasket();
    const first = ($w('#nameInput').value || '').trim().split(' ')[0];
    $w('#thanksTitle').text = first ? `Thank you, ${first}` : 'Thank you';
    $w('#formBox').collapse();
    $w('#thanksBox').expand();
  } catch (e) {
    $w('#errorText').text = e.message || 'Something went wrong. Please try again or message us on WhatsApp.';
    $w('#errorText').show();
    $w('#submitBtn').enable();
    $w('#submitBtn').label = 'Send my quote request';
  }
}
