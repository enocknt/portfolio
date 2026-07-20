import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const packageDir = join(process.cwd(), 'node_modules/simple-icons/');
const iconsDir = join(packageDir, 'icons/');
const simpleIconsData = JSON.parse(readFileSync(join(packageDir, 'data/simple-icons.json'), 'utf-8'));

// Exact brand-mark matches.
// Plus a few "closest available" stand-ins where no dedicated logo exists:
// Java -> OpenJDK (the reference open-source JDK), C# -> .NET (its primary runtime/ecosystem),
// ESP32 -> Espressif (the chip's manufacturer). Ginga, ATSC 3.0 and ISDB-T have no brand of
// their own (they're broadcast standards, not products/companies) — see customIcons below for
// the generic signal glyph used for those instead of a misleading logo substitution.
const slugMap: Record<string, string> = {
  C: 'c',
  'C++': 'cplusplus',
  Java: 'openjdk',
  'C#': 'dotnet',
  Python: 'python',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  PHP: 'php',
  HTML5: 'html5',
  HTML: 'html5',
  'HTML/CSS': 'html5',
  Delphi: 'delphi',
  JSON: 'json',
  React: 'react',
  jQuery: 'jquery',
  Angular: 'angular',
  'Node.js': 'nodedotjs',
  FastAPI: 'fastapi',
  Flask: 'flask',
  Django: 'django',
  Spring: 'spring',
  Apache: 'apache',
  PostgreSQL: 'postgresql',
  MySQL: 'mysql',
  MongoDB: 'mongodb',
  SQLite: 'sqlite',
  MariaDB: 'mariadb',
  Docker: 'docker',
  Kubernetes: 'kubernetes',
  Git: 'git',
  SVN: 'subversion',
  PyTorch: 'pytorch',
  Keras: 'keras',
  Pandas: 'pandas',
  NumPy: 'numpy',
  'Linux Embarcado': 'linux',
  'Embedded Linux': 'linux',
  'Android (NDK)': 'android',
  'Android Studio': 'androidstudio',
  Gradle: 'gradle',
  ESP32: 'espressif',
  ESP8266: 'espressif',
  'Raspberry Pi': 'raspberrypi',
  FFmpeg: 'ffmpeg',
  GStreamer: 'gstreamer',
  'Shell Script': 'gnubash'
};

// Generic concept glyphs (not brand marks) for things with no logo of their own — either because
// they're standards/practices rather than products (Ginga, ATSC 3.0, ISDB-T, CI/CD, Web Services),
// or because the specific product has no logo in simple-icons and no other product is close enough
// to substitute without being misleading (GPAC/MP4Box, Bento4, Shaka, Matplotlib, Firebird).
const BROADCAST_SIGNAL_PATH = 'M3 14h4v7H3Z M10 9h4v12h-4Z M17 3h4v18h-4Z';
const BROADCAST_HEX = '0EA5E9';

const MEDIA_PLAY_PATH = 'M5.25 5.65c0-.9.98-1.46 1.76-1.01l11.3 6.35c.8.45.8 1.6 0 2.05L7 19.4c-.78.45-1.76-.1-1.76-1.01V5.65Z';
const MEDIA_HEX = 'F43F5E';

const CHART_PATH = 'M3 10h4v11H3Z M10 4h4v17h-4Z M17 14h4v7h-4Z';
const CHART_HEX = '8B5CF6';

// Rendered as outline/stroke rather than filled — visually distinguishes "generic concept" glyphs
// from real brand marks (which are always solid fills, as simple-icons draws them).
const CHECK_PATH = 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z';
const GLOBE_PATH = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c-2.2 0-4-4.03-4-9s1.8-9 4-9 4 4.03 4 9-1.8 9-4 9ZM3.3 9h17.4M3.3 15h17.4';
const SERVER_PATH = 'M4.5 4.5h15a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75Zm0 8.25h15a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75Z';

const customIcons: Record<string, { path: string; hex: string; outline?: boolean }> = {
  'Ginga (NCL/HTML5/CCWS)': { path: BROADCAST_SIGNAL_PATH, hex: BROADCAST_HEX },
  Ginga: { path: BROADCAST_SIGNAL_PATH, hex: BROADCAST_HEX },
  NCL: { path: BROADCAST_SIGNAL_PATH, hex: BROADCAST_HEX },
  'MPEG-TS': { path: BROADCAST_SIGNAL_PATH, hex: BROADCAST_HEX },
  'ATSC 3.0': { path: BROADCAST_SIGNAL_PATH, hex: BROADCAST_HEX },
  'ISDB-T': { path: BROADCAST_SIGNAL_PATH, hex: BROADCAST_HEX },
  'GPAC/MP4Box': { path: MEDIA_PLAY_PATH, hex: MEDIA_HEX },
  Bento4: { path: MEDIA_PLAY_PATH, hex: MEDIA_HEX },
  Shaka: { path: MEDIA_PLAY_PATH, hex: MEDIA_HEX },
  'MP4/ISOBMFF': { path: MEDIA_PLAY_PATH, hex: MEDIA_HEX },
  Matplotlib: { path: CHART_PATH, hex: CHART_HEX },
  'CI/CD': { path: CHECK_PATH, hex: '10B981', outline: true },
  'Web Services': { path: GLOBE_PATH, hex: '6C63FF', outline: true },
  'REST API': { path: GLOBE_PATH, hex: '6C63FF', outline: true },
  Firebird: { path: SERVER_PATH, hex: 'F59E0B', outline: true }
};

type IconMeta = { path: string; hex: string; darkHex: string; outline: boolean };

const cache = new Map<string, IconMeta>();

// Relative luminance (WCAG). Brand colors this dark disappear against a near-black pill background.
function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

// Lightens a too-dark brand color for dark mode while keeping its hue.
function lighten(hex: string, factor: number): string {
  return [0, 2, 4]
    .map((i) => parseInt(hex.slice(i, i + 2), 16))
    .map((c) => Math.round(c + (255 - c) * factor))
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('');
}

function buildIconMeta(path: string, hex: string, outline = false): IconMeta {
  const darkHex = !outline && luminance(hex) < 0.05 ? lighten(hex, 0.55) : hex;
  return { path, hex, darkHex, outline };
}

function loadIcon(slug: string): IconMeta {
  if (cache.has(slug)) return cache.get(slug)!;
  const svg = readFileSync(`${iconsDir}${slug}.svg`, 'utf-8');
  const path = svg.match(/<path d="([^"]+)"/)?.[1] ?? '';
  const meta = (simpleIconsData as { slug: string; hex: string }[]).find((i) => i.slug === slug);
  const icon = buildIconMeta(path, meta?.hex ?? '737373');
  cache.set(slug, icon);
  return icon;
}

export function getTechIcon(skillName: string): IconMeta | undefined {
  const slug = slugMap[skillName];
  if (slug) return loadIcon(slug);
  const custom = customIcons[skillName];
  return custom ? buildIconMeta(custom.path, custom.hex, custom.outline) : undefined;
}
