import { useEffect, useState } from 'react';

export const useDebouncer = (val: string, time = 300) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => setValue(val), time);
    return () => clearTimeout(handler);
  }, [val]);

  return value;
};
