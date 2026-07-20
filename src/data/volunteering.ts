import type { Locale } from './site';

export type VolunteeringEntry = {
  role: string;
  institution: string;
  year: string;
};

// From the résumé's "Additional Information" section.
export const volunteering: Record<Locale, VolunteeringEntry[]> = {
  pt: [
    { role: 'Presidente da Mesa Receptora de Votos — Eleições Municipais', institution: 'Justiça Eleitoral', year: '2024' },
    { role: 'Presidente da Mesa Receptora de Votos — Eleições Municipais', institution: 'Justiça Eleitoral', year: '2022' },
    { role: 'Presidente da Mesa Receptora de Votos — Eleições Municipais', institution: 'Justiça Eleitoral', year: '2020' },
    { role: 'Presidente da Mesa Receptora de Votos — Eleições Municipais', institution: 'Justiça Eleitoral', year: '2018' }
  ],
  en: [
    { role: 'President of the Receiving Board of Votes — Municipal Elections', institution: 'Electoral Justice', year: '2024' },
    { role: 'President of the Receiving Board of Votes — Municipal Elections', institution: 'Electoral Justice', year: '2022' },
    { role: 'President of the Receiving Board of Votes — Municipal Elections', institution: 'Electoral Justice', year: '2020' },
    { role: 'President of the Receiving Board of Votes — Municipal Elections', institution: 'Electoral Justice', year: '2018' }
  ]
};
