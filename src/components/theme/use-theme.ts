"use client";

import { useSyncExternalStore } from "react";
import { getServerTheme, getTheme, subscribeTheme, type Theme } from "@/components/theme/theme-preference";

/** Current theme, kept in sync with the dock toggle. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
}
