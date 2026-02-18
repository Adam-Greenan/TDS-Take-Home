import Constants from "expo-constants";
import { IResponse } from "../IResponse";

const BASE_URL = "https://api.currencybeacon.com/v1";

export interface IConvertRequest {
  from: string;
  to: string;
  amount: number;
}

export interface IConvertData {
  value: number;
  from: string;
  to: string;
  amount: number;
}

export const Convert = async (
  request: IConvertRequest
): Promise<IResponse<IConvertData>> => {
  if (false) {
    const mockResponse: IResponse<IConvertData> = await import("./mock.json");
    return mockResponse;
  }
  try {
    const response = await fetch(`${BASE_URL}/convert?from=${request.from}&to=${request.to}&amount=${Number(request.amount)}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "authorization": `Bearer ${Constants?.expoConfig?.extra?.apiKey}`
      }
    });

    let data = undefined;

    if (response.status === 200) {
      data = await response.json();
    }

    return {
      status: response.status,
      message: response.statusText,
      data
    };
  } catch (err: any) {
    return {
      status: 0,
      message: err.message
    };
  }
};
