import Constants from "expo-constants";
import { IResponse } from "../IResponse";
import { CurrencyOption } from "../../types";

const BASE_URL = "https://api.currencybeacon.com/v1";

export interface IGetCurrenciesRequest {}

export const GetCurrencies = async (
  request: IGetCurrenciesRequest
): Promise<IResponse<CurrencyOption[]>> => {
  if (false) {
    const mockResponse: IResponse<CurrencyOption[]> = await import("./mock.json");
    return mockResponse;
  }
  try {
    const response = await fetch(`${BASE_URL}/currencies`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "authorization": `Bearer ${Constants?.expoConfig?.extra?.apiKey}`
      }
    });

    let data = undefined;

    if (response.status === 200) {
      data = await response.json()
    }

    return {
      status: response.status,
      message: response.statusText,
      data: data.response,
    };
  } catch (err: any) {
    return {
      status: 0,
      message: err.message
    };
  }
};
