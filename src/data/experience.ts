import type { Locale } from './site';

export type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tech: string[];
};

export const experience: Record<Locale, Experience[]> = {
  pt: [
    {
      role: 'Engenheiro de Software Master',
      company: 'MoPA Embedded Systems',
      period: 'agosto de 2021 — atual',
      bullets: [
        'Desenvolvimento da próxima geração da TV Digital Brasileira (TV 3.0), com foco em tecnologias baseadas no padrão internacional ATSC 3.0, interoperabilidade, interatividade e transmissão avançada.',
        'Evolução do middleware Ginga DTV Play, abrangendo os subsistemas Ginga-NCL, Ginga-HTML5 e Ginga-CCWS, alinhado aos padrões ABNT NBR 15606.',
        'Criação da suíte oficial de testes do Fórum Brasileiro de TV Digital (SBTVD) para validação de conformidade do Ginga DTV Play.',
        'Implementação do Ginga-CCWS, responsável por aplicações de segunda tela e gerenciamento de metadados dos canais de radiodifusão.',
        'Implementação do Ginga-HTML5, voltado à execução de aplicações interativas baseadas em HTML5 para TVs digitais.',
        'Contribuições no Ginga-NCL, middleware interativo utilizado no padrão ISDB-T (Sistema Nipo-Brasileiro de TV Digital Terrestre), adotado em milhões de dispositivos no Brasil e América Latina.',
        'Desenvolvimento de soluções de pagamento para dispositivos SmartPOS, incluindo integração com Pix Saque e emissão de boletos.'
      ],
      tech: ['C++', 'Java', 'Android (NDK)', 'Linux Embarcado', 'FFmpeg', 'GStreamer', 'JSON']
    },
    {
      role: 'Engenheiro de Software Sênior',
      company: 'MoPA Embedded Systems',
      period: 'janeiro de 2019 — julho de 2021',
      bullets: [
        'Desenvolvimento do Ginga DTV Play, incluindo os subsistemas Ginga-NCL, Ginga-HTML5 e Ginga-CCWS.',
        'Criação e manutenção da suíte oficial de testes do Fórum Brasileiro de TV Digital (SBTVD) para validação da conformidade do middleware.',
        'Desenvolvimento do Ginga-CCWS, responsável por aplicações de segunda tela e gerenciamento de metadados dos canais de radiodifusão.',
        'Contribuições no Ginga-HTML5, voltado à execução de aplicações interativas baseadas em HTML5.',
        'Evoluções no Ginga-NCL, middleware utilizado no padrão ISDB-T adotado por milhões de dispositivos no Brasil e América Latina.'
      ],
      tech: ['C++', 'Java', 'HTML5', 'FFmpeg', 'GStreamer', 'Linux Embarcado', 'JSON']
    },
    {
      role: 'Engenheiro de Software Pleno',
      company: 'MoPA Embedded Systems',
      period: 'junho de 2016 — dezembro de 2018',
      bullets: [
        'Manutenção e evolução do middleware Ginga-NCL, utilizado para aplicações interativas no padrão ISDB-T.',
        'Desenvolvimento do Zapper, sistema operacional baseado em Linux para controle e gerenciamento de dispositivos de TV Digital.'
      ],
      tech: ['C', 'C++', 'Linux Embarcado', 'Shell Script', 'NCL', 'FFmpeg']
    },
    {
      role: 'Engenheiro de Software Júnior',
      company: 'MoPA Embedded Systems',
      period: 'janeiro de 2014 — maio de 2016',
      bullets: [
        'Desenvolvimento contínuo do Ginga-NCL para dispositivos ISDB-T (set-top boxes, TVs e portáteis).',
        'Participação na criação do Zapper, sistema operacional baseado em Linux para dispositivos de TV Digital.',
        'Desenvolvimento da ferramenta TSRecorder, utilizada para gravação e análise de fluxos de canais de radiodifusão digital.'
      ],
      tech: ['C++', 'Linux Embarcado', 'FFmpeg', 'MPEG-TS']
    },
    {
      role: 'Desenvolvedor de Software (Estágio)',
      company: 'MoPA Embedded Systems',
      period: 'maio de 2013 — dezembro de 2013',
      bullets: [
        'Desenvolvimento do ICDi, módulo de extensão da Plataforma ICD para gerenciamento de programas interativos de TV Digital com o middleware Ginga.',
        'Manutenção da Plataforma de Intercâmbio de Conteúdos Digitais (ICD), apoiando canais públicos e universitários na organização e distribuição de conteúdos locais em rede.'
      ],
      tech: ['Java', 'Web Services', 'Ginga']
    },
    {
      role: 'Desenvolvedor de Sistemas Web (Estágio)',
      company: 'Suisse Color',
      period: 'junho de 2012 — maio de 2013',
      bullets: [
        'Desenvolvimento da Área Profissional Suisse Color, plataforma online de gerenciamento de fotos voltada para fotógrafos parceiros.',
        'Criação do sistema de Impressão On-line, solução de revelação digital de fotos com integração ao fluxo de produção da empresa.'
      ],
      tech: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL', 'Apache']
    },
    {
      role: 'Desenvolvedor de Sistemas Web (Estágio)',
      company: 'RMB Informática',
      period: 'julho de 2011 — junho de 2012',
      bullets: [
        'Desenvolvimento de soluções Web e Desktop personalizadas para empresas parceiras de diversos setores.',
        'Participação no desenvolvimento do Sistema de Gestão Empresarial (ERP) da RMB, integrando módulos administrativos e financeiros.'
      ],
      tech: ['PHP', 'Delphi', 'JavaScript', 'HTML', 'MySQL', 'Firebird']
    }
  ],
  en: [
    {
      role: 'Master Software Engineer',
      company: 'MoPA Embedded Systems',
      period: 'August 2021 — present',
      bullets: [
        "Leading development efforts for Brazil's next-generation Digital TV system (TV 3.0), based on the ATSC 3.0 standard, enabling advanced transmission, interoperability, and interactive features.",
        'Evolving the Ginga DTV Play middleware, including core components such as Ginga-NCL, Ginga-HTML5, and Ginga-CCWS, in compliance with ABNT NBR 15606 specifications.',
        'Designing and implementing the official test suite for the Brazilian Digital TV Forum (SBTVD), used for validating Ginga DTV Play compliance.',
        'Developing the Ginga-CCWS subsystem, responsible for second-screen applications and broadcast metadata management.',
        'Building the Ginga-HTML5 subsystem to support rich HTML5-based interactive TV applications.',
        'Contributing to the Ginga-NCL engine, the interactive middleware adopted in the ISDB-T standard used across Brazil and Latin America.',
        'Developing payment system solutions for SmartPOS (Smart Point of Sale) devices, including integration with Pix Saque and Boleto generation.'
      ],
      tech: ['C++', 'Java', 'Android (NDK)', 'Embedded Linux', 'FFmpeg', 'GStreamer', 'JSON']
    },
    {
      role: 'Senior Software Engineer',
      company: 'MoPA Embedded Systems',
      period: 'January 2019 — July 2021',
      bullets: [
        'Participated in the development of Ginga DTV Play, including its core components: Ginga-NCL, Ginga-HTML5, and Ginga-CCWS.',
        'Built and maintained the official test suite used by the Brazilian Digital TV Forum (SBTVD) for validation and certification of interactive middleware.',
        'Worked on the Ginga-CCWS subsystem, enabling second-screen applications and managing broadcast metadata.',
        'Contributed to Ginga-HTML5 for executing rich HTML5-based applications in digital broadcasting environments.',
        'Maintained and enhanced the Ginga-NCL engine adopted by ISDB-T (Integrated Services Digital Broadcasting – Terrestrial) devices in Brazil and other Latin American countries.'
      ],
      tech: ['C++', 'Java', 'HTML5', 'FFmpeg', 'GStreamer', 'Embedded Linux', 'JSON']
    },
    {
      role: 'Mid-Level Software Engineer',
      company: 'MoPA Embedded Systems',
      period: 'June 2016 — December 2018',
      bullets: [
        'Enhanced the Ginga-NCL middleware, enabling interactive digital TV applications in ISDB-T environments.',
        'Developed and maintained Zapper, a Linux-based operating system for managing and controlling set-top boxes.'
      ],
      tech: ['C', 'C++', 'Embedded Linux', 'Shell Script', 'NCL', 'FFmpeg']
    },
    {
      role: 'Junior Software Engineer',
      company: 'MoPA Embedded Systems',
      period: 'January 2014 — May 2016',
      bullets: [
        'Contributed to the development of the Ginga-NCL middleware used in ISDB-T set-top boxes and digital TVs.',
        'Participated in the creation of Zapper, a Linux-based OS tailored for digital TV devices.',
        'Developed TSRecorder, a tool for recording digital broadcasting streams for testing and analysis.'
      ],
      tech: ['C++', 'Embedded Linux', 'FFmpeg', 'MPEG-TS']
    },
    {
      role: 'Software Developer (Internship)',
      company: 'MoPA Embedded Systems',
      period: 'May 2013 — December 2013',
      bullets: [
        'Developed ICDi, a software extension for the ICD platform used in managing interactive TV programs with the Ginga middleware.',
        'Maintained the Digital Content Exchange Platform (ICD), supporting public and university broadcasters in organizing and sharing localized content.'
      ],
      tech: ['Java', 'Web Services', 'Ginga']
    },
    {
      role: 'Web Systems Developer (Internship)',
      company: 'Suisse Color',
      period: 'June 2012 — May 2013',
      bullets: [
        'Developed the "Área Profissional" platform, enabling professional photographers to manage and submit photos online.',
        'Built the "Impressão On-line" system, allowing customers to order photo prints through an integrated digital workflow.'
      ],
      tech: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL', 'Apache']
    },
    {
      role: 'Web Systems Developer (Internship)',
      company: 'RMB Informática',
      period: 'July 2011 — June 2012',
      bullets: [
        'Delivered tailored Web and Desktop systems for business clients across various industries.',
        "Helped design and build the company's ERP system, including financial and administrative modules."
      ],
      tech: ['PHP', 'Delphi', 'JavaScript', 'HTML', 'MySQL', 'Firebird']
    }
  ]
};
