
import { useEffect, useState } from "react";

export function useStoredState(key, initialValue) {

  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);

    return stored !== null
      ? JSON.parse(stored)
      : initialValue;
  });

  useEffect(() => {

    const updateValue = () => {
      const stored = localStorage.getItem(key);

      setValue(
        stored !== null
          ? JSON.parse(stored)
          : initialValue
      );
    };

    const handleStorage = (event) => {
      if (event.key === key) {
        updateValue();
      }
    };

    window.addEventListener("storage", handleStorage);

    window.addEventListener(
      `cleantrack-${key}`,
      updateValue
    );

    return () => {
      window.removeEventListener("storage", handleStorage);

      window.removeEventListener(
        `cleantrack-${key}`,
        updateValue
      );
    };

  }, [key]);

  const updateStoredValue = (newValue) => {

    const nextValue =
      typeof newValue === "function"
        ? newValue(value)
        : newValue;

    localStorage.setItem(key, JSON.stringify(nextValue));

    setValue(nextValue);

    window.dispatchEvent(
      new Event(`cleantrack-${key}`)
    );
  };

  return [value, updateStoredValue];
}
