// public/basket.js
// The visitor's quote basket (rental picks + table look), kept for the browser session
// so it survives moving between the Rentals, Style a Table and Quote pages.
import { session } from 'wix-storage-frontend';

const KEY = 'mim-basket';

export function getBasket() {
  try {
    const b = JSON.parse(session.getItem(KEY) || '{}');
    return { items: b.items || [], look: b.look || null };
  } catch (e) {
    return { items: [], look: null };
  }
}

function save(b) {
  session.setItem(KEY, JSON.stringify(b));
  return b;
}

export function hasItem(id) {
  return getBasket().items.some(x => x.id === id);
}

// Adds the item if it is not there, removes it if it is. Returns the new basket.
export function toggleItem(item) {
  const b = getBasket();
  const i = b.items.findIndex(x => x.id === item._id);
  if (i > -1) b.items.splice(i, 1);
  else b.items.push({ id: item._id, title: item.title, category: item.category || '' });
  return save(b);
}

export function removeItem(id) {
  const b = getBasket();
  b.items = b.items.filter(x => x.id !== id);
  return save(b);
}

export function setLook(look) {
  const b = getBasket();
  b.look = look;
  return save(b);
}

export function clearBasket() {
  session.removeItem(KEY);
}
