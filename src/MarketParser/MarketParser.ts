/** ========================================
 
   Модуль для парсинга торговой площадки steamcommunity.com

============================================ */

// ----- Стандартные библиотеки
import fs from "fs";
import path from "path";
import url from "url";

// ----- Типы
import type {
   TPagination,
   TFullPagination,
   TMarketQueryParams,
   TMarketSearchParamsCS2,
   TMarketSearchParams,
   TMarketLanguage,
   TMarketHeaders,
   TMarketCookies,
   TMarketConfig,
   TMarketItemRaw,
   TMarketItem,
} from "../$extra/types.js";
import type {
   IMarketParser,
   TNext
} from "./IMarketParser.js";

// ----- Переменные
import { STEAMCOMMUNITY } from "../$extra/constants.js";

// ----- Функции
import { joinURL } from "../$extra/functions.js";


/**
 * **Class: MarketParser** - парсинг торговой площадки steamcommunity.com.
 */
export class MarketParser implements IMarketParser {

   // Переменные
   private isInit: boolean = false;

   // Параметры
   private headers!: TMarketHeaders;
   private cookies!: TMarketCookies;
   private params!: TMarketSearchParams;

   // Пагинация
   private total: number = 0;
   private pagination!: TPagination;

   // Хранилище предметов
   private items: TMarketItem[] = [];

   /**
    * Конструктор - создать объект.
    */
   constructor() { }

   // ========== Public

   /**
    * Инициализировать объект.
    * @param params параметры поиска предметов : type TMarketSearchParams
    * @param pagination параметры пагинации : type TPagination
    * @param language язык названий : type TMarketLanguage
    */
   init = async (params?: TMarketQueryParams & TMarketSearchParamsCS2, pagination?: TPagination, language?: TMarketLanguage): Promise<0 | 1> => {

      const config = await this.getConfig();
      if (!config) return 0;
      const { headers, cookies, searchParamsGlobal, searchParamsCS2 } = config;

      this.isInit = true;
      this.total = 0;
      this.items = [];

      this.headers = headers;
      this.cookies = cookies;
      this.cookies.Steam_Language = language ?? "english";
      const userParams = params ?? {}
      this.params = { ...searchParamsGlobal, ...searchParamsCS2, ...userParams };
      this.pagination = pagination ?? { start: 0, count: 10 };

      if (!await this.updateHeaders()) return 0;

      return 1;
   }

   /**
    * Выполнить запрос для получения следующего набора элементов.
    * @returns Promise<TNext> : результат запроса.
    */
   next = async (): Promise<TNext> => {
      const res = await this.ping();
      if (res[0] == 0) return { status: 0 } as TNext;
      const { start, count } = this.pagination;
      this.pagination.start = (start + count) > this.total ? this.total : (res[1] + count);
      return {
         status: 1,
         pagination: this.getPagination(),
         items: this.items.slice(start),
      } as TNext;
   }

   /**
    * Обновить headers и cookie новыми и данными.
    * @returns Promise<0 | 1> : 1 - успех, 0 - ошибка.
    */
   updateHeaders = async (): Promise<0 | 1> => {
      if (!this.headers || !this.cookies) return 0;
      try {
         // Запрос на корень сайта и получение cookies
         const res = await fetch(STEAMCOMMUNITY.org, { method: "GET" });
         const resCookies: string | null = res.headers.get('set-cookie');
         if (!resCookies) return 0;
         // Парсинг cookies и обновление headers
         this.cookies.sessionid = resCookies.match(/sessionid=([^;]+)/)?.[1] ?? "";
         this.cookies.steamCountry = resCookies.match(/steamCountry=([^;]+)/)?.[1] ?? "";
         this.headers['Cookie'] = Object.entries(this.cookies).map(([key, value]) => [key, '=', value, ';'].join("")).join(" ");
         return 1;
      } catch (error) {
         console.log(`Error: The address ${STEAMCOMMUNITY.org} is not responding!\n`, error);
         return 0;
      }
   }

   /**
    * Получить все обработанные предметы.
    * @returns TMarketItem[] : массив обработанных предметов.
    */
   getItems = (): TMarketItem[] => this.items;

   /**
    * Получить данные пагинации.
    * @returns TFullPagination : данные пагинации.
    */
   getPagination = (): TFullPagination => ({ total: this.total, ...this.pagination });

   // ========== Private

   /**
    * Получить конфигурацию (набор шаблонных данных) из файла.
    * @returns Promise<TMarketConfig | null> : конфигурация.
    */
   private getConfig = async (): Promise<TMarketConfig | null> => {
      try {
         const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
         const filePath = path.join(__dirname, "..", "$data", "templates.json");
         const templatesRaw: string = await fs.promises.readFile(filePath, "utf-8");
         return JSON.parse(templatesRaw) as TMarketConfig;
      } catch (error) {
         console.error(`Ошибка: Не удалось прочитать файл шаблонов.\n`, error);
         return null;
      }
   }

   /**
    * Парсинг сырых данных предмета.
    * @param itemRaw * TMarketItemRaw : сырые данные предмета.
    * @returns TMarketItem : обработанный набор данных предмета.
    */
   private parseItemRaw = (itemRaw: TMarketItemRaw): TMarketItem => {
      return {
         fullname: itemRaw.name ?? null,
         hashname: itemRaw.hash_name ?? null,
         price: itemRaw.sell_price ?? null,
         fprice: itemRaw.sell_price_text ?? null,
         quantity: itemRaw.sell_listings ?? null,
         img: itemRaw.asset_description.icon_url ?? null,
         type: itemRaw.asset_description.type ?? null,
      } as TMarketItem;
   }

   /**
    * Парсинг сырых данных массива предметов.
    * @param itemsRaw * TMarketItemRaw[] : массив сырых данных предметов.
    * @returns TMarketItem[] : массив обработанных данных предметов.
    */
   private parseSetItemsRaw = (itemsRaw: TMarketItemRaw[]): TMarketItem[] => {
      return itemsRaw.map(item => this.parseItemRaw(item));
   }

   /**
    * Выполнить запрос на сайт и сохранить результат (предметы) в this.items (хранилище).
    * @returns Promise<0 | 1> : 1 - успех, 0 - ошибка.
    */
   private ping = async (): Promise<[0] | [1, number]> => {
      if (!this.isInit) return [0];
      // Формирование URL запроса
      const url: string = joinURL(STEAMCOMMUNITY.market, { ...this.params, ...this.pagination });
      try {
         // Выполнить запрос и получить данные
         const res = await fetch(url, { method: "GET", headers: this.headers });
         const resData = await res.json();
         if (!resData) return [0];
         this.total = resData.total_count;
         this.items.push(...this.parseSetItemsRaw(resData.results));
         return [1, resData.pagesize];
      } catch (error) {
         console.log(`Ошибка: Не удалось выполнить запрос по адрессу:\n${url}\n`, error);
         return [0];
      }
   }

};