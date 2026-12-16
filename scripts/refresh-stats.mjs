// Keep a working copy on GitHub even when a card service is unavailable.
import { writeFile } from 'node:fs/promises';

const username = 'omarsaro-dev';
const palettes = {
  dark:  { bg: '101D30', title: '7EE8CD', text: 'E1EBFA', accent: '91B6FF', line: '324B65' },
  light: { bg: 'F3F8FC', title: '096659', text: '182F4A', accent: '245CB5', line: 'CCDBE9' },
};

function cards({ bg, title, text, accent, line }) {
  const base = 'https://github-readme-stats.vercel.app/api';
  const common = {
    username, hide_border: true, border_radius: 12, disable_animations: true,
    bg_color: bg, title_color: title, text_color: text, icon_color: accent, card_width: 495,
  };
  return [
    ['overview', base, {
      ...common, custom_title: 'GitHub activity', show_icons: true, hide_rank: true,
      hide: 'stars,issues,contribs', show: 'prs_merged,reviews',
    }, ['Total Commits', 'Total PRs']],
    ['streak', 'https://streak-stats.demolab.com/', {
      user: username, hide_border: true, border_radius: 12, disable_animations: true,
      card_width: 495, card_height: 170, background: bg, stroke: line,
      ring: accent, fire: accent, currStreakNum: text, sideNums: text,
      currStreakLabel: title, sideLabels: title, dates: text,
    }, ['Total Contributions', 'Current Streak', 'Longest Streak']],
    ['languages', base + '/top-langs/', {
      ...common, layout: 'compact', langs_count: 6, custom_title: 'Top languages',
    }, ['Top languages', '%']],
  ];
}

async function download([name, endpoint, params, labels], mode) {
  const url = new URL(endpoint);
  url.search = new URLSearchParams(params);
  const response = await fetch(url, { signal: AbortSignal.timeout(25000) });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/svg+xml')) {
    throw new Error(`${name}: unexpected response ${response.status}`);
  }
  const svg = (await response.text()).trim();
  if (!svg.startsWith('<svg') || !svg.endsWith('</svg>') ||
      !labels.every(label => svg.includes(label)) ||
      /<(script|foreignObject|iframe|image|a)\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?!#)|something went wrong/i.test(svg)) {
    throw new Error(`${name}: invalid or incomplete card`);
  }
  // The upstream animation starts at zero opacity even with animations disabled.
  // Static SVG viewers need the final state explicitly.
  let visible = svg.replace(/\.stagger\s*\{\s*opacity:\s*0;/g, '.stagger { opacity: 1;')
    .replace(/animation(?:-delay)?:[^;{}"]+;?/g, '')
    .replace(/ style=""/g, '')
    .replace(/[ \t]+$/gm, '');
  // Use the extra space on the wide cards for the second column.
  if (name === 'overview') {
    visible = visible.replace(/x="[\d.]+"(?=\s+y="12\.5"\s+data-testid="(?:commits|prs|prs_merged|reviews)")/g,
      'x="445" text-anchor="end"');
  } else if (name === 'languages') {
    visible = visible.replace('translate(150, 0)', 'translate(245, 0)');
  }
  return [`assets/stats/${name}-${mode}.svg`, visible + '\n'];
}

const files = await Promise.all(Object.entries(palettes).flatMap(([mode, palette]) =>
  cards(palette).map(card => download(card, mode))
));
for (const [file, svg] of files) {
  await writeFile(file, svg);
  console.log(file);
}
