import type { Preferences } from '@gymmas/core';
import { useLiveQuery } from 'dexie-react-hooks';
import { repositories } from './index';

/** Undefined while loading. */
export function usePreferences(): Preferences | undefined {
  return useLiveQuery(() => repositories.preferences.get());
}
