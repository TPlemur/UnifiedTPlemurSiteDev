import { useRememberedSelection } from './useRememberedSelection';

/**
 * Remembers which card a carousel was showing (by title) across navigation.
 * See useRememberedSelection for how and where it is stored.
 */
export function useCarouselMemory(titles: string[], storageKey?: string) {
  return useRememberedSelection('carousel', titles, storageKey);
}
