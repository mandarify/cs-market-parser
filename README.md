<p id="top"></p>

<h1 align="center"><strong>COUNTER&nbsp;STRIKE MARKET&nbsp;PARSER</strong></h1>

<h5 align="center">
   <a href="https://mandarify.org/" target="_blank">
      <strong>🧡 MANDARIFY 🧡</strong>
   </a>
</h5>

<p align="center">
   <a href="#ru-t"><img src="https://img.shields.io/badge/Language-Русский-green?style=flat-square"></img></a>
   <a href="#ru-t-5"><img src="https://img.shields.io/badge/License-P%E2%80%93Noncommercial%E2%80%931.0.0-blue.svg?style=flat-square"></img></a>
   <a href="https://github.com/mandarify/cs-market-parser" target="_blank"><img src="https://img.shields.io/github/forks/mandarify/cs-market-parser?style=flat-square&color=white"></img></a>
   <a href="https://www.npmjs.com/package/cs-market-parser" target="_blank"><img src="https://img.shields.io/npm/v/cs-market-parser?style=flat-square&color=white"></img></a>
   <a href="https://www.npmjs.com/package/cs-market-parser" target="_blank"><img src="https://img.shields.io/npm/dt/cs-market-parser?style=flat-square&color=white"></img></a>
</p>

<p align="center">
   <a href="https://buymeacoffee.com/mandarify" target="_blank"><img src="https://img.shields.io/badge/Buy%20Me%20Coffee-yellow?style=for-the-badge"></img></a>
</p>

<!-- 
npm: https://img.shields.io/npm/v/<package> — версия npm
downloads: https://img.shields.io/npm/dt/<package> — скачивания
license: https://img.shields.io/npm/l/<package> — лицензия

GitHub:
stars: https://img.shields.io/github/stars/<user>/<repo>
forks: https://img.shields.io/github/forks/<user>/<repo>
issues: https://img.shields.io/github/issues/<user>/<repo> 
-->

<!-- ==================================================================================== -->

<p align="center">
  <img src="./assets/images/example.jpg" alt="Logo" width="80%"/>
</p>

<!-- ==================================================================================== -->

<h2 id="ru-t"><strong>RU · СОДЕРЖАНИЕ</strong></h2>

