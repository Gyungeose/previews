// backend/quotes.web.js
// Validates and saves a quote request into the QuoteRequests collection.
// A Wix Automation on "Wix CMS > Item added" (QuoteRequests) emails Mum each new request.
import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';

const clean = (v, max = 500) => String(v == null ? '' : v).trim().slice(0, max);

export const submitQuote = webMethod(Permissions.Anyone, async (q) => {
  const name = clean(q.name, 120);
  const phone = clean(q.phone, 40);
  const email = clean(q.email, 160);
  const eventDate = clean(q.eventDate, 10); // yyyy-mm-dd

  const missing = [];
  if (!name) missing.push('your name');
  if (!phone && !email) missing.push('a phone number or email');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) missing.push('the event date');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push('a valid email');
  if (missing.length) return { ok: false, error: 'Please add ' + missing.join(', ') + '.' };

  const items = Array.isArray(q.items) ? q.items.slice(0, 60).map(i => ({ id: clean(i.id, 60), title: clean(i.title, 120) })) : [];
  const look = q.look && typeof q.look === 'object' ? q.look : null;

  const saved = await wixData.insert('QuoteRequests', {
    title: name,
    phone,
    email,
    eventType: clean(q.eventType, 80),
    eventDate,
    venue: clean(q.venue, 200),
    guestCount: Number(q.guestCount) > 0 ? Math.round(Number(q.guestCount)) : null,
    items: { rentals: items, look },
    palette: look ? [look.linen, look.charger, look.floral].filter(Boolean).join(' / ') : '',
    message: clean(q.message, 3000),
    status: 'New'
  }, { suppressAuth: true });

  return { ok: true, id: saved._id };
});
