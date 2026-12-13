// The Log Analysis page's own Tailwind settings (taken from the tailwind.config script it used to load from the Tailwind CDN), for
// compiling its stylesheet once into vendor/log-analysis-tailwind.css. Run from the repository root (the content path is read from
// there); the command is in CLAUDE.md. Recompile only if the page's Tailwind classes change.
module.exports = {
  content: ['./CySA_Log_Analysis.html'],
  theme: { extend: {
    colors: { brand: { 500: '#0ea5e9', 600: '#0284c7' }, terminal: { bg: '#020617', border: '#1e293b', text: '#38bdf8', code: '#4ade80' } },
    fontFamily: { mono: ['Consolas', 'Monaco', 'Courier New', 'monospace'], sans: ['Inter', 'system-ui', 'sans-serif'] },
  } },
};
