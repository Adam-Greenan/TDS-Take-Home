import AsyncStorage from "@react-native-async-storage/async-storage";
import { GetCurrencies } from "../../api/GetCurrencies/GetCurrencies";
import { CurrencyOption } from "../../types";

const STORAGE_KEY = "currencies";

// expiry date for stale data is set to 7 days
const expiryMS = 7 * 24 * 60 * 60 * 1000;

export const launchApp = async (dispatch: any) => {
  dispatch({ type: "LOAD_START" });

  const cached = await AsyncStorage.getItem(STORAGE_KEY);

  if (cached) {
    try {
      const parsed = JSON.parse(cached);

      const valid =
        Array.isArray(parsed?.currencies) &&
        parsed.currencies.length > 0 &&
        Date.now() - parsed.updatedAt < expiryMS;

      if (valid) {
        dispatch({
          type: "LOAD_SUCCESS",
          payload: parsed.currencies
        });
        console.log("Loaded from cache");
        return;
      }
    } catch {
      // would log this info in a real app, but for now ignore and allow fresh data
      // would also need to check if there was any data to start with before deciding to log or ignore
    }
  }

  const res = await GetCurrencies({});

  if (res.status === 200 && res.data) {
    const currencies: CurrencyOption[] = res.data.map((c: CurrencyOption) => ({
      short_code: c.short_code,
      name: c.name,
      symbol: c.symbol
    }));

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        updatedAt: Date.now(),
        currencies
      })
    );

    dispatch({ type: "LOAD_SUCCESS", payload: currencies });
    console.log("Fetched fresh data");
    return;
  }

  dispatch({
    type: "LOAD_ERROR",
    payload: { message: res.message || "Failed to load currencies" }
  });

  // maybe some side affects to this for error state to be handled and logged,
  // but by a service layer, be sent to logging server ei sentry or firebase
};