[**ОПИСАНИЕ**](#ru-t-1)

[**БЫСТРЫЙ СТАРТ**](#ru-t-2)
- [**01 · Установка**](#ru-t-2-0-1)  
- [**02 · Использование**](#ru-t-2-0-2)  

[**API**](#ru-t-3)
- [**ОБОЗНАЧЕНИЯ**](#ru-t-3-1)
- [**МОДУЛИ**](#ru-t-3-2)
   - ⚡ [**MarketParser**](#ru-t-3-2-1)
- [**ИНТЕРФЕЙСЫ**](#ru-t-3-3)
   - ⭐ [**IMarketParser**](#ru-t-3-3-1)
- [**ТИПЫ**](#ru-t-3-4)
   - 🔹[**TPagination**](#ru-t-3-4-1)
   - 🔹[**TFullPagination**](#ru-t-3-4-2)
   - 🔹[**TMarketLanguage**](#ru-t-3-4-3)
   - 🔹[**TMarketQueryParams**](#ru-t-3-4-4)
   - 🔹[**TMarketSearchParamsCS2**](#ru-t-3-4-5)
   - 🔹[**TMarketItem**](#ru-t-3-4-6)
   - 🔹[**TNext**](#ru-t-3-4-7)

[**ПРИМЕРЫ**](#ru-t-4)
- [**00 · Алгоритм парсинга.**](#ru-t-4-0-0)  
- [**01 · Парсинг всех предметов Counter Strike (по умолчанию).**](#ru-t-4-0-1)  
- [**02 · Парсинг всех контейнеров на немецком языке.**](#ru-t-4-0-2)  

[**📄 ЛИЦЕНЗИЯ**](#ru-t-5)

<!-- ==================================================================================== -->

<h2 align="center" id="ru-t-1"><strong>ОПИСАНИЕ</strong></h2>

> &nbsp;  
> **Counter Strike Market Parser** — это программный модуль, который позволяет парсить данные предметов Counter Strike с торговой площадки [Steam Market][market].  
> &nbsp;  

<h4 id="ru-t-1-0-1"><strong>Возможности</strong></h4>

- **Данные** – получить данные Counter Strike предметов с [Steam Market][market] в формате JSON.
- **Фильтрация** – возможность использовать фильтр для формирования запроса.
- **Сортировка** – возможность использовать сортировку для формирования запроса.  
- **Язык** – возможность выбрать конкретный язык для названий предметов.
- **Cookies** – возможность смены авторизационных cookies (при смене VPN).

<!-- ==================================================================================== -->

<h2 align="center" id="ru-t-2"><strong>БЫСТРЫЙ СТАРТ</strong></h2>

<h4 id="ru-t-2-0-1"><strong>01 · Установка</strong></h4>

**npm**
```bash
npm install cs-market-parser
```
**yarn**
```bash
yarn add cs-market-parser
```

<h4 id="ru-t-2-0-2"><strong>02 · Использование</strong></h4>

```ts
import MarketParser from "cs-market-parser";

async function main() {
   const mp = new MarketParser();
   await mp.init();
   const res = await mp.next();
   console.log(res);
}

main();
```

<!-- ==================================================================================== -->

<h2 align="center" id="ru-t-3"><strong>🛠️ API 🛠️</strong></h2>

<h3 id="ru-t-3-1"><strong>ОБОЗНАЧЕНИЯ</strong></h3>

**`*`** *— обязательный параметр.*  
**`?`** *— необязательный параметр.*  
**`+`** *— значение по умолчанию*  

<hr>

<!-- ==================================================================================== -->

<h3 id="ru-t-3-2"><strong>МОДУЛИ</strong></h3>

> &nbsp;  
> ⚡ [**MarketParser**](#ru-t-3-2-1) *— модуль для парсинга торговой площадки steamcommunity.*  
> &nbsp;  

<!-- ==================================================================================== -->

<h4 id="ru-t-3-2-1"><strong>🟠 MarketParser</strong></h4>

*— модуль для парсинга торговой площадки steamcommunity.*


```ts
import MarketParser from "cs-market-parser";
// Создание объекта MarketParser
const mp = new MarketParser();
```

<h5 id="ru-t-3-2-1-1"><strong>➡️ Интерфейс</strong></h5>

- [**IMarketParser**](#ru-t-3-3-1)

<h5 id="ru-t-3-2-1-1"><strong>➡️ Методы</strong></h5>

- [**init**](#ru-t-3-3-1-1) – инициализация объекта.
- [**next**](#ru-t-3-3-1-2) – получить следующий набор данных.
- [**updateHeaders**](#ru-t-3-3-1-3) – обновить cookies и headers (при смене IP/VPN).
- [**getItems**](#ru-t-3-3-1-4) – получить все обработанные предметы.
- [**getPagination**](#ru-t-3-3-1-5) – получить актуальные данные пагинации.

<hr>

<!-- ==================================================================================== -->

<h3 id="ru-t-3-3"><strong>ИНТЕРФЕЙСЫ</strong></h3>

> &nbsp;  
> ⭐ [**IMarketParser**](#ru-t-3-3-1) *— интерфейс модуля [MarketParser](#ru-t-3-2-1).*  
> &nbsp;  

<!-- ==================================================================================== -->

<h4 id="ru-t-3-3-1"><strong>🟡 IMarketParser</strong></h4>

*— интерфейс модуля MarketParser.*

```ts
async init: (params?, pagination?, language?) => Promise<0 | 1>;
async next: () => Promise<TNext>;
async updateHeaders: () => Promise<0 | 1>;
getItems: () => TMarketItem[];
getPagination: () => TFullPagination;
```


<h5 id="ru-t-3-3-1-1"><strong>👉 init</strong></h5>

Вызов: `await init(params?, pagination?, language?)`

Параметры:
- **params?** : ([TMarketQueryParams](#ru-t-3-4-4) & [TMarketSearchParamsCS2](#ru-t-3-4-5)) – настройки сортировки и фильтрации.
- **pagination?** : [TPagination](#ru-t-3-4-1) – настройки пагинации.
- **language?** : [TMarketLanguage](#ru-t-3-4-3) – выбор языка.

Результат: 
- `1` – инициализация прошла успешно.
- `0` – не получилось выполнить инициализацию.


<h5 id="ru-t-3-3-1-2"><strong>👉 next</strong></h5>

Вызов: `await next()`

Результат: [`TNext`](#ru-t-3-4-7) – статус и результат запроса.


<h5 id="ru-t-3-3-1-3"><strong>👉 updateHeaders</strong></h5>

Вызов: `await updateHeaders()`

Результат: 
- `1` – cookies и headers успешно обновлены.
- `0` – не получилось обновить cookies и headers.


<h5 id="ru-t-3-3-1-4"><strong>👉 getItems</strong></h5>

Вызов: `getItems()`

Результат: [TMarketItem[]](#ru-t-3-4-6) – массив предметов.


<h5 id="ru-t-3-3-1-5"><strong>👉 getPagination</strong></h5>

Вызов: `getPagination()`

Результат: [TFullPagination](#ru-t-3-4-2) – данные пагинации.

<hr>


<!-- ==================================================================================== -->

<h3 id="ru-t-3-4"><strong>ТИПЫ</strong></h3>

> &nbsp;  
> 🔹[**TPagination**](#ru-t-3-4-1) *— параметры пагинации.*  
> 🔹[**TFullPagination**](#ru-t-3-4-2) *— комплексные данные пагинации.*  
> 🔹[**TMarketLanguage**](#ru-t-3-4-3) *— язык названия предметов.*  
> 🔹[**TMarketQueryParams**](#ru-t-3-4-4) *— параметры для поискового запроса и сортировки.*  
> 🔹[**TMarketSearchParamsCS2**](#ru-t-3-4-5) *— параметры фильтрации предметов.*  
> 🔹[**TMarketItem**](#ru-t-3-4-6) *— обработанный набор данных предмета с торговой площадки.*  
> 🔹[**TNext**](#ru-t-3-4-7) *— результат выполнения запроса на вытягивания данных о предметах.*  
> &nbsp;  

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-1"><strong>🔹TPagination</strong></h4>

*— параметры пагинации.*

```ts
start: number // смещение предметов (количество предметов для пропуска).
count: number // количество получаемых предметов с 1-го запроса (статично 10).
```

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-2"><strong>🔹TFullPagination</strong></h4>

*— комплексные параметры для пагинации.*

```ts
start: number // смещение предметов (количество предметов для пропуска).
count: number // количество получаемых предметов с 1-го запроса (статично 10).
total: number // общее количество предметов.
```

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-3"><strong>🔹TMarketLanguage</strong></h4>

*— язык названия предметов (поддерживаются только значения из Steam API).*

| Value | Default | Language |
|:------|:-------:|:---------|
| `english`      | **`+`** | Английский язык. |
| `schinese`     |          | Упрощенный китайский язык. |
| `tchinese`     |          | Традиционный китайский язык. |
| `japanese`     |          | Японский язык. |
| `koreana`      |          | Корейский язык. |
| `thai`         |          | Тайский язык. |
| `bulgarian`    |          | Болгарский язык. |
| `czech`        |          | Чешский язык. |
| `danish`       |          | Датский язык. |
| `german`       |          | Немецкий язык. |
| `spanish`      |          | Испанский язык (Испания). |
| `latam`        |          | Испанский язык (Латинская Америка). |
| `greek`        |          | Греческий язык. |
| `french`       |          | Французский язык. |
| `italian`      |          | Итальянский язык. |
| `indonesian`   |          | Индонезийский язык. |
| `hungarian`    |          | Венгерский язык. |
| `dutch`        |          | Нидерландский язык. |
| `norwegian`    |          | Норвежский язык. |
| `polish`       |          | Польский язык. |
| `portuguese`   |          | Португальский язык (Португалия). |
| `brazilian`    |          | Португальский язык (Бразилия). |
| `romanian`     |          | Румынский язык. |
| `russian`      |          | Русский язык. |
| `finnish`      |          | Финский язык. |
| `swedish`      |          | Шведский язык. |
| `turkish`      |          | Турецкий язык. |
| `vietnamese`   |          | Вьетнамский язык. |
| `ukrainian`    |          | Украинский язык. |

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-4"><strong>🔹TMarketQueryParams</strong></h4>

*— общие параметры поиска для торговой площадки.*

```ts
query?: // поисковый запрос.
search_descriptions?: // учитывать ли при поиске совпадения в описание предметов.
sort_column?: // параметр сортировки предметов.
sort_dir?: // направление сортировки
```

| Property | X | Type | Default | Description |
|:---------|:-:|:-----|:-------:|:------------|
| **`query`**                 | **`?`** | `string`    | **""** | Произвольная строка поиска.  |
| **`search_descriptions`**   | **`?`** | 1           |         | Учитывать совпадения **`query`** в описании предметов.   |
|                             |         | 0           | **`+`** | Не учитывать совпадения в описании предметов (только в названии).  |
| **`sort_column`**           | **`?`** | "default"   | **`+`** | Без сортировки.  |
|                             |         | "popular"   |         | Сортировка по популярности.  |
|                             |         | "name"      |         | Сортировка по имени.   |
|                             |         | "price"     |         | Сортировка по цене. |
|                             |         | "quantity"  |         | Сортировка по количеству. |
| **`sort_dir`**              | **`?`** | "asc"       | **`+`** | Направление по возрастанию.  |
|                             |         | "desc"      |         | Направление по убыванию.  |

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-5"><strong>🔹TMarketSearchParamsCS2</strong></h4>

*— параметры фильтрации предметов.*

```ts
"category_730_ItemSet[]"?:          "any" | string //
"category_730_ProPlayer[]"?:        "any" | string //
"category_730_StickerCapsule[]"?:   "any" | string //
"category_730_Tournament[]"?:       "any" | string //
"category_730_TournamentTeam[]"?:   "any" | string //
"category_730_Type[]"?:             "any" | string //
"category_730_Weapon[]"?:           "any" | string //
```

> **`any`** – *значение по умолчанию (нет фильтрации).*  
> **`string`** *– аргументы фильтрации (поддерживаются только значения из Steam API).  

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-6"><strong>🔹TMarketItem</strong></h4>

*— обработанный набор данных предмета с торговой площадки.*

```ts
fullname:   string | null // полное название предмета на выбраном языке.
hashname:   string | null // оригинальное название предмета (используется для поиска). 
price:      number | null // цена в целочисельном формате (умноженная на 100).
fprice:     string | null // отформатированная цена с символом валюты доллара.
quantity:   number | null // количество предметов на торговой площадке.
img:        string | null // хэш имя файла изображения для загрузки с steam cdn.
type:       string | null // тип предмета.
```

<h5 id="ru-t-3-4-6-1"><strong>🍀 Пример: <code>TMarketItem</code></strong></h5>

```ts
{
   fullname: 'Галерейный кейс',
   hashname: 'Gallery Case',
   price: 147,
   fprice: '$1.47',
   quantity: 125555,
   img: 'i0CoZ81Ui0m-9KwlBY1L_...',
   type: 'Контейнер, базового класса'
}
```

<!-- ==================================================================================== -->

<h4 id="ru-t-3-4-7"><strong>🔹TNext</strong></h4>

*— результат выполнения запроса на вытягивания данных о предметах.*

```ts
status:        // статус выполнения запроса.
pagination?:   // данные пагинации.
items?:        // массив обработанных предметов.
```

| Property | X | Type | Description |
|:---------|:-:|:-----|:------------|
| **`status`**           | **`*`** | 1      | Запрос прошел успешно. |
|                        |         | 0      | Запрос прошел НЕУСПЕШНО (без результатов). |
| **`pagination`**       | **`?`** | [TFullPagination](#ru-t-3-4-2) | Данные пагинации. |
| **`items`**            | **`?`** | [TMarketItem[]](#ru-t-3-4-6) | Массов обработанных данных предметов. |

<h5 id="ru-t-3-4-7-1"><strong>🍀 Пример: <code>status: 0</code></strong></h5>

```ts
{
   status: 0
}
```

<h5 id="ru-t-3-4-7-2"><strong>🍀 Пример: <code>status: 1</code></strong></h5>

```ts
{
   status: 1,
   pagination: { total: 24530, start: 10, count: 10 },
   items: TMarketItem[]
}
```

<!-- ==================================================================================== -->

<h2 align="center" id="ru-t-4"><strong>ПРИМЕРЫ</strong></h2>

> &nbsp;  
> [**00 · Алгоритм парсинга.**](#ru-t-4-0-0)  
> [**01 · Парсинг всех предметов Counter Strike (по умолчанию).**](#ru-t-4-0-1)  
> [**02 · Парсинг всех контейнеров на немецком языке.**](#ru-t-4-0-2)  
> &nbsp; 

<!-- ==================================================================================== -->

<h4 id="ru-t-4-0-0"><strong>00 · Алгоритм парсинга.</strong></h4>

Для отработки алгоритма парсинга необходимо настроить параметры (`params`, `pagination`, `language`), либо использовать функционал по умолчанию без настройки параметров.

```ts
import MarketParser from "cs-market-parser";
import fs from "fs";
import type {
   TPagination,
   TMarketLanguage,
   TMarketQueryParams,
   TMarketSearchParamsCS2
} from "cs-market-parser";

const params: TMarketQueryParams & TMarketSearchParamsCS2 = {...};
const pagination: TPagination = {...};
const language: TMarketLanguage = "...";

async function main() {

   const mp = new MarketParser();
   const isInit = await mp.init(params, pagination, language);
   if (!isInit) return;

   let start: number = 0;
   let total: number = 0;

   do {
      const res = await mp.next();
      if (!res.status) {
         /* Сменить VPN и продолжить парсинг. */
         continue;
      }
      start = res.pagination?.start ?? start;
      total = res.pagination?.total ?? total;
      console.log(`Start: ${start}\nTotal: ${total}`);
      await sleep(5000);

   } while (start < total);

   const items = JSON.stringify(mp.getItems(), null, 2);
   await fs.promises.writeFile('./items.json', items);

}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

main();
```

<!-- ==================================================================================== -->

<h4 id="ru-t-4-0-1"><strong>01 · Парсинг всех предметов Counter Strike (по умолчанию).</strong></h4>

```ts
import MarketParser from "cs-market-parser";
// ...import 

async function main() {

   const mp = new MarketParser();
   const isInit = await mp.init();
   if (!isInit) return;

   // ...

   const items = JSON.stringify(mp.getItems(), null, 2);
   await fs.promises.writeFile('./items.json', items);
}

// ...

main();

```

<!-- ==================================================================================== -->

<h4 id="ru-t-4-0-2"><strong>02 · Парсинг всех контейнеров на немецком языке.</strong></h4>

```ts
import MarketParser from "cs-market-parser";
// ...import 

const params: TMarketQueryParams & TMarketSearchParamsCS2 = {
   "category_730_Type[]": "tag_CSGO_Type_WeaponCase",
   sort_column: "popular",
   sort_dir: "desc"
};
const pagination: TPagination = { start: 0, count: 10 };
const language: TMarketLanguage = "german";

async function main() {

   const mp = new MarketParser();
   const isInit = await mp.init(params, pagination, language);
   if (!isInit) return;

   // ...

   const items = JSON.stringify(mp.getItems(), null, 2);
   await fs.promises.writeFile('./items.json', items);
}

// ...

main();

```

<h5 id="ru-t-4-0-2-1"><strong>📝 items.json</strong></h5>

```json
[
   {
      "fullname": "Waffenkiste „Kilowatt“",
      "hashname": "Kilowatt Case",
      "price": 52,
      "fprice": "$0.52",
      "quantity": 469764,
      "img": "i0CoZ81Ui0m-...",
      "type": "Behälter (Standardqualität)"
   },
   ...
   {
      "fullname": "Souvenirpaket: DreamHack 2014– Overpass",
      "hashname": "DreamHack 2014 Overpass Souvenir Package",
      "price": 209167,
      "fprice": "$2,091.67",
      "quantity": 2,
      "img": "i0CoZ81Ui0m-...",
      "type": "Behälter (Standardqualität)"
   }
]
```

<!-- ==================================================================================== -->

<h2 align="center" id="ru-t-5"><strong>ЛИЦЕНЗИЯ</strong></h2>

**Этот пакет лицензирован под [PolyForm Noncommercial License 1.0.0][licenses].**

✅ **Бесплатно** для личного, образовательного, исследовательского и некоммерческого использования.
⚠️ **Коммерческое использование** требует отдельного соглашения с автором.

**Для получения коммерческой лицензии, пожалуйста, свяжитесь с нами по адресу: [mandarify@gmail.com][mail].**

<!-- ==================================================================================== -->

&nbsp;  
&nbsp;  

<p align="center">
   <a href="#top"><img src="https://img.shields.io/badge/Навверх-green?style=for-the-badge"></img></a>
</p>

<!-- ==================================================================================== -->

[market]: https://steamcommunity.com/market/ "Steamcommunity Market"
[coffe]: https://buymeacoffee.com/mandarify "Buy me a coffee"
[licenses]: https://polyformproject.org/licenses/noncommercial/1.0.0/ "PolyForm Noncommercial License"
[mail]: mailto:mandarify@gmail.com