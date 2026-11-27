// Deal Scout: routes, search, filters and sorting. The deals live in data.js,
// so the site needs no network to show them; each deal links out to its store.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its verdict, evidence and other stores
//   #/about        how every price was checked
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, CHECKED_LABEL, STORES, deals } from './data.js';
import { aboutPage, dealPage, listPage, listRows, missingPage, percentOff, saveAmount } from './views.js';

const app = document.getElementById('app');
const stats = document.getElementById('stats');
const searchInput = document.getElementById('q');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const minDiscountSelect = document.getElementById('mindiscount');
const verdictSelect = document.getElementById('verdict');
const sortSelect = document.getElementById('sort');
const toolbar = document.getElementById('toolbar');

function fillSelect(select, label, values) {
  select.innerHTML = `<option value="">${label}</option>` + values.map((v) => `<option value="${v}">${v}</option>`).join('');
}

fillSelect(categorySelect, 'All categories', CATEGORIES);
fillSelect(storeSelect, 'All stores', STORES);

const state = {
  query: '',
  category: '',
  store: '',
  mindiscount: 0,
  verdict: '',
  sort: 'discount',
};

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.verdict && d.verdict !== state.verdict) return false;
    if (percentOff(d) < state.mindiscount) return false;
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const byDiscount = (a, b) => percentOff(b) - percentOff(a) || saveAmount(b) - saveAmount(a);
  const bySaving = (a, b) => saveAmount(b) - saveAmount(a) || percentOff(b) - percentOff(a);
  const byPriceAsc = (a, b) => a.price - b.price;
  const byPriceDesc = (a, b) => b.price - a.price;
  const byName = (a, b) => a.title.localeCompare(b.title);
  const sorts = {
    discount: byDiscount,
    saving: bySaving,
    'price-asc': byPriceAsc,
    'price-desc': byPriceDesc,
    name: byName,
  };
  shown = [...shown].sort(sorts[state.sort] ?? byDiscount);
  return shown;
}

function updateStats(shown) {
  const filtered =
    state.query !== '' || state.category !== '' || state.store !== '' || state.verdict !== '' || state.mindiscount > 0;
  if (filtered) {
    stats.innerHTML = `<strong>Showing ${shown.length} of ${deals.length} deals</strong> &middot; sorted by ${sortSelect.options[sortSelect.selectedIndex].text.toLowerCase()}`;
  } else {
    stats.innerHTML = `<strong>${deals.length} deals</strong> &middot; ${CATEGORIES.length} categories &middot; ${STORES.length} stores &middot; ${deals.filter((d) => d.verdict === 'new-low').length} new lows &middot; all prices checked ${CHECKED_LABEL}`;
  }
}

function renderList() {
  toolbar.style.display = '';
  const shown = applyFilters();
  app.innerHTML = listPage(shown);
  updateStats(shown);
  document.title = 'Deal Scout — Real Black Friday Deals, Checked Today';
}

function renderDeal(id) {
  const found = deals.find((d) => d.id === id);
  toolbar.style.display = 'none';
  if (!found) {
    app.innerHTML = missingPage();
    document.title = 'Not found | Deal Scout';
    return;
  }
  const similar = deals
    .filter((d) => d.category === found.category && d.id !== found.id)
    .sort((a, b) => percentOff(b) - percentOff(a))
    .slice(0, 4);
  app.innerHTML = dealPage(found, similar);
  stats.innerHTML = '';
  document.title = `${found.title} | Deal Scout`;
}

function renderAbout() {
  toolbar.style.display = 'none';
  app.innerHTML = aboutPage();
  stats.innerHTML = '';
  document.title = 'How we check | Deal Scout';
}

function applyHashParams() {
  const queryIndex = location.hash.indexOf('?');
  if (queryIndex === -1) return;
  const params = new URLSearchParams(location.hash.slice(queryIndex + 1));
  const category = params.get('category');
  const store = params.get('store');
  const mindiscount = params.get('mindiscount');
  const verdict = params.get('verdict');
  const sort = params.get('sort');
  const q = params.get('q');
  if (category !== null && CATEGORIES.includes(category)) {
    state.category = category;
    categorySelect.value = category;
  }
  if (store !== null && STORES.includes(store)) {
    state.store = store;
    storeSelect.value = store;
  }
  if (mindiscount !== null && !Number.isNaN(Number(mindiscount))) {
    state.mindiscount = Number(mindiscount);
    minDiscountSelect.value = String(state.mindiscount);
  }
  if (verdict !== null && ['new-low', 'strong', 'routine'].includes(verdict)) {
    state.verdict = verdict;
    verdictSelect.value = verdict;
  }
  if (sort !== null && ['discount', 'saving', 'price-asc', 'price-desc', 'name'].includes(sort)) {
    state.sort = sort;
    sortSelect.value = sort;
  }
  if (q !== null) {
    state.query = q;
    searchInput.value = q;
  }
}

function render() {
  window.__shotReady = false;
  applyHashParams();
  const match = location.hash.match(/^#\/deal\/([^/?#]+)/);
  if (match) {
    renderDeal(decodeURIComponent(match[1]));
  } else if (location.hash === '#/about') {
    renderAbout();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  requestAnimationFrame(() => {
    window.__shotReady = true;
  });
}

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  if (location.hash === '#/about' || location.hash.startsWith('#/deal/')) {
    location.hash = '#/';
    return;
  }
  renderList();
});
categorySelect.addEventListener('change', () => {
  state.category = categorySelect.value;
  renderList();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  renderList();
});
minDiscountSelect.addEventListener('change', () => {
  state.mindiscount = Number(minDiscountSelect.value);
  renderList();
});
verdictSelect.addEventListener('change', () => {
  state.verdict = verdictSelect.value;
  renderList();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  renderList();
});

window.addEventListener('hashchange', render);
render();
