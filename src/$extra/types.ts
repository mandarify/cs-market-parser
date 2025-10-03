/** ========================================
 
   Типы данных с описанием для работы модуля MarketParser.

   Types:

      - TPagination                 : параметры для пагинации.
      - TFullPagination             : комплексные параметры для пагинации.

      - TMarketSearchParams         : полный набор параметров для поиска предметов CS-2 на торговой площадке.
      - TMarketSearchParamsGlobal   : общие параметры поиска на торговой площадке.
      - TMarketSearchParamsCS2      : параметры поиска для игры CS-2.

      - TMarketHeaders              : набор заголовков для https запроса на торговую площадку.
      - TMarketCookies              : необходимый набор cookies для отправки запроса на торговую площадку.

      - TMarketConfig               : конфигурация настроек для поиска предметов.

      - TMarketItemRaw              : сырой набор возвращаемых данных предмета с торговой площадки.
      - TMarketItem                 : обработанный набор данных предмета с торговой площадки.

============================================ */

/**
 * **Тип : TPagination** - параметры для пагинации.
 * - **start**     : количество предметов для смещения (указывает с какого элемента начинать выборку).
 * - **count**     : количество предметов в результате одного запроса (не работает, стабильно 10).
 */
export type TPagination = {
   start: number,
   count: number,
};

/**
 * **Тип : TFullPagination** - комплексные параметры для пагинации.
 * - **start**     : количество предметов для смещения (указывает с какого элемента начинать выборку).
 * - **count**     : количество предметов в результате одного запроса (не работает, стабильно 10).
 * - **total**     : общее количество предметов.
 */
export type TFullPagination = TPagination & {
   total: number,
};


/**
 * **Тип : TMarketSearchParamsGlobal** - общие параметры поиска на торговой площадке.
 * - *Результат*
 *    - **norender**                : формат результата (1 - JSON, 0 - HTML страница).
 * - *Приложение*
 *    - **appid**                   : id приложения, предметы которого нужно искать (730 - CS2).
 * - *Фильт*
 *    - **q**                       : поисковый запрос (null если запрос не нужен).
 *    - **search_descriptions**     : checkbox поиск в описанию предмета (1 - искать в описании, 0 - не искать).
 * - *Сортировка*
 *    - **sort_column**             : сортировка ('name' - по имени, 'popular' - по популярности и т.д.).
 *    - **sort_dir**                : направление сортировки ('asc' - по возрастанию, 'desc' - по убыванию).
 */
export type TMarketSearchParamsGlobal = {
   // Результат
   norender?: 1,
   // Приложение
   appid?: 730
   // Фильтр
   query?: string,
   search_descriptions?: 0 | 1,
   // Сортировка
   sort_column?: "default" | "popular" | "name" | "price" | "quantity",
   sort_dir?: "asc" | "desc",
};


/**
 * **Тип : TSearchParamsCS2** - параметры поиска для игры CS-2.
 * - **category_730_ItemSet[]**
 * - **category_730_ProPlayer[]**
 * - **category_730_StickerCapsule[]**
 * - **category_730_Tournament[]**
 * - **category_730_TournamentTeam[]**
 * - **category_730_Type[]**
 * - **category_730_Weapon[]**
 */
export type TMarketSearchParamsCS2 = {
   "category_730_ItemSet[]"?: "any" | string,
   "category_730_ProPlayer[]"?: "any" | string,
   "category_730_StickerCapsule[]"?: "any" | string,
   "category_730_Tournament[]"?: "any" | string,
   "category_730_TournamentTeam[]"?: "any" | string,
   "category_730_Type[]"?: "any" | string,
   "category_730_Weapon[]"?: "any" | string,
};


/**
 * **Тип : TSearchParams** - полный набор параметров для поиска предметов CS-2 на торговой площадке.
 * @type TMarketSearchParamsGlobal & TMarketSearchParamsCS2
 */
export type TMarketSearchParams = TMarketSearchParamsGlobal & TMarketSearchParamsCS2;


/**
 * **Тип : TMarketHeaders** - набор заголовков для http запроса на торговую площадку.
 */
export type TMarketHeaders = {
   "Acept": string,
   "Accept-Encoding": string,
   "Accept-Language": string,
   "Cache-Control": string,
   "Connection": string,
   "Cookie": string,
   "Host": string,
   "Sec-Ch-Ua": string,
   "Sec-Ch-Ua-Mobile": string,
   "Sec-Ch-Ua-Platform": string,
   "Sec-Fetch-Dest": string,
   "Sec-Fetch-Mode": string,
   "Sec-Fetch-Site": string,
   "Sec-Fetch-User": string,
   "Upgrade-Insecure-Requests": string,
   "User-Agent": string,
};


/**
 * **Тип : TMarketCookies** - необходимый набор cookies для отправки запроса на торговую площадку.
 */
export type TMarketCookies = {
   sessionid: string,
   steamCountry: string,
   timezoneOffset: string,
   'Steam_Language': string,
   cookieSettings: string,
};

/**
 * **Тип : TMarketConfig** - конфигурация настроек для поиска предметов.
 */
export type TMarketConfig = {
   headers: TMarketHeaders,
   cookies: TMarketCookies,
   searchParamsGlobal: TMarketSearchParamsGlobal,
   searchParamsCS2: TMarketSearchParamsCS2,
};


/**
 * **Тип : TMarketItemRaw** - сырой набор возвращаемых данных предмета с торговой площадки.
 */
export type TMarketItemRaw = {
   name: string,
   hash_name: string,
   sell_listings: number,
   sell_price: number,
   sell_price_text: string,
   app_icon: string,
   app_name: string,
   asset_description: {
      appid: number,
      classid: string,
      instanceid: string,
      background_color: string,
      icon_url: string,
      tradable: number,
      name: string,
      name_color: string,
      type: string,
      market_name: string,
      market_hash_name: string,
      commodity: number,
   },
   sale_price_text: string,
};


/**
 * **Тип : TMarketItem** - обработанный набор данных предмета с торговой площадки.
 */
export type TMarketItem = {
   fullname: string,
   hashname: string,
   img: string,
   type: string,
};
