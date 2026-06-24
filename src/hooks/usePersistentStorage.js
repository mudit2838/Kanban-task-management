import { useState, useEffect, useRef } from 'react';

export function usePersistentStorage(storageKey, defaultInitialState) {
  const [persistedStateValue, setPersistedStateValue] = useState(() => {
    if (typeof window === 'undefined') {
      return defaultInitialState;
    }

    try {
      const retrievedSerializedItem = window.localStorage.getItem(storageKey);
      return retrievedSerializedItem ? JSON.parse(retrievedSerializedItem) : defaultInitialState;
    } catch (error) {
      console.error(`Error reading localStorage storageKey "${storageKey}":`, error);
      return defaultInitialState;
    }
  });

  const timeoutRef = useRef(null);
  const pendingValueRef = useRef(persistedStateValue);

  // Sync ref with current state value to ensure lazy-loaded or updated values are captured
  useEffect(() => {
    pendingValueRef.current = persistedStateValue;
  }, [persistedStateValue]);

  const updatePersistedValue = (newValueOrUpdateFunction) => {
    try {
      if (typeof window === 'undefined') {
        return;
      }
      
      setPersistedStateValue((prevValue) => {
        const resolvedValueToStore =
          newValueOrUpdateFunction instanceof Function
            ? newValueOrUpdateFunction(prevValue)
            : newValueOrUpdateFunction;
        
        pendingValueRef.current = resolvedValueToStore;
        
        // Debounce LocalStorage updates to avoid thread blocking on fast actions like drag-and-drop
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        
        timeoutRef.current = setTimeout(() => {
          try {
            window.localStorage.setItem(storageKey, JSON.stringify(pendingValueRef.current));
          } catch (error) {
            console.error(`Error setting localStorage storageKey "${storageKey}":`, error);
          }
        }, 300);
        
        return resolvedValueToStore;
      });
    } catch (error) {
      console.error(`Error setting localStorage storageKey "${storageKey}":`, error);
    }
  };

  // Clean up any remaining timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return [persistedStateValue, updatePersistedValue];
}
