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
const sentinelLabels={"en":"Zion AI Ticket Sentinel: practise triage with sample values","pt-BR":"Zion AI Ticket Sentinel: pratique a triagem com valores fictícios","es":"Zion AI Ticket Sentinel: practica el triaje con valores de ejemplo","fr":"Zion AI Ticket Sentinel : exercez-vous au tri avec des valeurs fictives","de":"Zion AI Ticket Sentinel: Ersteinstufung mit Beispielwerten üben"};
const sentinelURL=lang=>'https://ziontechgroup.com/zion-ai-ticket-sentinel/'+(lang==='en'?'':(lang==='pt-BR'?'pt':lang)+'/')+'#triage';
const otherRefs=['support-copilot-ai','cs-escalation-radar','zion-ai-dispatch-orchestrator','support-deflection-analyzer','help-center-optimizer'];
const workloadContracts={
  "en": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/#workload-calculator",
    "label": "Illustrative SLA workload check: no breach prediction or SLA guarantee"
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-pt-br.html#workload-calculator",
    "label": "Verificação ilustrativa da carga de SLA: não prevê violações nem garante SLA"
  },
  "es": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-es.html#workload-calculator",
    "label": "Comprobación ilustrativa de carga de SLA: no predice incumplimientos ni garantiza el SLA"
  },
  "fr": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-fr.html#workload-calculator",
    "label": "Estimation illustrative de la charge SLA : ni prédiction de manquement ni garantie de SLA"
  },
  "de": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-de.html#workload-calculator",
    "label": "Beispielhafter SLA-Auslastungscheck: keine Verstoßprognose oder SLA-Garantie"
  }
};
const kbContracts={
  "en": [
    "Knowledge Base Copilot: compare fictional snippets locally",
    "Fictional example: one snippet describes a workstation offline, another a site offline. Searching for the shared word “offline” displays the first snippet with an illustrative score of 70%; reversing the snippet order changes which is displayed, with the same score. This is a literal match, not confidence, proof of asset identity, impact, severity or a solution. Confirm the asset and impact with the assigned reviewer before relying on an excerpt. Use only fictional or public snippets; no ticket data is transferred and no article or ticket is created or updated."
  ],
  "pt-BR": [
    "Knowledge Base Copilot: compare trechos fictícios localmente",
    "Exemplo fictício: um trecho descreve uma estação de trabalho offline e outro, um local offline. Buscar a palavra comum “offline” exibe o primeiro trecho com índice ilustrativo de 70%; inverter a ordem dos trechos muda qual é exibido, com o mesmo índice. É uma correspondência literal, não confiança nem prova da identidade do ativo, impacto, gravidade ou solução. Confirme ativo e impacto com o responsável pela revisão antes de usar um trecho. Use apenas trechos fictícios ou públicos; nenhum dado de chamado é transferido e nenhum artigo ou chamado é criado ou atualizado."
  ],
  "es": [
    "Knowledge Base Copilot: compara fragmentos ficticios en local",
    "Ejemplo ficticio: un fragmento describe una estación de trabajo offline y otro, un sitio offline. Buscar la palabra común «offline» muestra el primer fragmento con un índice ilustrativo del 70%; invertir el orden de los fragmentos cambia cuál se muestra, con el mismo índice. Es una coincidencia literal, no confianza ni prueba de identidad del activo, impacto, gravedad o solución. Confirma el activo y el impacto con la persona encargada de revisar antes de usar un fragmento. Utiliza solo fragmentos ficticios o públicos; no se transfieren datos de tickets ni se crean o actualizan artículos o tickets."
  ],
  "fr": [
    "Knowledge Base Copilot : comparer des extraits fictifs localement",
    "Exemple fictif : un extrait décrit un poste de travail offline et un autre un site offline. La recherche du mot commun « offline » affiche le premier extrait avec un score illustratif de 70 % ; inverser l’ordre des extraits change celui affiché, avec le même score. Il s’agit d’une correspondance littérale, non d’un indice de confiance ni d’une preuve de l’identité de l’actif, de l’impact, de la gravité ou d’une solution. Confirmez l’actif et l’impact avec la personne chargée de la revue avant d’utiliser un extrait. Utilisez uniquement des extraits fictifs ou publics ; aucune donnée de ticket n’est transférée et aucun article ou ticket n’est créé ni mis à jour."
  ],
  "de": [
    "Knowledge Base Copilot: fiktive Textausschnitte lokal vergleichen",
    "Fiktives Beispiel: Ein Ausschnitt beschreibt einen Arbeitsplatzrechner offline, ein anderer einen Standort offline. Die Suche nach dem gemeinsamen Wort „offline“ zeigt den ersten Ausschnitt mit einem beispielhaften Trefferwert von 70 %; wird die Reihenfolge umgekehrt, ändert sich der angezeigte Ausschnitt bei gleichem Wert. Das ist eine wörtliche Übereinstimmung, kein Vertrauenswert und kein Nachweis für die Geräteidentität, Auswirkung, Schwere oder eine Lösung. Bestätigen Sie Gerät und Auswirkung mit der zuständigen prüfenden Person, bevor Sie einen Ausschnitt verwenden. Nutzen Sie nur fiktive oder öffentliche Ausschnitte; es werden keine Ticketdaten übertragen und keine Artikel oder Tickets erstellt oder aktualisiert."
  ]
};
const kbURL=lang=>'https://ziontechgroup.com/knowledge-base-copilot/'+(lang==='en'?'':'index-'+lang.toLowerCase()+'.html')+'#snippet-check';
function checkKb(files){
 for(const [lang,{file}] of Object.entries(plansContracts)){
  const html=files[file],section=html.match(/<section><h2>[\s\S]*?<\/section>/)[0], [label,note]=kbContracts[lang];
  assert.ok(!html.includes('https://ziontechgroup.com/knowledge-base-gen/'),lang);
  assert.deepEqual([...section.matchAll(/<a id="kb-evidence-link" href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)" aria-describedby="([^"]+)">([^<]+)<\/a>/g)].map(m=>m.slice(1)),[[kbURL(lang),lang,lang,'kb-evidence-note',label]],lang);
  assert.ok(section.includes('<p id="kb-evidence-note">'+note+'</p>'),lang);
  assert.equal((html.match(/<a\b/g)||[]).length,21,lang);
 }
}
function workloadURL(lang){return workloadContracts[lang].href;}
function checkSentinelStatic(files){
 for(const [lang,{file}] of Object.entries(plansContracts)){
  const html=files[file];
  const section=html.match(/<section><h2>[\s\S]*?<\/section>/)[0];
  const links=[...section.matchAll(/<a id="sentinel-related" href="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)];
  assert.deepEqual(links.map(([,href,language,label])=>[href,language,label]),[[sentinelURL(lang),lang,sentinelLabels[lang]]],lang);
  assert.equal((html.match(/id="sentinel-related"/g)||[]).length,1,lang);
  const expected=otherRefs.map(name=>'https://ziontechgroup.com/'+name+'/');
  expected.splice(2,0,sentinelURL(lang));
  expected.splice(4,0,workloadURL(lang));
  expected.splice(6,0,kbURL(lang));
  assert.deepEqual([...section.matchAll(/<a[^>]+href="([^"]+)"/g)].map(m=>m[1]),expected,lang);
  const englishLinks=[...section.matchAll(/<a\s+href="([^"]+)"\s+lang="en">/g)].map(m=>m[1]);
  assert.deepEqual(englishLinks,otherRefs.map(name=>'https://ziontechgroup.com/'+name+'/'),lang);
  assert.equal((section.match(/\slang="en"/g)||[]).length,lang==="en"?6:5,lang);
  const sentinelAttrs=section.match(/<a id="sentinel-related"([^>]*)>/)[1];
  assert.equal(/\slang=/.test(sentinelAttrs),false,lang);
 }
 console.log('Five native Ticket Sentinel links, native workload and KB slots and five other English resources in the original order passed');
}
function checkWorkloadStatic(files){
 for(const [lang,{file}] of Object.entries(plansContracts)){
  const html=files[file], contract=workloadContracts[lang];
  const section=html.match(/<section><h2>[\s\S]*?<\/section>/)[0];
  const links=[...section.matchAll(/<a id="sla-workload-related" href="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)];
  assert.deepEqual(links.map(([,href,language,label])=>[href,language,label]),[[contract.href,lang,contract.label]],lang);
  assert.equal((html.match(/id="sla-workload-related"/g)||[]).length,1,lang);
  assert.equal(section.includes('sla-breach-predictor/'),false,lang);
  assert.equal([...section.matchAll(/<li>/g)].length,8,lang);
 }
 console.log('Five native reciprocal workload links with non-prediction disclosure passed');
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
      const workload=workloadURL(lang), workloadDoc=workload.split('#')[0], workloadVisits=[];
      const kb=kbURL(lang),kbDoc=kb.split('#')[0],kbVisits=[];
      await page.route('**/*', route => {
        const u = new URL(route.request().url());
        if (u.origin !== origin) return route.abort();
        if (u.pathname.startsWith(prefix)) {
          const name = u.pathname.slice(prefix.length) || 'index.html';
          if (files[name]) return route.fulfill({contentType:'text/html; charset=utf-8',body:files[name]});
        }
        if (u.href === sentinelURL(lang).split('#')[0]) {
          if(route.request().method()!=='GET')return route.abort();
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main><form method="dialog" id="triage" tabindex="-1"><h1>Ticket Sentinel fixture</h1><select name="impact"><option>0</option><option selected>1</option></select><select name="workaround"><option>0</option><option selected>1</option></select><input name="target" value="30"><input name="elapsed" value="25"><div id="out"></div></form></main></html>'});
        }
        if (u.href === workloadDoc && route.request().method()==='GET') {
          workloadVisits.push(['GET',u.href]);
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main><h2 id="workload-calculator" tabindex="-1">Illustrative workload fixture</h2><input type="number" value="45"><input type="number" value="6"><input type="number" value="5"><button type="button">Forecast</button><div id="out" role="status"></div><a id="triage-evidence-link" href="'+triage+'" hreflang="'+lang+'">Review triage evidence</a></main></html>'});
        }
        if(u.href===kbDoc&&route.request().method()==='GET'&&route.request().postData()===null){
          kbVisits.push(['GET',u.href,route.request().postData()]);
          return route.fulfill({contentType:'text/html;charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><section><h2 id="snippet-check" tabindex="-1">Literal snippet check fixture</h2><textarea id="kb"></textarea><input id="q" type="text"><button id="ask" type="button">Check excerpt</button><div id="out" role="status"></div></section></main></html>'});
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
      await page.goBack();
      await page.goto(triage);
      await page.waitForFunction(() => document.activeElement?.id === 'triage-example');
      for(const id of ['visit-checklist','sla-deadline-guide','directory-return','dispatch-qualification-example']){
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      for(const name of otherRefs.slice(0,2)){
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('href'),origin+'/'+name+'/');
      }
      await page.keyboard.press('Tab');
      const sentinel=page.locator('#sentinel-related:focus');
      assert.equal(await sentinel.count(),1);
      assert.equal(await sentinel.getAttribute('href'),sentinelURL(lang));
      assert.equal(await sentinel.getAttribute('hreflang'),lang);
      assert.equal(await sentinel.innerText(),sentinelLabels[lang]);
      assert.equal(await sentinel.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await Promise.all([page.waitForURL(sentinelURL(lang)),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='triage');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),sentinelURL(lang).split('#')[0]);
      assert.deepEqual(await page.locator('#triage select,#triage input').evaluateAll(els=>els.map(e=>e.tagName==='SELECT'?e.selectedIndex:e.value)),[1,1,'30','25']);
      assert.equal(await page.locator('#out').innerText(),'');
      await page.goBack();
      assert.equal(page.url(),triage);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      console.log(lang+' '+width+'px: native Ticket Sentinel keyboard and Back passed');
      await page.locator('main a[href="'+origin+'/zion-ai-dispatch-orchestrator/"]').press('Tab');
      const workloadLink=page.locator('#sla-workload-related:focus');
      assert.equal(await workloadLink.count(),1);
      assert.equal(await workloadLink.getAttribute('href'),workload);
      assert.equal(await workloadLink.getAttribute('hreflang'),lang);
      assert.equal(await workloadLink.innerText(),workloadContracts[lang].label);
      assert.equal(await workloadLink.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await Promise.all([page.waitForURL(workload),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='workload-calculator');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),workloadDoc);
      assert.deepEqual(await page.locator('input').evaluateAll(els=>els.map(e=>e.value)),['45','6','5']);
      assert.equal(await page.locator('#out').innerText(),'');
      assert.equal(await page.locator('form').count(),0);
      assert.equal(await page.locator('#triage-evidence-link').getAttribute('href'),triage);
      assert.equal(await page.locator('#triage-evidence-link').getAttribute('hreflang'),lang);
      assert.deepEqual(workloadVisits,[['GET',workloadDoc]]);
      await page.goBack();
      assert.equal(page.url(),triage);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      console.log(lang+' '+width+'px: native workload link, blank results, reciprocal triage URL and Back passed');
      const kbLink=page.locator('#kb-evidence-link');
      assert.equal(await kbLink.getAttribute('href'),kb);
      assert.equal(await kbLink.getAttribute('lang'),lang);
      assert.equal(await kbLink.getAttribute('hreflang'),lang);
      assert.equal(await kbLink.getAttribute('aria-describedby'),'kb-evidence-note');
      assert.equal(await kbLink.innerText(),kbContracts[lang][0]);
      assert.equal(await page.locator('#kb-evidence-note').innerText(),kbContracts[lang][1]);
      await page.locator('main a[href="'+origin+'/support-deflection-analyzer/"]').press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'kb-evidence-link');
      assert.equal(await kbLink.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
      await Promise.all([page.waitForURL(kb),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='snippet-check');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.deepEqual(await page.locator('#kb,#q').evaluateAll(els=>els.map(e=>e.value)),['','']);
      assert.equal(await page.locator('#out').innerText(),'');
      assert.equal(await page.locator('form').count(),0);
      assert.deepEqual(kbVisits,[['GET',kbDoc,null]]);
      await page.goBack();
      assert.equal(page.url(),triage);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      console.log(lang+' '+width+'px: native literal KB evidence GET-only, blank inputs and Back passed');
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
checkSentinelStatic(files);
checkWorkloadStatic(files);
checkKb(files);
assert.throws(()=>checkKb({...files,'index-pt-br.html':files['index-pt-br.html'].replace(kbURL('pt-BR'),kbURL('en'))}));
assert.throws(()=>checkKb({...files,'index.html':files['index.html'].replace('70%','100%')}));
assert.throws(()=>checkKb({...files,'index-de.html':files['index-de.html'].replace('aria-describedby="kb-evidence-note"','aria-describedby="missing"')}));
console.log('Five native literal KB evidence contracts and three mutants rejected');
const staleWorkload=files['index-pt-br.html'].replace(workloadURL('pt-BR'),workloadURL('en'));
assert.notEqual(staleWorkload,files['index-pt-br.html']);
assert.throws(()=>checkWorkloadStatic({...files,'index-pt-br.html':staleWorkload}));
const staleClaim=files['index.html'].replace(workloadContracts.en.label,'Predict SLA breaches before they happen');
assert.notEqual(staleClaim,files['index.html']);
assert.throws(()=>checkWorkloadStatic({...files,'index.html':staleClaim}));
console.log('Wrong native workload route and unsupported prediction claim mutations rejected');
// Mutations must fail even when the total substring count would have matched.
const transferredLanguage=files['index.html']
  .replace('href="https://ziontechgroup.com/cs-escalation-radar/" lang="en"','href="https://ziontechgroup.com/cs-escalation-radar/"')
  .replace('<a id="sentinel-related"','<a id="sentinel-related" lang="en"');
assert.notEqual(transferredLanguage,files['index.html']);
assert.throws(()=>checkSentinelStatic({...files,'index.html':transferredLanguage}));
const missingEnglishLanguage=files['index.html']
  .replace('href="https://ziontechgroup.com/cs-escalation-radar/" lang="en"','href="https://ziontechgroup.com/cs-escalation-radar/"');
assert.notEqual(missingEnglishLanguage,files['index.html']);
assert.throws(()=>checkSentinelStatic({...files,'index.html':missingEnglishLanguage}));
const wrongSentinelLanguage=files['index-pt-br.html']
  .replace('href="https://ziontechgroup.com/zion-ai-ticket-sentinel/pt/#triage" hreflang="pt-BR"','href="https://ziontechgroup.com/zion-ai-ticket-sentinel/pt/#triage" hreflang="en"');
assert.notEqual(wrongSentinelLanguage,files['index-pt-br.html']);
assert.throws(()=>checkSentinelStatic({...files,'index-pt-br.html':wrongSentinelLanguage}));
console.log('Three related-link language mutation regressions rejected');
if(!process.argv.includes('--static-only')){
 const { chromium }=require('playwright');
 check(files,chromium).catch(e=>{console.error(e);process.exitCode=1;});
}
