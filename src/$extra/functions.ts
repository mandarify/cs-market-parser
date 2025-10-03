/** ========================================
 
   Набор чистых функций для работы модуля MarketParser.

   Functions:
      - paramsToString     : функция обрабатывает параметры поиска.
      - joinURL            : функция соединяет путь и параметры поиска.

============================================ */

/**
 * Функция обрабатывает параметры поиска.
 * @param params * параметры : объект с ключами и значениями.
 * @returns string : готовая строка параметров для формирования запроса.
 * @example paramsToString({q: "example pro", limit: 10}) => "q=example%20pro&limit=10"
 */
export const paramsToString = <T extends object>(params: T): string => {
   const encode = (param: unknown): string => encodeURIComponent(String(param));
   return Object.entries(params).map(([key, value]) => `${encode(key)}=${encode(value)}`).join('&');
};

/**
 * Функция соединяет путь и параметры поиска.
 * @param path * путь.
 * @param params * параметры : объект с ключами и значениями.
 * @returns string : полная url строка.
 * @example joinURL("https://www.google.com/search", {q: "hi"}) => "https://www.google.com/search?q=hi"
 */
export const joinURL = <T extends object>(path: string, params: T): string => {
   const query = paramsToString(params);
   path = path[path.length - 1] == '/' ? path : path + '/';
   return [path, query].join('?');
};
