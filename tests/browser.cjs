const fs = require('node:fs');
const path = require('node:path');
const assert=require('node:assert/strict');
const plansContracts={
  "en": {
    "file": "index.html",
    "lang": "en",
    "href": "https://ziontechgroup.com/en/plans/",
    "label": "View plans and pricing (English)"
  },
  "pt-BR": {
    "file": "index-pt-br.html",
    "lang": "pt-BR",
    "href": "https://ziontechgroup.com/plans/",
    "label": "Ver planos e preços"
  },
  "es": {
    "file": "index-es.html",
    "lang": "en",
    "href": "https://ziontechgroup.com/en/plans/",
    "label": "Ver planes y precios (en inglés)"
  },
  "fr": {
    "file": "index-fr.html",
    "lang": "en",
    "href": "https://ziontechgroup.com/en/plans/",
    "label": "Voir les offres et tarifs (en anglais)"
  },
  "de": {
    "file": "index-de.html",
    "lang": "en",
    "href": "https://ziontechgroup.com/en/plans/",
    "label": "Tarife und Preise (auf Englisch)"
  }
};
function checkPlansStatic(files){
 for(const [lang,p] of Object.entries(plansContracts)){
  const matches=[...files[p.file].matchAll(/<a id="plans"([^>]*)>([^<]*)<\/a>/g)];
  assert.equal(matches.length,1,lang);
  assert.equal(matches[0][1],` href="${p.href}" hreflang="${p.lang}"`,lang);
  assert.equal(matches[0][2],p.label,lang);
  console.log(lang+': exact Plans href, language and caption OK');
 }
}
const deadlineLabels={"en":"After confirming the service clock in the agreement, review the illustrative ticket deadline calculation","pt-BR":"Depois de confirmar a regra de contagem do prazo no contrato, veja o cálculo ilustrativo de prazo do chamado","es":"Tras confirmar cómo se computa el plazo en el contrato, consulta el cálculo ilustrativo del plazo de un ticket","fr":"Après avoir confirmé la règle de décompte prévue au contrat, consultez le calcul illustratif du délai du ticket","de":"Prüfen Sie zuerst die vertraglich vereinbarte Zeitmessung und sehen Sie sich dann die beispielhafte Fristberechnung an"};
const deadlineURL=lang=>'https://ziontechgroup.com/sla-forecast-guardian/'+(lang==='en'?'':(lang==='pt-BR'?'pt':lang)+'/')+'#main';
function checkDeadlineStatic(files){
 for(const [lang,{file}] of Object.entries(plansContracts)){
  const html=files[file];
  const section=html.match(/<section class="example" aria-labelledby="triage-example">[\s\S]*?<\/section>/)[0];
  const links=[...section.matchAll(/<a id="sla-deadline-guide" href="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)];
  assert.deepEqual(links.map(([,href,language,label])=>[href,language,label]),[[deadlineURL(lang),lang,deadlineLabels[lang]]],lang);
  assert.deepEqual([...section.matchAll(/<a id="([^"]+)"/g)].map(m=>m[1]),['visit-checklist','sla-deadline-guide'],lang);
  assert.equal((html.match(/id="sla-deadline-guide"/g)||[]).length,1,lang);
 }
 console.log('Five native illustrative SLA deadline links after the evidence checklist passed');
}
async function check(files, chromium, launchOptions = {}) {
  const assert = require('node:assert/strict');
  const origin = 'https://ziontechgroup.com';
  const prefix = '/ticket-triage-ai/';
  const entries = [['en','','en'],['pt-BR','pt-br','pt'],['es','es','es'],['fr','fr','fr'],['de','de','de']];
  const discoveryPaths = {en:'/en/discovery/','pt-BR':'/discovery/',es:'/es/discovery/',fr:'/fr/discovery/',de:'/de/discovery/'};
  const filename = suffix => suffix ? 'index-' + suffix + '.html' : 'index.html';
  const href = suffix => origin + prefix + (suffix ? filename(suffix) : '');
  const browser = await chromium.launch(launchOptions);
  try {
    for (const width of [390,1366]) for (const [lang,suffix,dir] of entries) {
      const page = await browser.newPage({viewport:{width,height:768}});
      const guide = origin + '/zion-app-network/app-network-operations-evidence-checklist-2026' + (suffix && '-' + suffix) + '.html#before-work';
      const directory = origin + '/zion-app-network/directory-' + dir + '.html';
      const dispatch = origin + '/smart-dispatch-optimizer/' + (suffix ? filename(suffix) : '') + '#dispatch-example';
      const deadline=deadlineURL(lang);
      const discovery = origin + discoveryPaths[lang];
      const plans=plansContracts[lang];
      const triage = href(suffix) + '#triage-example';
      await page.route('**/*', route => {
        const u = new URL(route.request().url());
        if (u.origin !== origin) return route.abort();
        if (u.pathname.startsWith(prefix)) {
          const name = u.pathname.slice(prefix.length) || 'index.html';
          if (files[name]) return route.fulfill({contentType:'text/html; charset=utf-8',body:files[name]});
        }
        if (u.href === dispatch.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="dispatch-example" tabindex="-1">Dispatch qualification fixture</h1><a id="triage-scope-link" href="'+triage+'">Ticket triage fixture</a></main></html>'});
        }
        if (u.href === deadline.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main id="main" tabindex="-1"><h1>Illustrative deadline calculation fixture</h1></main></html>'});
        }
        if (u.href === plans.href) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+plans.lang+'"><head><link rel="canonical" href="'+plans.href+'"></head><main><h1>Plans destination fixture</h1></main></html>'});
        }
        if (u.href === discovery) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+discovery+'"></head><main><h1>Discovery destination fixture</h1></main></html>'});
        }
        if (u.href === guide.split('#')[0] || u.href === directory) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="before-work">Reference fixture</h1></main></html>'});
        }
        return route.abort();
      });
      const response = await page.goto(href(suffix) + '#triage-example');
      assert.equal(response.status(),200);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('#triage-example').getAttribute('tabindex'),'-1');
      await page.waitForFunction(() => document.activeElement?.id === 'triage-example', undefined, {timeout:5000});
      assert.equal(await page.locator('#triage-example').evaluate(el => el === el.ownerDocument.activeElement),true);
      console.log(lang+' '+width+'px: native fragment focus OK');
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),href(suffix));
      assert.equal(await page.locator('form, input, select, textarea, button, script, iframe').count(),0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),true);
      const scenario=await page.locator('.example p').first().innerText();
      assert.match(scenario,/10(?::|h\s*|\sh\s*)30/);
      assert.equal(await page.locator('#plans').getAttribute('href'),plans.href);
      assert.equal(await page.locator('#plans').getAttribute('hreflang'),plans.lang);
      assert.equal(await page.locator('#plans').innerText(),plans.label);
      assert.equal(await page.locator('#discovery').getAttribute('href'),discovery);
      assert.equal(await page.locator('#discovery').getAttribute('hreflang'),lang==='pt-BR'?null:lang);
      assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('hreflang'),lang);
      for (const [l,s] of entries) {
        assert.equal(await page.locator('nav a[hreflang="'+l+'"]').evaluate(e=>e.href),href(s));
        assert.equal(await page.locator('link[rel=alternate][hreflang="'+l+'"]').getAttribute('href'),href(s));
      }
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'visit-checklist');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),guide);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'sla-deadline-guide');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),deadline);
      assert.equal(await page.locator(':focus').innerText(),deadlineLabels[lang]);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'directory-return');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),directory);
      await Promise.all([page.waitForURL(directory),page.keyboard.press('Enter')]);
      await page.goBack();
      await page.locator('#visit-checklist').press('Enter');
      await page.waitForURL(guide);
      await page.goBack();
      // Independently enter the real public fragment; no synthetic focus or history assumption.
      await page.goto('about:blank');
      await page.goto(href(suffix) + '#triage-example');
      await page.waitForFunction(() => document.activeElement?.id === 'triage-example', undefined, {timeout:5000});
      for (const id of ['visit-checklist','sla-deadline-guide','directory-return','dispatch-qualification-example']) {
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      assert.equal(await page.locator(':focus').getAttribute('href'),dispatch);
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator('main a[href="'+origin+'/zion-ai-dispatch-orchestrator/"][lang="en"]').count(),1);
      await Promise.all([page.waitForURL(dispatch),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example', undefined, {timeout:5000});
      console.log(lang+' '+width+'px: native qualification link reached same-language fixture');
      await page.goBack();
      const [nextLang,nextSuffix] = entries[(entries.findIndex(x=>x[0]===lang)+1)%entries.length];
      await page.locator('nav a[hreflang="'+nextLang+'"]').press('Enter');
      await page.waitForURL(href(nextSuffix));
      assert.equal(await page.locator('html').getAttribute('lang'),nextLang);
      // Enter from the reciprocal Smart Dispatch fixture, then keep Plans and Discovery
      // in their existing native sequence. The destination is an offline stub, not the questionnaire.
      await page.goto(dispatch);
      await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('#triage-scope-link:focus').getAttribute('href'),triage);
      await Promise.all([page.waitForURL(triage),page.keyboard.press('Enter')]);
      await page.waitForFunction(() => document.activeElement?.id === 'triage-example');
      await page.locator('main section:last-of-type li:last-child a').press('Tab');
      assert.equal(await page.locator('#plans:focus').getAttribute('href'),plans.href);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('#discovery:focus').getAttribute('href'),discovery);
      await Promise.all([page.waitForURL(discovery),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),discovery);
      console.log(lang+' '+width+'px: native Discovery route reached matching-language fixture');
      await page.goto(href(suffix));
      await page.locator('main section:last-of-type li:last-child a').press('Tab');
      assert.equal(await page.locator('#plans:focus').getAttribute('href'),plans.href);
      await Promise.all([page.waitForURL(plans.href),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),plans.lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),plans.href);
      console.log(lang+' '+width+'px: native Plans Tab/Enter destination language fixture OK');
      console.log(lang+' '+width+'px: keyboard, language and links OK');
      await page.goto(triage);
      await page.waitForFunction(() => document.activeElement?.id === 'triage-example');
      for(const id of ['visit-checklist','sla-deadline-guide']){
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      await Promise.all([page.waitForURL(deadline),page.keyboard.press('Enter')]);
      await page.waitForFunction(() => document.activeElement?.id === 'main');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),deadline.split('#')[0]);
      console.log(lang+' '+width+'px: native illustrative deadline guide keyboard and main focus passed');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
const names = ['index.html','index-pt-br.html','index-es.html','index-fr.html','index-de.html'];
const files = Object.fromEntries(names.map(name => [name,fs.readFileSync(path.join(__dirname,'..',name),'utf8')]));
checkPlansStatic(files);
checkDeadlineStatic(files);
if(!process.argv.includes('--static-only')){
 const { chromium }=require('playwright');
 check(files,chromium).catch(e=>{console.error(e);process.exitCode=1;});
}
