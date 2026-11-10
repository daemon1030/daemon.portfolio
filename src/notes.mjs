import { readFile, mkdir, cp } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Marked } from 'marked';
import katex from 'katex';
import sanitizeHtml from 'sanitize-html';
const require=createRequire(import.meta.url);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function loadNotes(){try{return JSON.parse(await readFile('content/notes/index.json','utf8')).sort((a,b)=>(Number(b.year)||0)-(Number(a.year)||0)||a.title.localeCompare(b.title));}catch(e){if(e.code==='ENOENT')return [];throw e;}}
export async function copyMathAssets(){const root=require.resolve('katex/package.json').replace(/package\.json$/,'');await mkdir('dist/assets/katex',{recursive:true});await cp(root+'dist/katex.min.css','dist/assets/katex/katex.min.css');await cp(root+'LICENSE','dist/assets/katex/LICENSE.txt');await cp(root+'dist/fonts','dist/assets/katex/fonts',{recursive:true});}
export function applyNoteEdits(source,edits={}){
 source=source.replace(/^(##\s+\d+\.\s*내 생각)\s*[—–-]\s*직접 작성\s*$/gm,'$1');
 source=source.replace(/^>\s*이 영역은 리뷰 작성자가 직접 작성한다\. 자동으로 내용을 채우지 않는다\.\s*\n?/gm,'');
 for(const [heading,text] of Object.entries(edits)){
  const lines=source.split('\n');const i=lines.findIndex(line=>line.trim()==='### '+heading);
  if(i<0)throw Error('Editorial section missing: '+heading);
  let end=i+1;while(end<lines.length&&!/^#{1,3}\s/.test(lines[end])&&lines[end].trim()!=='---')end++;
  if(lines.slice(i+1,end).some(line=>line.trim()))throw Error('Refusing to overwrite existing personal comments: '+heading);
  lines.splice(i+1,end-i-1,'',text,'');source=lines.join('\n');
 }
 return source;
}
export async function renderNote(note,notes){
 let source=await readFile('content/notes/'+note.file,'utf8');
 const edits=JSON.parse(await readFile('content/note-edits.json','utf8'));
 source=applyNoteEdits(source,edits[note.slug]);
 source=source.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/,'').replace(/^\s*# [^\n]*\n/,'');
 const headings=[],mathErrors=[];let headingIndex=0;
 const parser=new Marked({gfm:true,breaks:false});
 const math=display=>({
  name:display?'mathBlock':'mathInline',level:display?'block':'inline',
  start(src){return src.indexOf(display?'$$':'$');},
  tokenizer(src){const m=src.match(display?/^\$\$([\s\S]+?)\$\$/:/^\$(?!\$)((?:\\.|[^$\n])+?)\$(?!\$)/);if(m)return {type:display?'mathBlock':'mathInline',raw:m[0],text:m[1].trim()};},
  renderer(token){try{const result=katex.renderToString(token.text,{displayMode:display,throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'});return display?`<div class="math-block">${result}</div>`:result;}catch(e){mathErrors.push(e.message);return `<code class="math-fallback">${escape(token.text)}</code>`;}}
 });
 parser.use({extensions:[math(true),math(false),{
  name:'obsidianEmbed',level:'inline',start:src=>src.indexOf('![['),
  tokenizer(src){const m=src.match(/^!\[\[([^\]]+)\]\]/);if(m)return{type:'obsidianEmbed',raw:m[0],text:m[1]};},
  renderer(t){const [raw,width]=t.text.split('|');const file=note.images[raw.split('#')[0]];if(!file)throw Error('Unresolved note image '+raw);return `<img src="../../note-assets/${file}" alt="Figure from ${escape(note.title)}" loading="lazy"${/^\d+$/.test(width||'')?` width="${Math.min(Number(width),1400)}"`:''}>`;}
 },{
  name:'wikilink',level:'inline',start:src=>src.indexOf('[['),
  tokenizer(src){const m=src.match(/^\[\[([^\]]+)\]\]/);if(m)return{type:'wikilink',raw:m[0],text:m[1]};},
  renderer(t){const [target,alias]=t.text.split('|');const [path,fragment]=target.split('#');const key=path.replace(/\.md$/,'').normalize('NFC');const found=notes.find(n=>n.aliases.includes(key));const label=alias||path.split('/').at(-1)||fragment;return found?`<a href="../${found.slug}/">${escape(label)}</a>`:`<span class="unpublished-link" title="This linked note is not included on this site">${escape(label)}</span>`;}
 }],renderer:{
  heading(token){const text=token.text.replace(/[*`]/g,'');const id='section-'+(++headingIndex);if(token.depth===2)headings.push({id,text});return `<h${token.depth} id="${id}">${this.parser.parseInline(token.tokens)}</h${token.depth}>`;},
  html(token){return /^(?:<br\s*\/?>|<\/?sup>|<\/?sub>)$/i.test(token.text.trim())?token.text:escape(token.text);}
 }});
 // Sanitize ordinary HTML, preserving KaTeX markup (trusted output of trust:false rendering).
 const raw=parser.parse(source);
 const html=sanitizeHtml(raw,{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','span','math','semantics','annotation','mrow','mi','mo','mn','mspace','mtext','mfrac','msqrt','mroot','msup','msub','msubsup','mover','munder','munderover','mtable','mtr','mtd','menclose','mpadded','mstyle','mprescripts','mmultiscripts','none'],allowedAttributes:{'*':['class','id','style','aria-hidden','title'],a:['href','title'],img:['src','alt','loading','width','height'],math:['xmlns','display'],annotation:['encoding'],mo:['stretchy','fence','separator','lspace','rspace','minsize','maxsize','form'],mspace:['width','height','depth'],mtable:['columnalign','columnspacing','rowspacing'],mtd:['columnalign'],mstyle:['displaystyle','scriptlevel'],mpadded:['width','height','depth','lspace','voffset'],menclose:['notation']},allowedSchemes:['http','https','mailto'],allowProtocolRelative:false});
 return {html,headings,mathErrors};
}
