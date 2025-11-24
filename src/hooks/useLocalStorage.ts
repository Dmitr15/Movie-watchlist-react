import { useState, useEffect, Dispatch, SetStateAction} from 'react';

// export const useLocalStorage<T>(key: string, initialValue: T | (() => T)):
//   [T, Dispatch<SetStateAction<T>>] {
//   const [state, setState] = useState(() => {
//     try {
//       const raw = localStorage.getItem(key);
//       if (raw !== null) return JSON.parse(raw);
//       return typeof initialValue === 'function' ? initialValue() : initialValue;
//     } catch (e) {
//       console.error('useLocalStorage: read error', e);
//       return typeof initialValue === 'function' ? initialValue() : initialValue;
//     }
//   });

//   useEffect(() => {
//     try {
//       localStorage.setItem(key, JSON.stringify(state));
//     } catch (e) {
//       console.error('useLocalStorage: write error', e);
//     }
//   }, [key, state]);

//   useEffect(() => {
//     const onStorage = (e) => {
//       if (e.key === key) {
//         try {
//           setState(e.newValue ? JSON.parse(e.newValue) : null);
//         } catch (err) {
//           // ignore parse errors
//         }
//       }
//     };
//     window.addEventListener('storage', onStorage);
//     return () => window.removeEventListener('storage', onStorage);
//   }, [key]);

//   return [state, setState];
// };

export function useLocalStorage<T>(key: string, initialValue: T | (() => T)):
  [T, Dispatch<SetStateAction<T>>] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw) as T;
      return (typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue) as T;
    } catch (e) {
      console.error('useLocalStorage: read error', e);
      return (typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue) as T;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      console.error('useLocalStorage: write error', e);
    }
  }, [key, state]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) {
        try {
          setState(e.newValue ? JSON.parse(e.newValue) : (null as unknown as T));
        } catch {}
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  return [state, setState];
}