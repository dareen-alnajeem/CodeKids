import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme, Language, Direction } from '@/types';

interface SettingsState {
  theme: Theme;
  language: Language;
  direction: Direction;
  soundEnabled: boolean;
  notifications: boolean;

  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  toggleSound: () => void;
  toggleNotifications: () => void;
}

const getDirection = (language: Language): Direction => {
  return language === 'ar' ? 'rtl' : 'ltr';
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      language: 'en',
      direction: 'ltr',
      soundEnabled: true,
      notifications: true,

      setTheme: (theme) => {
        set({ theme });
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      setLanguage: (language) => {
        const direction = getDirection(language);
        set({ language, direction });
        document.documentElement.dir = direction;
        document.documentElement.lang = language;
      },

      toggleSound: () => {
        set((state) => ({ soundEnabled: !state.soundEnabled }));
      },

      toggleNotifications: () => {
        set((state) => ({ notifications: !state.notifications }));
      },
    }),
    {
      name: 'codekids-settings',
    }
  )
);
