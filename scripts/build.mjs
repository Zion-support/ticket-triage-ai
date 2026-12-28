import { readFileSync, writeFileSync } from 'node:fs';
const data = JSON.parse(readFileSync(new URL('./locales.json', import.meta.url), 'utf8'));
const host = 'https://ziontechgroup.com';
const base = host + '/ticket-triage-ai/';
const network = host + '/zion-app-network/';
const source = 'https://github.com/Zion-support/ticket-triage-ai';
const slug = loc => loc.route ? 'index-' + loc.route + '.html' : '';
const file = loc => slug(loc) || 'index.html';
const guide = loc => network + 'app-network-operations-evidence-checklist-2026' + (loc.route ? '-' + loc.route : '') + '.html#before-work';
const dispatchExample = loc => host + '/smart-dispatch-optimizer/' + slug(loc) + '#dispatch-example';
const deadlineExample = loc => host + '/sla-forecast-guardian/' + (loc.route ? loc.directory + '/' : '') + '#main';
const directory = loc => network + 'directory-' + loc.directory + '.html';
const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css = 'body{font-family:system-ui,Arial,sans-serif;max-width:900px;margin:auto;padding:24px;line-height:1.6;color:#1a1a2e}h1,h2{color:#172b52}a{color:#0b3d91}a:focus-visible{outline:3px solid #0b3d91;outline-offset:3px}nav ul{display:flex;flex-wrap:wrap;gap:4px 16px;list-style:none;padding:0}nav a,.actions a{display:inline-block;padding:8px 0}nav a[aria-current]{font-weight:700}.example{padding:16px;border:1px solid #a5b6d4;border-radius:10px;background:#f4f7fb}.example h2{margin-top:0}footer{border-top:1px solid #a5b6d4;margin-top:28px;padding-top:12px}';
function render(lang, loc) {
  const [title, subtitle, intro, scenario, text, guideLabel, dirLabel, languageLabel, resources, sourceLabel, plans, discovery] = loc.copy.map(escape);
  const translations = Object.entries(data.locales).map(([l,x]) =>
    '<link rel="alternate" hreflang="' + l + '" href="' + base + slug(x) + '">');
  const nav = Object.entries(data.locales).map(([l,x]) => '<li><a href="./' + slug(x) + '" lang="' + l + '" hreflang="' + l + '"' +
    (l === lang ? ' aria-current="page"' : '') + '>' + escape(x.language) + '</a></li>');
  const plansAttrs = lang === 'pt-BR' ? 'href="' + host + '/plans/" hreflang="pt-BR"' : 'href="' + host + '/en/plans/" hreflang="en"';
  const discoveryAttrs = lang === 'pt-BR'
    ? 'href="' + host + '/discovery/"'
    : 'href="' + host + '/' + loc.directory + '/discovery/" hreflang="' + lang + '"';
  const related = data.links.map(([url,label]) => url === host + '/zion-ai-ticket-sentinel/'
    ? '<li><a id="sentinel-related" href="' + url + (loc.route ? loc.directory + '/' : '') + '#triage" hreflang="' + lang + '">' + escape(loc.sentinelLabel) + '</a></li>'
    : url === host + '/sla-breach-predictor/'
      ? '<li><a id="sla-workload-related" href="' + host + '/sla-risk-forecaster/' + slug(loc) + '#workload-calculator" hreflang="' + lang + '">' + escape(loc.workloadLabel) + '</a></li>'
      : url === host + '/knowledge-base-copilot/'
      ? '<li><a id="kb-evidence-link" href="' + url + slug(loc) + '#snippet-check" lang="' + lang + '" hreflang="' + lang + '" aria-describedby="kb-evidence-note">' + escape(loc.kbLabel) + '</a><p id="kb-evidence-note">' + escape(loc.kbNote) + '</p></li>'
      : '<li><a href="' + url + '" lang="en">' + escape(label) + '</a></li>');
  return [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>', '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + subtitle + ' | ' + title + ' | Zion Tech Group</title>',
    '<meta name="description" content="' + intro + '">',
    '<link rel="canonical" href="' + base + slug(loc) + '">', ...translations,
    '<link rel="alternate" hreflang="x-default" href="' + base + '">','<style>' + css + '</style>',
    '</head>', '<body>', '<header><a href="' + host + '">Zion Tech Group</a></header>',
    '<main>', '<h1>' + subtitle + '</h1>', '<p>' + intro + '</p>',
    '<nav aria-label="' + languageLabel + '">', '<ul>', ...nav, '</ul>', '</nav>',
    '<section class="example" aria-labelledby="triage-example">',
    '<h2 id="triage-example" tabindex="-1">' + scenario + '</h2>', '<p>' + text + '</p>',
    '<p class="actions"><a id="visit-checklist" href="' + guide(loc) + '" hreflang="' + lang + '">' + guideLabel + '</a></p>',
    '<p class="actions"><a id="sla-deadline-guide" href="' + deadlineExample(loc) + '" hreflang="' + lang + '">' + escape(loc.deadlineExample) + '</a></p>',
    '</section>', '<p class="actions"><a id="directory-return" href="' + directory(loc) + '" hreflang="' + lang + '">' + dirLabel + '</a></p>',
    '<p class="actions"><a id="dispatch-qualification-example" href="' + dispatchExample(loc) + '" hreflang="' + lang + '">' + escape(loc.dispatchExample) + '</a></p>',
    '<section><h2>' + resources + '</h2><ul>', ...related, '</ul></section>', '</main>',
    '<aside aria-label="Zion Tech Group"><p><a id="plans" ' + plansAttrs + '>' + plans + '</a> · <a id="discovery" ' + discoveryAttrs + '>' + discovery + '</a></p></aside>',
    '<footer><a href="' + source + '">' + sourceLabel + '</a> · © 2026 Zion Tech Group</footer>',
    '</body>', '</html>', '',
  ].join('\n');
}
for(const [lang, loc] of Object.entries(data.locales)) {
  const out = new URL('../' + file(loc), import.meta.url);
  const expected = render(lang, loc);
  if(process.argv.includes('--check')) {
    if(readFileSync(out, 'utf8') !== expected) throw new Error('Stale localized page: ' + file(loc));
  } else writeFileSync(out, expected);
}
