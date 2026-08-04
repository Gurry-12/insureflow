import { useState, useCallback } from 'react';

const useApi = (apiFunc) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const execute = useCallback(
    async (...args) => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await apiFunc(...args);
        const result = response.data ?? response;
        setData(result);
        return result;
      } catch (err) {
        const errorMessage = err?.message || 'Something went wrong';
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [apiFunc]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const setDataState = useCallback((newData) => {
    setData(newData);
  }, []);

  return {
    data,
    error,
    isLoading,
    execute,
    reset,
    setData: setDataState,
  };
};

export default useApi;
