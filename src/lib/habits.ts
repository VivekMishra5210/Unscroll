import type { Source } from './types';

// Sources for claims on /habits. Each was opened and read on the date shown.
// Dated 2026-11-11/12: checked by the student. Dated 2026-11-13: opened and read by Claude Code while writing v1.1.
export const HABIT_SOURCES = {
  pomodoro: { label: 'Francesco Cirillo (creator of the Pomodoro Technique): Introducing the Pomodoro Self-Paced Online Program (18 Oct 2026)', type: 'official', url: 'https://www.francescocirillo.com/blog/introducing-pomodoro-self-paced-online-program/', checked: '2026-11-13' },
  ward: { label: 'UT Austin News: The mere presence of your smartphone reduces brain power (26 Jun 2017), on Ward et al., Journal of the Association for Consumer Research', type: 'third-party', url: 'https://news.utexas.edu/2017/06/26/the-mere-presence-of-your-smartphone-reduces-brain-power/', checked: '2026-11-13' },
  leech: { label: 'LeechBlock official site', type: 'official', url: 'https://www.proginosko.com/leechblock/', checked: '2026-11-11' },
  dw: { label: 'Google Android Help: Digital Wellbeing (Bedtime mode)', type: 'official', url: 'https://support.google.com/android/answer/9346420', checked: '2026-11-11' },
  nhs: { label: 'NHS: Insomnia (reviewed 19 Mar 2024)', type: 'official', url: 'https://www.nhs.uk/conditions/insomnia/', checked: '2026-11-13' },
  igSleep: { label: 'Instagram Help Centre: Turn sleep mode on or off', type: 'official', url: 'https://help.instagram.com/688407339404755/', checked: '2026-11-11' },
  aao: { label: 'American Academy of Ophthalmology: Eye Strain (published 5 May 2023)', type: 'official', url: 'https://www.aao.org/eye-health/diseases/what-is-eye-strain', checked: '2026-11-12' },
  aaoScreens: { label: 'American Academy of Ophthalmology: Computers, Digital Devices, and Eye Strain (27 Jun 2024)', type: 'official', url: 'https://www.aao.org/eye-health/tips-prevention/computer-usage', checked: '2026-11-13' },
  nightLight: { label: 'Microsoft Support: Change display brightness and color in Windows (Night light)', type: 'official', url: 'https://support.microsoft.com/en-us/windows/change-display-brightness-and-color-in-windows-3f67a2f2-5c65-ceca-778b-5858fc007041', checked: '2026-11-12' },
  notif: { label: 'Google Android Help: Control notifications on Android', type: 'official', url: 'https://support.google.com/android/answer/9079661', checked: '2026-11-13' },
  fitz: { label: 'Fitz et al. (2019), Batching smartphone notifications can improve well-being, Computers in Human Behavior 101, 84–94 (Duke Scholars record)', type: 'third-party', url: 'https://scholars.duke.edu/publication/1402953', checked: '2026-11-13' },
  igLimit: { label: 'Instagram Help Centre: Set a daily time limit on Instagram', type: 'official', url: 'https://help.instagram.com/2049425491975359', checked: '2026-11-11' },
  unhook: { label: 'Unhook official site', type: 'official', url: 'https://unhook.app/', checked: '2026-11-11' },
  ytBreak: { label: 'YouTube Help: Take a break reminder', type: 'official', url: 'https://support.google.com/youtube/answer/9012523', checked: '2026-11-13' },
} satisfies Record<string, Source>;

export type HabitSource = keyof typeof HABIT_SOURCES;
/** One habit: `text` may contain links (trusted, written here). Every habit cites at least one source. */
export interface Habit { title: string; text: string; src: HabitSource[] }

export const HABIT_GROUPS: { id: string; title: string; icon: string; habits: Habit[] }[] = [
  { id: 'focus', title: 'Focus and study', icon: 'book-open', habits: [
    { title: 'Study in short blocks', text: 'Work for 25 minutes, take a break, and repeat. This is the Pomodoro Technique.', src: ['pomodoro'] },
    { title: 'Put your phone in another room', text: 'In a study of nearly 800 phone users, people whose phones were in another room did better on tests than people whose phones were on the desk, and slightly better than people who kept them in a pocket or bag.', src: ['ward'] },
    { title: 'Block distracting sites while you study', text: 'On your laptop, use <a href="/tools/leechblock-ng">LeechBlock NG</a> (<a href="/guides/g3">Guide 3</a>) to block sites for the length of your study block.', src: ['leech'] },
  ] },
  { id: 'sleep', title: 'Sleep', icon: 'moon', habits: [
    { title: 'Turn on Bedtime mode', text: 'On a schedule, your screen turns grayscale and Do Not Disturb can switch on. See <a href="/guides/g1">Guide 1</a>.', src: ['dw'] },
    { title: 'No phone right before bed, same wake-up time every day', text: 'The NHS advises not using devices like smartphones right before going to bed, and getting up at the same time every day.', src: ['nhs'] },
    { title: 'Mute Instagram at night', text: 'Instagram <a href="/tools/instagram-time-tools">Sleep mode</a> mutes its notifications during your sleep hours. See <a href="/guides/g2">Guide 2</a>.', src: ['igSleep'] },
  ] },
  { id: 'eyes', title: 'Eye strain', icon: 'eye', habits: [
    { title: 'Follow the 20-20-20 rule', text: 'Every 20 minutes, look at something at least 20 feet away for at least 20 seconds. Eye strain "does not injure the eye and does not cause permanent damage", and a room that is too bright or too dark can also tire your eyes.', src: ['aao'] },
    { title: 'Sit at arm\'s length and blink', text: 'Sit about 25 inches (about an arm\'s length) from the screen, and make a conscious effort to blink often.', src: ['aaoScreens'] },
    { title: 'Warm the screen at night on Windows', text: 'Turn on <strong>Night light</strong> (Settings → System → Display) and schedule it from sunset to sunrise.', src: ['nightLight'] },
  ] },
  { id: 'notifications', title: 'Notifications', icon: 'bell-off', habits: [
    { title: 'Turn off app notifications you don\'t need', text: 'On Android: Settings → Notifications → App notifications, tap the app and turn its notifications off.', src: ['notif'] },
    { title: 'Check the rest in batches', text: 'In a 2019 experiment, people who got their notifications in batches three times a day felt more attentive, more productive, in a better mood and more in control of their phones.', src: ['fitz'] },
  ] },
  { id: 'social', title: 'Social media', icon: 'smartphone', habits: [
    { title: 'Set a daily limit on Instagram', text: 'Instagram can remind you when you\'ve reached the time you set. See <a href="/guides/g2">Guide 2</a>.', src: ['igLimit'] },
    { title: 'Make YouTube less endless', text: '<a href="/tools/unhook">Unhook</a> hides Shorts and recommendations on your laptop (<a href="/guides/g4">Guide 4</a>). On your phone, YouTube\'s "Remind me to take a break" pauses your video after the time you choose.', src: ['unhook', 'ytBreak'] },
  ] },
];
