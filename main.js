const SHOPS = {
  ozon: 'Ozon',
  wb: 'Wildberries',
  ym: 'Яндекс Маркет',
};

const list = document.querySelector('#wishlist');
const meta = document.querySelector('#meta');
const status = document.querySelector('#status');
const template = document.querySelector('#card-template');

const formatPrice = (value, currency) =>
  new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);

// "2026-12-08" is parsed by hand so the date does not shift in other time zones
const formatDate = (value) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(year, month - 1, day));
};

const plural = (count, [one, few, many]) => {
  const tens = count % 100;
  const ones = count % 10;
  if (ones === 1 && tens !== 11) return one;
  if (ones >= 2 && ones <= 4 && (tens < 12 || tens > 14)) return few;
  return many;
};

function createCard(item) {
  const card = template.content.firstElementChild.cloneNode(true);
  const pick = (selector) => card.querySelector(selector);
  const setText = (selector, text) => {
    const element = pick(selector);
    if (text) {
      element.textContent = text;
    } else {
      element.remove();
    }
    return element;
  };

  const link = pick('.card__link');
  link.href = item.url;
  link.title = item.title;
  pick('.card__img').src = item.image;
  pick('.card__img').alt = item.title;

  setText('.card__shop', SHOPS[item.shop]).dataset.shop = item.shop;
  setText('.card__title', item.title);
  setText('.card__meta', [item.brand, item.variant].filter(Boolean).join(' · '));

  if (item.price) {
    setText('.card__price-now', formatPrice(item.price, item.currency));
    setText('.card__price-old', item.oldPrice ? formatPrice(item.oldPrice, item.currency) : '');
    setText('.card__price-note', item.priceNote || '');
  } else {
    pick('.card__price').remove();
  }

  if (item.inStock === false) {
    pick('.card__badge').hidden = false;
    card.dataset.outOfStock = '';
  }

  return card;
}

function showStatus(text) {
  status.textContent = text;
  status.hidden = false;
}

async function render() {
  try {
    const response = await fetch('wishlist.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { updatedAt, items } = await response.json();

    const cards = document.createDocumentFragment();
    items.forEach((item) => cards.append(createCard(item)));
    list.append(cards);

    meta.textContent = `${items.length} ${plural(items.length, ['вещь', 'вещи', 'вещей'])} · цены на ${formatDate(updatedAt)}`;
    meta.hidden = false;
    if (!items.length) showStatus('Пока пусто');
  } catch (error) {
    showStatus('Не получилось загрузить список. Попробуй обновить страницу.');
    console.error(error);
  }
}

render();
