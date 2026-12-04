import {readdir,readFile,writeFile} from 'node:fs/promises';
import {extname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Check shipped documents AND lazy bundles/RSC payloads, not only visible links.
const banned=/calculator(?:\.|\\+u002e|\\+x2e|%2e|&#(?:0*46|x0*2e);)net/i;
// Only the reviewed credit-card citation is permitted, in its page and RSC.
// Complete quoted values prevent an allowed URL prefix from admitting another URL.
const citationFiles=new Set(['out/credit-card-minimum-payment-calculator.html','out/credit-card-minimum-payment-calculator.html.txt']);
const citationValues=['https://www.calculator.net/credit-card-calculator.html','Calculator.net credit-card page','Calculator.net: credit-card calculator'];
export function hasDisallowedReference(path,source){
 if(citationFiles.has(path)){
  for(const value of citationValues){
   let quoted=JSON.stringify(value);
   for(let depth=0;depth<3;depth++){
    source=source.split(quoted).join('""');
    quoted=JSON.stringify(quoted).slice(1,-1);
   }
  }
  for(const label of citationValues.slice(1))source=source.split('>'+label+'<').join('><');
 }
 return banned.test(source);
}
const textExtensions=new Set(['.html','.js','.mjs','.json','.txt','.xml','.css','.map','.svg']);
const violations=[];let files=0;
async function scan(dir){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name);
  if(entry.isDirectory())await scan(path);
  else if(textExtensions.has(extname(entry.name).toLowerCase())){
   files++;if(hasDisallowedReference(path,await readFile(path,'utf8')))violations.push(path);
  }
 }
}
const entry=process.argv[1]&&resolve(process.argv[1]);
if(entry===fileURLToPath(import.meta.url)||entry===fileURLToPath(new URL('./finalize-static.mjs',import.meta.url))){
 await scan('out');
 await writeFile('docs/financial-clone/evidence/public-brand-scan.json',JSON.stringify({tested_at:new Date().toISOString(),passed:violations.length===0,scanned_text_files:files,scope:'Complete public export including HTML, JavaScript, JSON, RSC text, XML, CSS, maps and SVG',violations},null,2)+'\n');
 if(violations.length)throw new Error('Disallowed reference domain in public export: '+violations.join(', '));
 console.log(`Public export domain check passed (${files} text assets).`);
}
