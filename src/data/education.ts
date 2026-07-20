import type { Locale } from './site';

export type Education = {
  school: string;
  degree: string;
  period: string;
  logo?: string;
};

export const education: Record<Locale, Education[]> = {
  pt: [
    {
      school: 'Universidade Federal do Rio Grande do Norte',
      degree: 'Graduação em Tecnologia da Informação',
      period: '2025 — em andamento',
      logo: '/logos/ufrn.png'
    },
    {
      school: 'Universidade Federal do Rio Grande do Norte',
      degree: 'Graduação em Ciências e Tecnologia',
      period: '2018 — 2021',
      logo: '/logos/ufrn.png'
    },
    {
      school: 'Universidade Estácio de Sá',
      degree: 'Graduação em Tecnologia em Análise e Desenvolvimento de Sistemas',
      period: '2019 — 2021',
      logo: '/logos/estacio.png'
    },
    {
      school: 'Descomplica Faculdade Digital',
      degree: 'Pós-graduação em Análise e Desenvolvimento de Programas',
      period: '2022 — 2023',
      logo: '/logos/descomplica.png'
    },
    {
      school: 'Descomplica Faculdade Digital',
      degree: 'Pós-graduação em Projetos de Aplicativos Móveis Multiplataforma',
      period: '2022 — 2023',
      logo: '/logos/descomplica.png'
    },
    {
      school: 'Universidade Federal do Rio Grande do Norte',
      degree: 'Curso Técnico de Formação de Programadores da Metrópole Digital',
      period: '2011',
      logo: '/logos/imd.png'
    },
    {
      school: 'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte',
      degree: 'Curso Técnico de Nível Médio Integrado em Informática',
      period: '2011',
      logo: '/logos/ifrn.png'
    }
  ],
  en: [
    {
      school: 'Federal University of Rio Grande do Norte',
      degree: "Bachelor's Degree in Information Technology",
      period: '2025 — ongoing',
      logo: '/logos/ufrn.png'
    },
    {
      school: 'Federal University of Rio Grande do Norte',
      degree: "Interdisciplinary Bachelor's Degree in Science and Technology",
      period: '2018 — 2021',
      logo: '/logos/ufrn.png'
    },
    {
      school: 'Estácio de Sá University',
      degree: 'Associate Degree in Technology in Systems Analysis and Development',
      period: '2019 — 2021',
      logo: '/logos/estacio.png'
    },
    {
      school: 'Descomplica Digital College',
      degree: 'Postgraduate Degree in Program Analysis and Development',
      period: '2022 — 2023',
      logo: '/logos/descomplica.png'
    },
    {
      school: 'Descomplica Digital College',
      degree: 'Postgraduate Degree in Multiplatform Mobile Application Projects',
      period: '2022 — 2023',
      logo: '/logos/descomplica.png'
    },
    {
      school: 'Federal University of Rio Grande do Norte',
      degree: 'Technical Training Course for Programmers in Web Programming',
      period: '2011',
      logo: '/logos/imd.png'
    },
    {
      school: 'Federal Institute of Education, Science and Technology of Rio Grande do Norte',
      degree: 'Integrated Middle Level Technical Course in Computing',
      period: '2011',
      logo: '/logos/ifrn.png'
    }
  ]
};
