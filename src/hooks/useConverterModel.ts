import { useEffect, useState } from "react";
import { Convert } from "../api/Convert/Convert";

export const useConverter = () => {
  const [pair, setPair] = useState<{ from: string; to: string }>({
    from: "GBP",
    to: "USD",
  });
  const [amount, setAmount] = useState<string>();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<string>();

  const canConvert = !loading && !!pair?.from && !!pair?.to && amount;

  const swapCurrencies = () => {
    // Setting like this to avoid race conditions,
    // Probably should do something like
    // const setPair({from, to}) => ({from: to, to: from})
    // but this work seems more declaritive and easier to read
    // setFrom((prev) => {
    //   setTo(prev);
    //   return to;
    // });

    // Decided that this was the better option for reliability.
    setPair((prev) => {
      if (!prev) return prev;
      return { from: prev.to, to: prev.from };
    });

    setResult(undefined);
    setError(undefined);
  };

  const convert = async () => {
    // I have came across a bug / edge case here that if you send two requests 
    // and newer one comes back faster than the previos it can set stale data
    // something i'd look into fixing with requestIds, or something like 
    // react-query or tanstackQuery which handles edge casees more effecively
    if (!canConvert) return;

    setLoading(true);
    setError(undefined);

    try {
      // would usually have a service layer to handle api calls and business logic,
      // but for this demo we just do a fake conversion here
      const result = await Convert({
        from: pair.from,
        to: pair.to,
        amount: parseFloat(amount!)
      });
      // This test code just for the time being, probably leave in comment for demo purposes.
      // await new Promise((resolve) => setTimeout(resolve, 1000));
      // const fakeResult = (parseFloat(amount) * 1.2).toFixed(2);
      setResult(result.data?.value.toString() || "Conversion failed");
    } catch (err: any) {
      // Could do additional edge catching with specfic error messages for different cases,
      // which would be sent back and handled by a service layer, but overkill for this demo
      setError(err.message || "An error occurred during conversion");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!canConvert) {
      setResult(undefined);
      setError(undefined);
      return;
    }

    const t = setTimeout(() => {
      convert();
    }, 500);

    return () => clearTimeout(t);
  }, [pair.to, pair.from, amount]);

  return {
    pair,
    setPair,
    amount,
    setAmount,
    loading,
    error,
    result,
    canConvert,
    swapCurrencies,
    convert
  };
};
