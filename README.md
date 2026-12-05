# Product Fest Clone

1:1 клон сайта [product-fest.ru](https://product-fest.ru/)

## Структура

```
public/                          — все файлы сайта
  index.html                     — главная страница
  rules.html                     — правила участия
  expert.html                    — страница экспертов
  yastatic.net/                  — JS-модули, CSS, шрифты (YS Text, YS Display)
  avatars.mds.yandex.net/        — все изображения (orig, width_*, lqip)
  api-maps.yandex.ru/            — Яндекс Карты API
server.mjs                       — статический сервер (Node.js, без зависимостей)
build.mjs                        — сборка → dist/
package.json
```

## Запуск

```bash
npm start          # сервер на http://localhost:3000
npm run build      # копирование в dist/
npm run preview    # сервер из dist/
```

## Стек

- **wget** — зеркалирование сайта со всеми ассетами (307+ файлов, 32MB)
- **Playwright** — верификация клона (скриншот-сравнение с оригиналом)
- **Node.js** — статический сервер без внешних зависимостей

## Точность клона

| Страница  | Desktop | Mobile |
|-----------|---------|--------|
| index     | 95%     | 83%    |
| rules     | 100%    | 100%   |
| expert    | 96%     | 78%    |

## Страницы

- `/` — главная (Product:Fest — точка сборки продуктового опыта)
- `/rules.html` — правила участия
- `/expert.html` — эксперты
