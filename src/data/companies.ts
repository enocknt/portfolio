export const companyBadge: Record<string, { initial: string; color: string; border: string; logo?: string }> = {
  'MoPA Embedded Systems': {
    initial: 'M',
    color: 'bg-accent-500 text-white',
    border: 'border-l-accent-400 dark:border-l-accent-600',
    logo: '/logos/mopa.svg'
  },
  'Suisse Color': {
    initial: 'S',
    color: 'bg-sky-500 text-white',
    border: 'border-l-sky-400 dark:border-l-sky-600',
    logo: '/logos/suisse.png'
  },
  'RMB Informática': {
    initial: 'R',
    color: 'bg-amber-500 text-white',
    border: 'border-l-amber-400 dark:border-l-amber-600',
    logo: '/logos/rmb.png'
  }
};
