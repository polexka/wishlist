# Вишлист

Личная страница-вишлист с Ozon, Wildberries и Яндекс Маркета: <https://polexka.github.io/wishlist/>

Чистый HTML/CSS/JS без сборки и зависимостей: `main.js` читает `wishlist.json`, картинки лежат в `images/`.

Добавить вещь: дописать объект в `wishlist.json`, положить картинку в `images/` и запушить — GitHub Pages обновится сам.

Поля объекта: `id`, `shop` (`ozon` | `wb` | `ym`), `url`, `title`, `image`; опционально `brand`, `variant`, `price`, `oldPrice`, `priceNote`, `currency`, `inStock` (по умолчанию `true`).
