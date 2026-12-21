import { useSyncExternalStore } from "react";

export function createLocalStore<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
) {
  let current: T | undefined;
  const listeners = new Set<() => void>();

  function parse(raw: string | null): T {
    if (!raw) return fallback;
    try {
      const value: unknown = JSON.parse(raw);
      return isValid(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function read(): T {
    if (current === undefined) {
      try {
        current = parse(window.localStorage.getItem(key));
      } catch {
        current = fallback;
      }
    }
    return current;
  }

  function write(value: T) {
    current = value;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      current = parse(event.newValue);
      listener();
    };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function useStore() {
    return useSyncExternalStore(subscribe, read, () => fallback);
  }

  return { read, write, useStore };
}

const subscribeNever = () => () => {};

export function useIsClient() {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
}
