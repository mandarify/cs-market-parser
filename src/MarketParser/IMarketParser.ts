/** ========================================
 
   Интерфейс для модуля MarketParser.

============================================ */

// ----- Типы
import type {
   TPagination,
   TFullPagination,
   TMarketSearchParams,
   TMarketItem,
} from "../$extra/types.js";

/**
 * **Тип : TNext** - результат метода next() модуля MarketParser.
 * - **status**      : * статус выполнение метода.
 * - **total**       : общее количество предметов по запросу. 
 * - **pagination**  : данные пагинации.
 * - **items**       : масив обработанных предметов.
 */
export type TNext = {
   status: 0 | 1,
   pagination?: TFullPagination,
   items?: TMarketItem[],
};

/**
 * **Интерфейс : IMarketParser**
 * - **init**           : инициализировать объект.
 * - **next**           : выполнить запрос для получения следующего набора элементов.
 * - **updateHeaders**  : обновить headers и cookie новыми и данными.
 * - **getItems**       : получить все обработанные предметы.
 * - **getPagination**  : получить актуальные данные пагинации.
 */
export interface IMarketParser {
   init: (params: TMarketSearchParams, pagination?: TPagination) => Promise<0 | 1>;
   next: () => Promise<TNext>;
   updateHeaders: () => Promise<0 | 1>;
   getItems: () => TMarketItem[];
   getPagination: () => TFullPagination;
};