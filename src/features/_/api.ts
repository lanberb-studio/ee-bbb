import { createContext } from "react-router";

export type ApiFetch = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

/**
 * loaderがAPIを呼ぶときに使う関数
 * ブラウザではHTTPで呼ぶ。サーバーでは、同じWorkerのAPIを呼ぶ関数に差し替える
 */
export const apiFetchContext = createContext<ApiFetch>((input, init) => fetch(input, init));
