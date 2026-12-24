import { useCallback, useEffect, useState } from "react";

/**
 * Runs `fetcher` on mount and whenever its identity changes, so wrap it in useCallback.
 * `data` keeps the previous result while a new one is loading.
 */
const useAsyncData = (fetcher) => {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ data: null, error: null });

  useEffect(() => {
    let ignore = false;

    fetcher().then(
      (data) => !ignore && setResult({ fetcher, attempt, data, error: null }),
      (error) => !ignore && setResult({ fetcher, attempt, data: null, error }),
    );

    return () => {
      ignore = true;
    };
  }, [fetcher, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);
  const loading = result.fetcher !== fetcher || result.attempt !== attempt;

  return { data: result.data, error: loading ? null : result.error, loading, reload };
};

export default useAsyncData;
