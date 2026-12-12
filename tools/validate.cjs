const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const root = fs.existsSync('dist/content.js') ? 'dist' : '.';
const files = new Set(fs.readdirSync(root,{recursive:true}).map(name=>name.replaceAll('\\','/')));
const read = name => fs.readFileSync(root+'/'+name,'utf8');
const context = {window:{}};
for (const script of ['content.js','app.js','archive.js']) new vm.Script(read(script));
vm.runInNewContext(read('content.js'),context);
const articles = context.window.sourceArticles;
assert.equal(articles.length,41);
const refs=new Set();
for(const item of articles)for(const image of item.images)refs.add(image);
const pages=[...files].filter(file=>file.endsWith('.html')&&!file.includes('/'));
assert.equal(pages.length,10);
const ids=new Map();
for (const page of pages){
  const html=read(page);
  const keys=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  ids.set(page,new Set(keys));
  assert.equal(keys.length,ids.get(page).size,'Duplicate id in '+page);
  assert(html.includes('name="robots" content="noindex,follow"'));
  assert(!/\b(?:undefined|NaN)\b/.test(html),'Missing data in '+page);
  for(const [,path] of html.matchAll(/data-article="([^"]+)"/g))assert(articles.some(a=>a.path===path),'Missing article '+path);
}
for(const page of pages)for (const [,ref] of read(page).matchAll(/(?:src|href)="([^"]+)"/g)) {
  if(/^(?:https?:|tel:|mailto:|\/truck-bus\/)/.test(ref))continue;
  const url=new URL(ref,'https://example.com/truck-bus/'+page);
  assert(url.pathname.startsWith('/truck-bus/'),'Escaped project root: '+ref);
  const name=decodeURIComponent(url.pathname.slice(11))||'index.html';
  refs.add(name);
  if(url.hash)assert(ids.get(name)?.has(url.hash.slice(1)),'Missing anchor '+ref);
}
for (const [,file] of read('style.css').matchAll(/url\(([^)]+)\)/g))refs.add(file);
for (const file of refs)assert(files.has(file),'Missing or case mismatch: '+file);
console.log({pages:pages.length,articles:articles.length,references:refs.size,syntax:'passed',links:'passed'});
