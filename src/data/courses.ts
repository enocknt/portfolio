import type { Locale } from './site';

export type Course = {
  name: string;
  issuer?: string;
  year?: string;
  highlight?: boolean;
};

// Full list from the résumé's "Courses and Qualifications" section. `highlight: true` marks
// the ones shown on the home page preview; the full list lives on the dedicated /cursos page.
export const courses: Record<Locale, Course[]> = {
  pt: [
    { name: 'Inteligência Artificial: eleve sua produtividade e acelere sua carreira', issuer: 'Escola Conquer', year: '2024', highlight: true },
    { name: 'Trilha Digital | Coders 24 | Data Science', issuer: 'Ada Tech', year: '2024', highlight: true },
    { name: 'Scrum Fundamentals Certified (SFC)', issuer: 'SCRUMstudy', year: '2021', highlight: true },
    { name: 'Desvendando a Indústria 4.0', issuer: 'SENAI-RN', year: '2018', highlight: true },
    { name: 'Propriedade Intelectual', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Tecnologia da Informação e Comunicação', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Lógica de Programação', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Criatividade e Inovação', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Redes de Acesso', issuer: 'IFRN', year: '2013' },
    { name: 'Competências Transversais em Empreendedorismo', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Educação Ambiental', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Iniciação Profissional em Legislação Trabalhista', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Programador de Computador', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Propriedade Intelectual', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Redes de Computadores', issuer: 'IFRN', year: '2008' },
    { name: 'Informática Básica', issuer: 'Protec', year: '2007' }
  ],
  en: [
    { name: 'Artificial Intelligence: Increase Your Productivity and Accelerate Your Career', issuer: 'Conquer School', year: '2024', highlight: true },
    { name: 'Digital Track | Coders 24 | Data Science', issuer: 'Ada Tech', year: '2024', highlight: true },
    { name: 'Scrum Fundamentals Certified (SFC)', issuer: 'SCRUMstudy', year: '2021', highlight: true },
    { name: 'Unraveling Industry 4.0', issuer: 'SENAI-RN', year: '2018', highlight: true },
    { name: 'Intellectual Property', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Information and Communication Technology', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Programming Logic', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Creativity and Innovation', issuer: 'SENAI-RN', year: '2018' },
    { name: 'Access Networks', issuer: 'IFRN', year: '2013' },
    { name: 'Transversal Skills in Entrepreneurship', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Environmental Education', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Professional Initiation in Labor Legislation', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Computer Programmer', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Intellectual Property', issuer: 'SENAI-RN', year: '2011' },
    { name: 'Computer Network', issuer: 'IFRN', year: '2008' },
    { name: 'Basic Computing', issuer: 'Protec', year: '2007' }
  ]
};
