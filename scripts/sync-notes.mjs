import { readdir, readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { resolve, relative, basename, dirname, extname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
const input=process.argv.slice(2).find(arg=>arg!=='--');
if(!input){console.error('Usage: node scripts/sync-notes.mjs /path/to/Obsidian-vault');process.exit(1);}
const vault=resolve(input), scope=join(vault,'논문');
const normalize=s=>s.normalize('NFC');
const hash=s=>createHash('sha256').update(s).digest('hex');
async function walk(dir){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){if(e.name.startsWith('.'))continue;const p=join(dir,e.name);if(e.isDirectory()){if(!['copilot','node_modules'].includes(e.name))files.push(...await walk(p));}else files.push(p);}return files;}
const all=await walk(vault), reviewFiles=(await walk(scope)).filter(p=>p.endsWith('.md')).sort();
const entries=[];const assets={};
for(const p of reviewFiles){
 const text=await readFile(p,'utf8');const front=text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);if(!front)continue;
 const meta=parse(front[1]);if(!Array.isArray(meta.tags)||!meta.tags.includes('paper-review'))continue;
 const title=String(meta.title||basename(p,'.md'));
 const titleSlug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,90);
 const slug=(titleSlug||'paper')+'-'+hash(normalize(relative(vault,p))).slice(0,6);
 const file=slug+'.md';const imageMap={};
 for(const m of text.matchAll(/!\[\[([^\]]+)\]\]/g)){
  const raw=m[1].split('|')[0].split('#')[0];const image=all.filter(x=>normalize(relative(vault,x))===normalize(raw)||normalize(relative(dirname(p),x))===normalize(raw)||normalize(basename(x))===normalize(raw));
  if(image.length!==1)throw Error(`Image must resolve uniquely: ${raw} (${image.length} matches)`);
  const source=image[0], bytes=await readFile(source), name=hash(bytes).slice(0,16)+extname(source).toLowerCase();
  imageMap[raw]=name;assets[name]=source;
 }
 entries.push({slug,file,title,year:meta.year||null,venue:meta.venue||'',tags:meta.tags.filter(t=>t!=='paper-review'),paper_url:meta.paper_url||'',aliases:[normalize(basename(p,'.md')),normalize(relative(vault,p).replace(/\.md$/,''))],images:imageMap,source_sha256:hash(text),text});
}
if(!entries.length)throw Error('No paper-review notes found; existing snapshots were not changed.');
await mkdir('content/notes',{recursive:true});await mkdir('public/note-assets',{recursive:true});
// Only replace generated snapshots after all selected reviews and images resolve.
await rm('content/notes',{recursive:true,force:true});await mkdir('content/notes',{recursive:true});
await rm('public/note-assets',{recursive:true,force:true});await mkdir('public/note-assets',{recursive:true});
for(const e of entries)await writeFile(join('content/notes',e.file),e.text);
for(const [name,path] of Object.entries(assets))await cp(path,join('public/note-assets',name));
await writeFile('content/notes/index.json',JSON.stringify(entries.map(({text,...e})=>e),null,2)+'\n');
console.log(`Imported ${entries.length} original reviews and ${Object.keys(assets).length} referenced images. Source vault unchanged.`);
