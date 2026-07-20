export const icons = {
  code: 'M14.25 6.75 20.25 12l-6 5.25M9.75 6.75 3.75 12l6 5.25',
  briefcase: 'M3.75 8.25h16.5A1.5 1.5 0 0 1 21.75 9.75v9a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5v-9a1.5 1.5 0 0 1 1.5-1.5Zm3-1.5a1.5 1.5 0 0 1 1.5-1.5h7.5a1.5 1.5 0 0 1 1.5 1.5v1.5H6.75V6.75Z',
  cap: 'm12 3 9.5 4.75L12 12.5 2.5 7.75 12 3Zm-6.5 6.13v4.62c0 1.24 2.91 2.25 6.5 2.25s6.5-1.01 6.5-2.25V9.13M21.5 8v6',
  folder: 'M3.75 6.75A1.5 1.5 0 0 1 5.25 5.25h4.19c.4 0 .78.16 1.06.44l1.31 1.31h7.94a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V6.75Z',
  pencil: 'M16.86 4.49a1.75 1.75 0 0 1 2.475 2.474l-9.9 9.9-3.535.707.707-3.536 9.9-9.9Z M14.75 6.6l2.65 2.65',
  mail: 'M3.75 5.25h16.5A1.5 1.5 0 0 1 21.75 6.75v10.5a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5V6.75a1.5 1.5 0 0 1 1.5-1.5Zm.4 1.5 7.85 5.9 7.85-5.9',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c-2.2 0-4-4.03-4-9s1.8-9 4-9 4 4.03 4 9-1.8 9-4 9ZM3.3 9h17.4M3.3 15h17.4',
  chip: 'M8.25 3.75v2.25m3.75-2.25v2.25m3.75-2.25v2.25M8.25 18v2.25m3.75-2.25v2.25m3.75-2.25v2.25M3.75 8.25H6m-2.25 3.75H6m-2.25 3.75H6M18 8.25h2.25M18 12h2.25M18 15.75h2.25M6.75 6.75h10.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5H6.75a1.5 1.5 0 0 1-1.5-1.5v-7.5a1.5 1.5 0 0 1 1.5-1.5Z',
  play: 'M5.25 5.65c0-.9.98-1.46 1.76-1.01l11.3 6.35c.8.45.8 1.6 0 2.05L7 19.4c-.78.45-1.76-.1-1.76-1.01V5.65Z',
  server: 'M4.5 4.5h15a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75Zm0 8.25h15a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75ZM7.5 7.5h.008M7.5 15.75h.008',
  check: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  spark: 'm12 3 1.6 4.9L18 9.5l-4.4 1.6L12 16l-1.6-4.9L6 9.5l4.4-1.6L12 3Zm7.5 10.5.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z',
  arrowUp: 'M12 19V5m0 0-6 6m6-6 6 6',
  calendar: 'M6.75 3v2.25M17.25 3v2.25M3.75 8.25h16.5M4.5 6h15a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75v-12A.75.75 0 0 1 4.5 6Z',
  download: 'M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4.5 17.25v2.25a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2.25',
  star: 'm12 2.75 2.6 5.27 5.82.85-4.21 4.1 1 5.8L12 15.9l-5.21 2.87 1-5.8-4.21-4.1 5.82-.85L12 2.75Z',
  signal: 'M12 18.75h.008M8.11 15.11a5.5 5.5 0 0 1 7.78 0M4.93 11.93a10 10 0 0 1 14.14 0',
  ballot: 'M4.5 8.25h15v11.25a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5V8.25Z M3 8.25h18M9 12.75l2.25 2.25L15 10.5'
};

export type IconName = keyof typeof icons;

export const iconColor: Record<IconName, string> = {
  code: 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400',
  briefcase: 'bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400',
  cap: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
  folder: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  pencil: 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
  mail: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400',
  globe: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400',
  chip: 'bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400',
  play: 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
  server: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  check: 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400',
  spark: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
  arrowUp: 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900',
  calendar: 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400',
  signal: 'bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400',
  ballot: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400'
};
