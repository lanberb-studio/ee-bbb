import { useEffect, useState } from "react";

export const useDataFetch = <T>(url: string): { data: T | null; error: Error | null } => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let fetched = false;

    (async () => {
      try {
        const res = await fetch(url);
        const data: T = await res.json();
        if (!fetched) setData(data);
      } catch (err) {
        if (!fetched) setError(err as Error);
      }
    })();

    return () => {
      fetched = true;
    };
  }, [url]);

  return {
    data,
    error,
  };
};
