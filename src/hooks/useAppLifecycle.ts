import { useEffect, useState } from "react";
import { useCurrencies } from "../contexts/Currency";
import { launchApp } from "../commands/lifecycle/launch";
import { AppState } from "react-native";

export const useAppLifecycle = (hasLaunched: boolean = false) => {
  const [launched, setLaunched] = useState(hasLaunched);
  const [appState, setAppState] = useState(AppState.currentState);

  const [, dispatch] = useCurrencies();

  useEffect(() => {
    async function launch() {
      if (!launched) {
        setLaunched(true);
        await launchApp(dispatch);
      }
    }

    launch();

    const sub = AppState.addEventListener("change", (newState) => {
      setAppState(newState);
    });

    return () => sub.remove();
  }, [launched, dispatch]);
};
