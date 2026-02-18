import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  ReactNode,
  Dispatch
} from "react";
import { CurrencyOption } from "../types";

type CurrencyState = {
  loading: boolean;
  error?: string;
  currencies: CurrencyOption[];
};

type Action =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS"; payload: CurrencyOption[] }
  | { type: "LOAD_ERROR"; payload: { message: string } };

const reducer = (state: CurrencyState, action: Action): CurrencyState => {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: undefined };
    case "LOAD_SUCCESS":
      return { loading: false, error: undefined, currencies: action.payload };
    case "LOAD_ERROR":
      return { ...state, loading: false, error: action.payload.message };
    default:
      //@ts-ignore
      throw new Error(`Unknown action: ${action.type}`);
  }
};

export const CurrencyContext = createContext<
  [CurrencyState, Dispatch<Action>] | undefined
>(undefined);

export const useCurrencies = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrencies missing CurrencyProvider");
  }
  return context;
};

type CurrencyProviderProps = {
  children: ReactNode;
};

const initialState: CurrencyState = {
  loading: false,
  currencies: []
};

export const CurrencyProvider = ({ children }: CurrencyProviderProps) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CurrencyContext.Provider value={[state, dispatch]}>
      {children}
    </CurrencyContext.Provider>
  );
};
