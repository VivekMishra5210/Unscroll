import type { Source } from './types';

// Sources for claims on /habits. Each was opened and read on the date shown.
export const HABIT_SOURCES = {
  aao: { label: 'American Academy of Ophthalmology: Eye Strain (published 5 May 2023)', type: 'official', url: 'https://www.aao.org/eye-health/diseases/what-is-eye-strain', checked: '2026-11-12' },
  nightLight: { label: 'Microsoft Support: Change display brightness and color in Windows (Night light)', type: 'official', url: 'https://support.microsoft.com/en-us/windows/change-display-brightness-and-color-in-windows-3f67a2f2-5c65-ceca-778b-5858fc007041', checked: '2026-11-12' },
  dw: { label: 'Google Android Help: Digital Wellbeing (Bedtime mode)', type: 'official', url: 'https://support.google.com/android/answer/9346420', checked: '2026-11-11' },
  igSleep: { label: 'Instagram Help Centre: Turn sleep mode on or off', type: 'official', url: 'https://help.instagram.com/688407339404755/', checked: '2026-11-11' },
} satisfies Record<string, Source>;
