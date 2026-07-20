export type Locale = 'pt' | 'en';

export const siteMeta = {
  domain: 'enock.com.br',
  blogUrl: 'https://dev.to/enocknt',
  avatarUrl: '/avatar.webp',
  email: 'enocknt@gmail.com',
  socials: {
    github: 'https://github.com/enocknt',
    linkedin: 'https://www.linkedin.com/in/enocknt/'
  }
};

export const site: Record<Locale, {
  name: string;
  role: string;
  headline: string;
  location: string;
  summary: string;
  summaryExtra: string;
}> = {
  pt: {
    name: 'Enock Gomes Neto',
    role: 'Engenheiro de Software Master',
    headline: 'TV 3.0 · Sistemas Embarcados · Android · C++ · Linux · Radiodifusão Digital',
    location: 'Natal, Rio Grande do Norte, Brasil',
    summary:
      'Engenheiro de Software com mais de 10 anos de experiência no desenvolvimento de soluções robustas em sistemas embarcados, Android, aplicações web e inteligência artificial. Atualmente atuo no desenvolvimento da TV 3.0 no Brasil, contribuindo para a próxima geração de interatividade e transmissão digital, baseada em padrões avançados e tecnologias de ponta.',
    summaryExtra:
      'Ao longo da carreira participei de projetos estratégicos como o middleware Ginga DTV Play (TV Digital 2.5), atuando nos subsistemas Ginga-NCL, Ginga-HTML5 e Ginga-CCWS. Tenho histórico de colaboração com projetos de software livre como Android, GStreamer e WebKit — e valorizo fortemente o ecossistema open source como base de inovação e aprendizado contínuo.'
  },
  en: {
    name: 'Enock Gomes Neto',
    role: 'Master Software Engineer',
    headline: 'TV 3.0 · Embedded Systems · Android · C++ · Linux · Digital Broadcasting',
    location: 'Natal, Rio Grande do Norte, Brazil',
    summary:
      'Software Engineer with over 10 years of experience building robust solutions in embedded systems, Android, web applications and artificial intelligence. I currently work on TV 3.0 in Brazil, contributing to the next generation of interactivity and digital broadcasting based on advanced standards and cutting-edge technology.',
    summaryExtra:
      "Throughout my career, I've taken part in strategic projects such as the Ginga DTV Play middleware (Digital TV 2.5), working on the Ginga-NCL, Ginga-HTML5 and Ginga-CCWS subsystems. My open source track record includes contributions to Android, GStreamer and WebKit; while I'm not an active contributor at the moment, I strongly value and support the ecosystem as a foundation for innovation and continuous learning."
  }
};

// Curated topic list for the JSON-LD Person `knowsAbout` field — kept focused
// (not the full skills list) so search engines and AI models read a clear expertise signal.
export const expertise: Record<Locale, string[]> = {
  pt: [
    'TV 3.0', 'Radiodifusão Digital', 'Sistemas Embarcados', 'Middleware Ginga',
    'ATSC 3.0', 'ISDB-T', 'Android (NDK)', 'C++', 'Linux Embarcado',
    'GStreamer', 'FFmpeg', 'Inteligência Artificial'
  ],
  en: [
    'TV 3.0', 'Digital Broadcasting', 'Embedded Systems', 'Ginga Middleware',
    'ATSC 3.0', 'ISDB-T', 'Android (NDK)', 'C++', 'Embedded Linux',
    'GStreamer', 'FFmpeg', 'Artificial Intelligence'
  ]
};

export const skills: Record<Locale, { group: string; items: string[] }[]> = {
  pt: [
    {
      group: 'Linguagens',
      items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'C#']
    },
    {
      group: 'Embarcados & TV Digital',
      items: ['Linux Embarcado', 'Android (NDK)', 'Android Studio', 'Gradle', 'ESP32', 'ESP8266', 'Raspberry Pi', 'Ginga (NCL/HTML5/CCWS)', 'ATSC 3.0', 'ISDB-T']
    },
    {
      group: 'Multimídia',
      items: ['GStreamer', 'FFmpeg', 'GPAC/MP4Box', 'Bento4', 'Shaka']
    },
    {
      group: 'Web & Backend',
      items: ['React', 'Angular', 'jQuery', 'Node.js', 'FastAPI', 'Flask', 'Django', 'Spring', 'PostgreSQL', 'MySQL', 'MariaDB', 'SQLite', 'MongoDB']
    },
    {
      group: 'Infra & Dados',
      items: ['Docker', 'Kubernetes', 'Git', 'SVN', 'CI/CD', 'PyTorch', 'Keras', 'Pandas', 'NumPy', 'Matplotlib']
    },
    {
      group: 'Idiomas',
      items: ['Português — nativo', 'Inglês — intermediário']
    }
  ],
  en: [
    {
      group: 'Languages',
      items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'C#']
    },
    {
      group: 'Embedded & Digital TV',
      items: ['Embedded Linux', 'Android (NDK)', 'Android Studio', 'Gradle', 'ESP32', 'ESP8266', 'Raspberry Pi', 'Ginga (NCL/HTML5/CCWS)', 'ATSC 3.0', 'ISDB-T']
    },
    {
      group: 'Multimedia',
      items: ['GStreamer', 'FFmpeg', 'GPAC/MP4Box', 'Bento4', 'Shaka']
    },
    {
      group: 'Web & Backend',
      items: ['React', 'Angular', 'jQuery', 'Node.js', 'FastAPI', 'Flask', 'Django', 'Spring', 'PostgreSQL', 'MySQL', 'MariaDB', 'SQLite', 'MongoDB']
    },
    {
      group: 'Infra & Data',
      items: ['Docker', 'Kubernetes', 'Git', 'SVN', 'CI/CD', 'PyTorch', 'Keras', 'Pandas', 'NumPy', 'Matplotlib']
    },
    {
      group: 'Spoken Languages',
      items: ['Portuguese — native', 'English — intermediate']
    }
  ]
};

export const stats: Record<Locale, { label: string; value: string }[]> = {
  pt: [
    { value: '10+', label: 'anos de experiência' },
    { value: 'Master', label: 'nível atual na carreira' },
    { value: 'TV 3.0', label: 'foco atual em radiodifusão digital' }
  ],
  en: [
    { value: '10+', label: 'years of experience' },
    { value: 'Master', label: 'current career level' },
    { value: 'TV 3.0', label: 'current focus in digital broadcasting' }
  ]
};
