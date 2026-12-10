// Rentals page code
// Elements:
//   #rentalsDataset  dataset on the Rentals collection (sort: sortOrder ascending)
//   #rentalsRepeater repeater connected to the dataset (image, title, category, description)
//     inside each item: #addBtn (button), #swatches (repeater of small circles, optional)
//   #categoryTags    Selection Tags element (single select) with the categories below
//   #searchInput     text input
//   #emptyState      box shown when nothing matches
//   #basketCount / #basketBadge live in the header (see masterPage.js)
import wixData from 'wix-data';
import wixLocationFrontend from 'wix-location-frontend';
import { toggleItem, hasItem, getBasket } from 'public/basket.js';

const CATEGORIES = ['All', 'Backdrops & Arches', 'Tableware & Chargers', 'Centerpieces & Florals',
  'Linens & Draping', 'Furniture & Seating', 'Lighting & Candles', 'Signage & Props'];

let debounce;

$w.onReady(() => {
  $w('#categoryTags').options = CATEGORIES.map(c => ({ label: c, value: c }));
  $w('#categoryTags').value = ['All'];

  $w('#rentalsRepeater').onItemReady(($item, item) => {
    setAddLabel($item, item._id);
    $item('#addBtn').onClick(() => {
      toggleItem(item);
      setAddLabel($item, item._id);
      updateBadge();
    });
  });

  $w('#categoryTags').onChange(() => {
    // keep it single-select: the newest choice wins
    const v = $w('#categoryTags').value;
    $w('#categoryTags').value = v.length ? [v[v.length - 1]] : ['All'];
    applyFilter();
  });

  $w('#searchInput').onInput(() => {
    clearTimeout(debounce);
    debounce = setTimeout(applyFilter, 250);
  });

  // Deep link: /rentals?category=Linens%20%26%20Draping
  const c = wixLocationFrontend.query.category;
  if (c && CATEGORIES.includes(c)) { $w('#categoryTags').value = [c]; applyFilter(); }
});

function setAddLabel($item, id) {
  const on = hasItem(id);
  $item('#addBtn').label = on ? 'Added ✓' : 'Add to quote';
}

function updateBadge() {
  const n = getBasket().items.length;
  $w('#basketCount').text = String(n);
  if (n) $w('#basketBadge').show(); else $w('#basketBadge').hide();
}

async function applyFilter() {
  const cat = ($w('#categoryTags').value || [])[0] || 'All';
  const q = ($w('#searchInput').value || '').trim();
  let f = wixData.filter();
  if (cat !== 'All') f = f.eq('category', cat);
  if (q) f = f.and(wixData.filter().contains('title', q).or(wixData.filter().contains('description', q)));
  await $w('#rentalsDataset').setFilter(f);
  const count = $w('#rentalsDataset').getTotalCount();
  if (count) $w('#emptyState').collapse(); else $w('#emptyState').expand();
}
