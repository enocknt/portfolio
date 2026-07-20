import type { Locale } from '../data/site';

export const ui: Record<Locale, {
  htmlLang: string;
  dateLocale: string;
  nav: { home: string; projects: string; blog: string };
  hero: { ctaProjects: string; ctaContact: string; ctaResume: string };
  sections: {
    stackEyebrow: string; stackTitle: string;
    experienceEyebrow: string; experienceTitle: string;
    educationEyebrow: string; educationTitle: string;
    coursesEyebrow: string; coursesTitle: string;
    projectsEyebrow: string; projectsTitle: string; seeAll: string;
    blogEyebrow: string; blogTitle: string; seeBlog: string;
    volunteeringEyebrow: string; volunteeringTitle: string;
    contactEyebrow: string; contactTitle: string;
  };
  projectKinds: { 'open-source': string; professional: string; placeholder: string };
  langToggleLabel: string;
  currentLabel: string;
  blog: { empty: string; viewBlog: string };
  contact: { intro: string; copyEmail: string; copied: string };
  skipToContent: string;
  themeToggleLabel: string;
}> = {
  pt: {
    htmlLang: 'pt-BR',
    dateLocale: 'pt-BR',
    nav: { home: 'Início', projects: 'Projetos', blog: 'Blog' },
    hero: { ctaProjects: 'Ver projetos', ctaContact: 'Contato', ctaResume: 'Currículo' },
    sections: {
      stackEyebrow: 'Stack',
      stackTitle: 'Skills',
      experienceEyebrow: 'Trajetória',
      experienceTitle: 'Experiência',
      educationEyebrow: 'Estudos',
      educationTitle: 'Formação Acadêmica',
      coursesEyebrow: 'Formação Complementar',
      coursesTitle: 'Cursos',
      projectsEyebrow: 'Construções',
      projectsTitle: 'Projetos',
      seeAll: 'Ver todos →',
      blogEyebrow: 'Anotações',
      blogTitle: 'Últimos posts',
      seeBlog: 'Ver blog →',
      volunteeringEyebrow: 'Fora do código',
      volunteeringTitle: 'Atuação Cívica',
      contactEyebrow: 'Fale comigo',
      contactTitle: 'Contato'
    },
    projectKinds: {
      'open-source': 'Open source',
      professional: 'Projeto profissional',
      placeholder: 'Em breve'
    },
    langToggleLabel: 'EN',
    currentLabel: 'Atual',
    blog: {
      empty: 'Ainda não publiquei nada por lá — quando publicar, os posts aparecem aqui automaticamente.',
      viewBlog: 'Ver blog'
    },
    contact: {
      intro: 'Tenho interesse em novas oportunidades e colaborações em sistemas embarcados, TV Digital e software livre. Fico à disposição — ou me encontre nos canais abaixo.',
      copyEmail: 'Copiar e-mail',
      copied: 'Copiado!'
    },
    skipToContent: 'Pular para o conteúdo',
    themeToggleLabel: 'Alternar tema'
  },
  en: {
    htmlLang: 'en',
    dateLocale: 'en-US',
    nav: { home: 'Home', projects: 'Projects', blog: 'Blog' },
    hero: { ctaProjects: 'View projects', ctaContact: 'Contact', ctaResume: 'Resume' },
    sections: {
      stackEyebrow: 'Stack',
      stackTitle: 'Skills',
      experienceEyebrow: 'Career',
      experienceTitle: 'Experience',
      educationEyebrow: 'Education',
      educationTitle: 'Academic Background',
      coursesEyebrow: 'Continuing Education',
      coursesTitle: 'Courses',
      projectsEyebrow: 'Builds',
      projectsTitle: 'Projects',
      seeAll: 'See all →',
      blogEyebrow: 'Notes',
      blogTitle: 'Latest posts',
      seeBlog: 'View blog →',
      volunteeringEyebrow: 'Beyond code',
      volunteeringTitle: 'Civic Engagement',
      contactEyebrow: 'Get in touch',
      contactTitle: 'Contact'
    },
    projectKinds: {
      'open-source': 'Open source',
      professional: 'Professional project',
      placeholder: 'Coming soon'
    },
    langToggleLabel: 'PT',
    currentLabel: 'Current',
    blog: {
      empty: "I haven't published anything yet — new posts will show up here automatically once I do.",
      viewBlog: 'View blog'
    },
    contact: {
      intro: "I'm interested in new opportunities and collaborations in embedded systems, Digital TV and open source. Feel free to reach out — or find me on the channels below.",
      copyEmail: 'Copy email',
      copied: 'Copied!'
    },
    skipToContent: 'Skip to content',
    themeToggleLabel: 'Toggle theme'
  }
};
