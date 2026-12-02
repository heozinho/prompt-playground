"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function readStorage(key: string): string {
  return localStorage.getItem(key) ?? "";
}

export function writeStorage(key: string, value: string | null) {
  const next = value ?? "";
  const current = localStorage.getItem(key) ?? "";
  if (current === next) return;
  if (!next) localStorage.removeItem(key);
  else localStorage.setItem(key, next);
  emit();
}

export function useStorageValue(key: string): string {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key) ?? "",
    () => ""
  );
}
