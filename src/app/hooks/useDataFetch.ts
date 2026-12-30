import { useEffect, useState } from "react";

export const useDataFetch = <T>(url: string): { data: T | null; error: Error | null } => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isCancelled = false;

    (async () => {
      if (!isCancelled) {
        try {
          const response = await fetch(url);
          const data: T = await response.json();
          setData(data);
        } catch (error) {
          setError(error as Error);
        }
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [url]);

  return {
    data,
    error,
  };
};
