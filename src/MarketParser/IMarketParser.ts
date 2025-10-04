/** ========================================
 
   Интерфейс для модуля MarketParser.

============================================ */

// ----- Типы
import type {
   TPagination,
   TFullPagination,
   TMarketSearchParamsCS2,
   TMarketQueryParams,
   TMarketLanguage,
   TMarketItem,
} from "../$extra/types.js";

/**
 * **Тип : TNext** - результат выполнения запроса на вытягивания данных о предметах.
 * - **status**      : * статус выполнение метода.
 * - **pagination**  : данные пагинации.
 * - **items**       : масив обработанных предметов.
 */
export type TNext = {
   status: 0 | 1,
   pagination?: TFullPagination,
   items?: TMarketItem[],
};

/**
 * **Интерфейс : IMarketParser** - интерфейс класса MarketParser.
 * - **init**           : инициализировать объект.
 * - **next**           : получить следующий набор данных.
 * - **updateHeaders**  : обновить cookies и headers (если IP заблокировали и был подключен/обновлен VPN).
 * - **getItems**       : получить все обработанные предметы.
 * - **getPagination**  : получить актуальные данные пагинации.
 */
export interface IMarketParser {
   init: (params?: TMarketQueryParams & TMarketSearchParamsCS2, pagination?: TPagination, language?: TMarketLanguage) => Promise<0 | 1>;
   next: () => Promise<TNext>;
   updateHeaders: () => Promise<0 | 1>;
   getItems: () => TMarketItem[];
   getPagination: () => TFullPagination;
};