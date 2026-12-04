// Icônes dessinées pour le site (dossier icons/), intégrées en SVG.
const RAW = import.meta.glob('../icons/*.svg', { query: '?raw', import: 'default', eager: true });
const SVG = Object.fromEntries(Object.entries(RAW).map(([path, svg]) => [
  path.split('/').pop().replace('.svg', ''),
  svg.trim().replace('<svg ', '<svg aria-hidden="true" focusable="false" '),
]));

export function Icon({ name }) {
  return <span className="ic" dangerouslySetInnerHTML={{ __html: SVG[name] }} />;
}
