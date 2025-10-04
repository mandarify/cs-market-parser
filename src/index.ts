/** ========================================
 
   Общие компоненты модуля MarketParser.

============================================ */

// ----- Типы
import type {
   TPagination,
   TFullPagination,
   TMarketQueryParams,
   TMarketSearchParamsGlobal,
   TMarketSearchParamsCS2,
   TMarketSearchParams,
   TMarketLanguage,
   TMarketHeaders,
   TMarketCookies,
   TMarketConfig,
   TMarketItemRaw,
   TMarketItem,
} from "./$extra/types.js";

import type {
   IMarketParser,
   TNext
} from "./MarketParser/IMarketParser.js";

// ----- Модули
import { MarketParser } from "./MarketParser/MarketParser.js";


/* ========================================= */

export type {
   TPagination,
   TFullPagination,
   TMarketQueryParams,
   TMarketSearchParamsGlobal,
   TMarketSearchParamsCS2,
   TMarketSearchParams,
   TMarketLanguage,
   TMarketHeaders,
   TMarketCookies,
   TMarketConfig,
   TMarketItemRaw,
   TMarketItem,
   TNext,
};

export type {
   IMarketParser,
};

export default MarketParser;