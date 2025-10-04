
<hr>

<h2 align="center"><strong>COUNTER STRIKE MARKET PARSER</strong></h2>

<h5 align="center">
   <a href="https://github.com/mandarify">
      <strong>= MANDARIFY =</strong>
   </a>
</h5>

<p align="center">
   <a href="#ru--содержание"><img src="https://img.shields.io/badge/Language-Русский-green"></img></a>
   <a href="#лицензия"><img src="https://img.shields.io/badge/License-XX.XX.XX-blue.svg"></img></a>
   <a href="https://mandarify.org/"><img src="https://img.shields.io/badge/Website-mandarify.org-orange"></img></a>
   <a href="https://buymeacoffee.com/mandarify"><img src="https://img.shields.io/badge/BuyMeCoffee-MANDARIFE-red?logo=buymeacoffee"></img></a>
</p>

<hr>

## **RU · СОДЕРЖАНИЕ**
- [**Описание**](#описание)
- [**Быстрый старт**](#быстрый-старт)
- [**API**](#api)
    - [**Модули**](#модули)
       - [**`MarketParser`**](#marketparser)
    - [**Интерфейсы**](#интерфейсы)
    - [**Типы**](#типы)
- [**Примеры**](#примеры)
- [**Лицензия**](#лицензия)

<hr>

## **ОПИСАНИЕ**

> **Market Parser** 
> — это программный модуль, который позволяет парсить данные предметов Counter Strike с торговой площадки [Steam Market][market].

#### **Возможности** 
- **Язык** — выбор языка названий предметов.
- **Фильтрация** — настройка критериев поиска, от которой зависит тип и количество предметов для парсинга.
- **Контроль** — полний контроль над формированием структуры и временными промежутками между запросами.
- **Cookies** — возможность смени авторизационные cookies при смене VPN в случае блокировки запросов по IP.

<hr>

## **БЫСТРЫЙ СТАРТ**

#### **01 | Установка**

**npm**
```bash
npm install cs-market-parser
```
**yarn**
```bash
yarn add cs-market-parser
```

#### **02 | Использование**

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

<hr>

## **API**

##### **Обозначения**
- **`*`** *— обязательный параметр.*
- **`?`** *— необязательный параметр.*
- **`+`** *— значение по умолчанию*

### **Модули**

> ⚡ [`MarketParser`](#marketparser) `— модуль для парсинга торговой площадки steamcommunity.`

#### ⚡`MarketParser`
*— модуль для парсинга торговой площадки steamcommunity.*

##### Методы:
- [**`init`**](#-init)
- [**`next`**](#-next)
- [**`updateHeaders`**](#-updateHeaders)
- [**`getItems`**](#-getItems)
- [**`getPagination`**](#-getPagination)

### **Интерфейсы**

> 🔸[`IMarketParser`](#imarketparser) `— интерфейс модуля MarketParser.`

#### 🔸`IMarketParser`
*— интерфейс модуля MarketParser.*
```ts
async init: (...) => Promise<0 | 1>;         // Инициализация объекта.
async next: () => Promise<TNext>;            // Получить следующий набор данных.
async updateHeaders: () => Promise<0 | 1>;   // Обновить cookies и headers (при смене IP/VPN).
getItems: () => TMarketItem[];               // Получить все обработанные предметы.
getPagination: () => TFullPagination;        // Получить актуальные данные пагинации.
```

##### 🔻 **`init`**
- вызов: `await init(params, pagination, language)`
- параметры:
   - **`?`** `params` : [`TMarketQueryParams`](#tmarketqueryparams) & [`TMarketSearchParamsCS2`](#tmarketsearchparamscs2) — параметры для сортировки и фильтрации.
   - **`?`** `pagination` : [`TMarketQueryParams`](#tmarketqueryparams) — параметры пагинации.
   - **`?`** `language` : [`TMarketLanguage`](#tmarketqueryparams) — язык названия предметов.
- результат: 
   - `1` — инициализация прошла успешно.
   - `0` — не получилось выполнить инициализацию.

##### 🔻 **`next`**
- вызов: `await next()`
- результат: [`TNext`](#tnext)

##### 🔻 **`updateHeaders`**
- вызов: `await updateHeaders()`
- результат: 
   - `1` — cookies и headers успешно обновлены.
   - `0` — не получилось обновить cookies и headers.

##### 🔻 **`getItems`**
- вызов: `getItems()`
- результат: массив [`TMarketItem[]`](#tmarketitem)

##### 🔻 **`getPagination`**
- вызов: `getPagination()`
- результат: [`TFullPagination`](#tfullpagination)

### **Типы**

> 🔹[`TPagination`](#tpagination) `— параметры пагинации.`
> 🔹[`TFullPagination`](#tfullpagination) `— комплексные данные пагинации.`
> 🔹[`TMarketLanguage`](#tmarketlanguage) `— язык названия предметов.`
> 🔹[`TMarketQueryParams`](#tmarketqueryparams) `— параметры для поискового запроса и сортировки.`
> 🔹[`TMarketSearchParamsCS2`](#tmarketsearchparamscs2) `— параметры фильтрации предметов.`
> 🔹[`TMarketItem`](#tmarketitem) `— обработанный набор данных предмета с торговой площадки.`
> 🔹[`TNext`](#tnext) `— результат выполнения запроса на вытягивания данных о предметах.`

#### 🔹`TPagination`
*— параметры пагинации.*
```ts
start: number // смещение предметов (количество предметов для пропуска).
count: number // количество получаемых предметов с 1-го запроса (статично 10).
```

#### 🔹`TFullPagination`
*— комплексные параметры для пагинации.*
```ts
start: number // смещение предметов (количество предметов для пропуска).
count: number // количество получаемых предметов с 1-го запроса (статично 10).
total: number // общее количество предметов.
```

#### 🔹`TMarketLanguage`
*— язык названия предметов.*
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

#### 🔹`TMarketQueryParams`
*— общие параметры поиска для торговой площадки.*
```ts
query?: // поисковый запрос.
search_descriptions?: // учитывать ли при поиске совпадения в описание предметов.
sort_column?: // параметр сортировкки предметов.
sort_dir?: // направление сортировки
```
| Property | X | Type | Default | Description |
|:---------|:-:|:-----|:-------:|:------------|
| **`query`**                 | **`?`** | `string`      | **`""`** | Произвольная строка поиска.  |
| **`search_descriptions`**   | **`?`** | ~1~           |         | Учитывать совпадения **`query`** в описании предметов.   |
|                             |         | ~0~           | **`+`** | Не учитывать совпадения в описании предметов (только в названии).  |
| **`sort_column`**           | **`?`** | ~"default"~   | **`+`** | Без сортировки.  |
|                             |         | ~"popular"~   |         | Сортировка по популярности.  |
|                             |         | ~"name"~      |         | Сортировка по имени.   |
|                             |         | ~"price"~     |         | Сортировка по цене. |
|                             |         | ~"quantity"~  |         | Сортировка по количеству. |
| **`sort_dir`**              | **`?`** | ~"asc"~       | **`+`** | Направление по возрастанию.  |
|                             |         | ~"desc"~      |         | Направление по убыванию.  |

#### 🔹`TMarketSearchParamsCS2`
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
> **`any`** — `значение по умолчанию (нет фильтрации).`
> **`string`** — `строка значений для фильтрации (необходимо уточнять на маркете). =ДОРАБОТАТЬ=`

#### 🔹`TMarketItem`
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

##### Пример: `TMarketItem`
```ts
{
   fullname: 'Галерейный кейс',
   hashname: 'Gallery Case',
   price: 147,
   fprice: '$1.47',
   quantity: 125555,
   img: 'i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGJKz2lu_...',
   type: 'Контейнер, базового класса'
}
```

#### 🔹`TNext`
*— результат выполнения запроса на вытягивания данных о предметах.*
```ts
status:        // статус выполнение запроса.
pagination?:   // данные пагинации.
items?:        // масив обработанных предметов.
```
| Property | X | Type | Description |
|:---------|:-:|:-----|:------------|
| **`status`**           | **`*`** | ~1~      | Запрос прошел успешно. |
|                        |         | ~0~      | Запрос прошел НЕУСПЕШНО (без результатов). |
| **`pagination`**       | **`?`** | [`TFullPagination`](#tfullpagination) | Данные пагинации. |
| **`items`**            | **`?`** | [`TMarketItem[]`](#tmarketitem) | Массов обработанных данных предметов. |

##### Пример: `TNext` - **`status: 0`**
```ts
{
   status: 0
}
```

##### Пример: `TNext` - **`status: 1`**
```ts
{
   status: 1,
   pagination: { total: 24530, start: 10, count: 10 },
   items: TMarketItem[]
}
```

<hr>

## **Примеры**

#### `01` Парсинг всех контейнеров на немецком языке.

###### 📝 main.ts

```ts
import fs from "fs";
import MarketParser from "cs-market-parser";

async function main() {

   const mp = new MarketParser();
   const isInit = await mp.init(
      {
         "category_730_Type[]": "tag_CSGO_Type_WeaponCase",
         sort_column: "popular",
         sort_dir: "desc"
      },
      { start: 0, count: 10 },
      "german"
   );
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

###### 📝 items.json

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
## Лицензия

Для коммерческого использования свяжитесь с автором (почта).


[market]: https://steamcommunity.com/market/
[coffe]: https://buymeacoffee.com/mandarify


