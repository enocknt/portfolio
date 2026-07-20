import type { Locale } from './site';

export type Project = {
  name: string;
  description: string;
  tags: string[];
  url?: string;
  linkLabel?: string;
  period?: string;
  kind: 'open-source' | 'professional' | 'placeholder';
  stars?: number;
};

export const projects: Record<Locale, Project[]> = {
  pt: [
    {
      name: 'GStreamer — correção no qtdemux',
      description:
        'Contribuição ao GStreamer, framework multimídia open source usado mundialmente em Linux, sistemas embarcados e aplicações de áudio/vídeo. Corrigi um identificador FourCC incorreto usado ao iterar sobre átomos sbgp em qtdemux_parse_traf(), que podia interromper a leitura prematuramente ou associar de forma incorreta grupos de criptografia de amostras (seig) em arquivos MP4/ISOBMFF protegidos. A correção foi revisada, mesclada oficialmente no repositório e reconhecida nominalmente nas notas de lançamento do GStreamer 1.26.4.',
      tags: ['C', 'GStreamer', 'MP4/ISOBMFF'],
      url: 'https://gitlab.freedesktop.org/gstreamer/gstreamer/-/merge_requests/9318',
      linkLabel: 'Ver Merge Request #9318',
      period: 'jul 2025 — ago 2025',
      kind: 'open-source'
    },
    {
      name: 'Ginga DTV Play / TV 3.0',
      description:
        'Middleware da TV Digital Brasileira (Ginga-NCL, Ginga-HTML5, Ginga-CCWS), evoluindo para a próxima geração baseada em ATSC 3.0. Inclui a suíte oficial de testes de conformidade do SBTVD.',
      tags: ['C++', 'Android (NDK)', 'ATSC 3.0', 'ISDB-T'],
      period: '2016 — atual',
      kind: 'professional'
    },
    {
      name: 'Zapper',
      description: 'Sistema operacional baseado em Linux para controle e gerenciamento de dispositivos de TV Digital (set-top boxes).',
      tags: ['C', 'C++', 'Linux Embarcado'],
      period: '2014 — 2018',
      kind: 'professional'
    },
    {
      name: 'Portal ICDi',
      description:
        'Repositório público de aplicações interativas para TV Digital, compatível com o middleware Ginga — armazenamento, intercâmbio e execução via streaming sob demanda, conforme os padrões do Sistema Brasileiro de TV Digital. Contribui para a democratização do acesso a conteúdos educacionais, culturais e informativos.',
      tags: ['HTML', 'REST API', 'Ginga'],
      url: 'https://gingabr.comunicacoes.gov.br',
      linkLabel: 'Visitar site',
      period: 'mai 2013 — dez 2013',
      kind: 'professional'
    }
  ],
  en: [
    {
      name: 'GStreamer — qtdemux fix',
      description:
        'Contribution to GStreamer, an open source multimedia framework used worldwide on Linux, embedded systems and audio/video applications. Fixed an incorrect FourCC identifier used when iterating over sbgp atoms in qtdemux_parse_traf(), which could end the loop prematurely or misassociate sample encryption groups (seig) in protected MP4/ISOBMFF files. The fix was reviewed, merged upstream, and credited by name in the GStreamer 1.26.4 release notes.',
      tags: ['C', 'GStreamer', 'MP4/ISOBMFF'],
      url: 'https://gitlab.freedesktop.org/gstreamer/gstreamer/-/merge_requests/9318',
      linkLabel: 'View Merge Request #9318',
      period: 'Jul 2025 — Aug 2025',
      kind: 'open-source'
    },
    {
      name: 'Ginga DTV Play / TV 3.0',
      description:
        'Brazilian Digital TV middleware (Ginga-NCL, Ginga-HTML5, Ginga-CCWS), evolving into the next generation based on ATSC 3.0. Includes the official SBTVD conformance test suite.',
      tags: ['C++', 'Android (NDK)', 'ATSC 3.0', 'ISDB-T'],
      period: '2016 — present',
      kind: 'professional'
    },
    {
      name: 'Zapper',
      description: 'Linux-based operating system for controlling and managing Digital TV set-top box devices.',
      tags: ['C', 'C++', 'Embedded Linux'],
      period: '2014 — 2018',
      kind: 'professional'
    },
    {
      name: 'ICDi Portal',
      description:
        'Public repository of interactive Digital TV applications compatible with the Ginga middleware — storage, exchange and on-demand streaming execution, following the Brazilian Digital TV System standards. Helps broaden access to educational, cultural and informational content.',
      tags: ['HTML', 'REST API', 'Ginga'],
      url: 'https://gingabr.comunicacoes.gov.br',
      linkLabel: 'Visit site',
      period: 'May 2013 — Dec 2013',
      kind: 'professional'
    }
  ]
};
