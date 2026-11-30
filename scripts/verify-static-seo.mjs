import {existsSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const out = resolve(process.argv[2] || 'out');
const hidden = process.argv[3] === 'hidden';
const hasCaseStudies = (path) => /^\/case-studies(?:[/.]|$)/i.test(path);
const origin = 'https://sinbadnet.com';
const reference = ['/', '/about','/services/','/case-studies/','/contact','/careers','/privacy-policy','/terms-of-service','/services/QA','/services/community-management','/services/marketing','/services/localization-lqa','/case-studies/GBTW','/case-studies/strategy-lqa','/case-studies/fps-community-ops','/case-studies/rpg-launch-uae'];
const read = (p) => readFileSync(resolve(out,p),'utf8');
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
const failures=[];
const listed = new Set(sitemap.map(u=>u.href));
if (listed.size!==sitemap.length) failures.push('Duplicate sitemap URLs');
for(const p of reference) if((!hidden || !hasCaseStudies(p)) && !listed.has(origin+p)) failures.push('Missing sitemap URL: '+p);
if (hidden) {
 for(const path of ['case-studies.html', 'case-studies.txt', 'case-studies']) {
  if(existsSync(resolve(out,path))) failures.push('Hidden artifact still exists: '+path);
 }
}
for(const u of sitemap){
 if(hidden && hasCaseStudies(u.pathname)) failures.push('Hidden URL in sitemap: '+u.href);
 if(u.origin!==origin||u.search||u.hash){failures.push('Invalid sitemap URL: '+u.href);continue}
 const rel=u.pathname.replace(/^\/|\/$/g,'')||'index';
 if(!/^[\w%./-]+$/.test(rel)||rel.split('/').includes('..')){failures.push('Invalid export path: '+rel);continue}
 try{
  const html=read(rel+'.html');
  const raw=[...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]+)"/g)].map(m=>new URL(m[1]).href);
  const rsc=[...read(rel+'.txt').matchAll(/"rel":"canonical","href":"([^"]+)"/g)].map(m=>new URL(m[1]).href);
  if(raw.length!==1||raw[0]!==u.href) failures.push(u.pathname+' invalid HTML canonical: '+raw);
  if(rsc.length!==1||rsc[0]!==u.href) failures.push(u.pathname+' invalid client navigation canonical: '+rsc);
  if(!/<h1\b/i.test(html)&&/^\/(?:services|case-studies)\/[^/]+/.test(u.pathname)) failures.push(u.pathname+' missing detail content');
 }catch(e){failures.push(u.pathname+' '+e.message)}
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
else console.log('Verified '+sitemap.length+' sitemap URLs and their HTML and navigation canonicals.');
