import { useState, useEffect } from 'react';

export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: This cancels the timeout if value changes before delay is over
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};