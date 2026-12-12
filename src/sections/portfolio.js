import {sectionPoses} from '../components/sectionPoses.js'
import {github} from '../services/github.js'
import {signature} from '../components/animations/signature.js'
import {sky} from '../components/three/sky.js'
export function start(data){
 const {personal,social,education,career,skills,certifications,achievements,featured,snapshot}=data
 const $=id=>document.getElementById(id)
 const el=(tag,text,klass)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(klass)n.className=klass;return n}
 const link=(text,url)=>{const n=el('a',text);try{const u=new URL(url,document.baseURI);if(['https:','http:','mailto:'].includes(u.protocol)||String(url).startsWith('/'))n.href=url}catch{/* invalid optional URL */}return n}
 const append=(id,...items)=>$(id).append(...items)
 $('title').textContent=personal.title;$('bio').textContent=personal.intro;$('tagline').textContent=personal.tagline
 const roles=['AI Developer','Data Science Enthusiast','Machine Learning Developer','Software Developer','Problem Solver','Technology Innovator'];let ri=0
 $('role').textContent=roles[0];const reduced=matchMedia('(prefers-reduced-motion: reduce)');if(!reduced.matches)setInterval(()=>{if(!document.hidden&&$('home').getBoundingClientRect().bottom>0)$('role').textContent=roles[++ri%roles.length]},3200)
 document.querySelectorAll('.github').forEach(a=>a.href=social.github);$('email').href='mailto:'+social.email;$('email').textContent=social.email;if(social.linkedin)$('contact').querySelector('.links').append(link('LinkedIn ↗',social.linkedin))
 for(const interest of personal.interests)append('interests',el('span',interest))
 const row=(k,t,d)=>{const div=el('div');div.append(el('small',k),el('h3',t),el('p',d));return div}
 for(const s of education){const div=row(s.year,s.title,s.school);[s.score,...s.coursework,...s.achievements].filter(Boolean).forEach(v=>div.append(el('p',v)));if(s.document)div.append(link('Academic record ↗',s.document));append('schools',div)}
 for(const item of career){const div=row(item.org,item.title,item.detail);if(item.duration)div.append(el('small',item.duration));if(item.certificate)div.append(link('Certificate ↗',item.certificate));append('jobs',div)}
 for(const [k,v] of Object.entries(skills)){const article=el('details',null,'skill'),summary=el('summary',k),chips=el('p',null,'chips');chips.append(...v.map(x=>el('span',x)));article.open=true;article.append(summary,chips);append('skillgroups',article)}
 for(const a of achievements){const div=row([a.role,a.date,a.organizer].filter(Boolean).join(' · '),a.title,a.detail);if(a.image){const img=el('img',null,'art');img.src=a.image;img.alt=a.title;div.append(img)}if(a.document)div.append(link('Supporting document ↗',a.document));append('events',div)}
 for(const c of certifications.filter(c=>c.title&&c.issuer)){$('certifications').hidden=false;const div=row(c.issuer,c.title,[c.date,c.credentialId,...(c.skills||[])].filter(Boolean).join(' · '));if(c.verify)div.append(link('Verify credential ↗',c.verify));if(c.preview){const b=el('button','View certificate');b.onclick=()=>{const image=el(/\.pdf$/i.test(c.preview)?'iframe':'img');image.src=c.preview;image.title=c.title;image.alt=c.title;$('document').replaceChildren(image);$('document').classList.remove('zoom');$('viewer').showModal()};div.append(b,link('Open document ↗',c.preview))}append('certs',div)}
 $('zoom').onclick=()=>$('document').classList.toggle('zoom')
 const nav=['home','about','education','skills','projects','career','certifications','achievements','contact'].filter(id=>!$(id).hidden)
 nav.forEach(id=>append('nav',link(id[0].toUpperCase()+id.slice(1),'#'+id)))
 $('menu').onclick=()=>$('menu').setAttribute('aria-expanded',String($('nav').classList.toggle('open')))
 $('nav').onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
 const scroll=()=>{const pos=document.documentElement.scrollTop;$('progress').style.transform='scaleX('+pos/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';const active=nav.filter(id=>$(id).getBoundingClientRect().top<=145).sort((a,b)=>$(b).offsetTop-$(a).offsetTop)[0]||'home';for(const a of $('nav').children){if(a.hash==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 addEventListener('scroll',scroll,{passive:true});scroll()
 let repos=[],all=false
 const classify=r=>{const f=featured.find(f=>f.name===r.name);if(f)return f.category;const str=[r.name,r.description,...(r.topics||[])].join(' ').toLowerCase();for(const [re,cat] of [[/machine.learning|detect/,'Machine Learning'],[/chatbot|agentic|llm/,'Artificial Intelligence'],[/analytics|data.science/,'Data Science'],[/research/,'Research Projects'],[/full.stack/,'Full-Stack Applications'],[/portfolio|web.app/,'Web Development'],[/game|software/,'Software Development']])if(re.test(str))return cat;return 'Other Projects'}
 function cards(){
 const query=$('search').value.trim().toLowerCase(),category=$('category').value
 const sorted=[...repos].sort((a,b)=>{const ix=r=>{const i=featured.findIndex(f=>f.name===r.name);return i<0?100:i};return ix(a)-ix(b)||a.name.localeCompare(b.name)})
 const items=sorted.filter(r=>{const f=featured.find(f=>f.name===r.name);return (!category||category===classify(r))&&[r.name,r.description,r.language,...(r.topics||[]),f?.title,f?.solution,...(f?.stack||[])].join(' ').toLowerCase().includes(query)})
 const shown=all||query||category?items:items.filter(r=>featured.some(f=>f.name===r.name)&&!r.fork&&r.size!==0)
 $('cards').replaceChildren();$('more').hidden=!!query||!!category||items.length<=shown.length&&!all;$('more').textContent=all?'Show featured projects':'Show all repositories ('+repos.length+')'
 for(const r of shown){const f=featured.find(f=>f.name===r.name),a=el('article',null,'project'),img=el('img',null,'art');img.loading='lazy';img.alt='';img.src=f?.screenshot||'/images/'+(f?.art||'network')+'.webp';a.append(img,el('small',classify(r).toUpperCase()),el('h3',f?.title||r.name),el('p',f?.solution||r.description||'Explore the implementation and files on GitHub.'))
 const detail=el('details');detail.append(el('summary',f?'Project details':'Repository details'));if(f)detail.append(el('p',f.problem),link('Read the project README ↗',r.html_url+'#readme'));const tags=[...new Set([...(f?.stack||[]),r.language,...(r.topics||[])].filter(Boolean))];if(tags.length)detail.append(el('p',tags.join(' · '),'tech'))
 detail.append(el('p',r.archived?'Archived repository':'Public repository'));if(r.updated_at)detail.append(el('small','Updated '+new Date(r.updated_at).toLocaleDateString()+' · '+r.stargazers_count+' stars · '+r.forks_count+' forks'))
 a.append(detail,link('Repository ↗',r.html_url));if(r.homepage&&/^https?:\/\//i.test(r.homepage))a.append(document.createTextNode(' · '),link('Project site ↗',r.homepage));append('cards',a)}
 if(!shown.length)append('cards',el('p','No matching projects. Try a different search or category.'))
 }
 if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  const grid=$('cards')
  grid.addEventListener('pointermove',e=>{const card=e.target.closest('.project');if(!card)return;const box=card.getBoundingClientRect(),x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height
   card.style.setProperty('--rx',(0.5-y)*7+'deg');card.style.setProperty('--ry',(x-.5)*8+'deg');card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%')})
  grid.addEventListener('pointerout',e=>{const card=e.target.closest('.project');if(card&&!card.contains(e.relatedTarget))card.removeAttribute('style')})
 }
 $('search').oninput=cards;$('category').onchange=cards;$('more').onclick=()=>{all=!all;cards()}
 github(snapshot,(rows,source,meta)=>{repos=rows;$('source').textContent=source;const selected=$('category').value;$('category').replaceChildren(new Option('All categories',''),...[...new Set(rows.map(classify))].sort().map(c=>new Option(c,c)));$('category').value=selected;cards()
 $('stats').replaceChildren(el('p',rows.length+(meta.time?' public repositories':' repositories in the verified snapshot')+(meta.followers!=null?' · '+meta.followers+' followers':'')+(meta.time?' · '+rows.reduce((n,r)=>n+r.stargazers_count,0)+' repository stars':'')))
 const languages={};rows.forEach(r=>{if(r.language)languages[r.language]=(languages[r.language]||0)+1});for(const [k,v] of Object.entries(languages).sort((a,b)=>b[1]-a[1])){const label=el('label',k+' · '+v),bar=el('progress');bar.value=v;bar.max=rows.length;label.append(bar);append('stats',label)}
 if(meta.time)append('stats',el('p','Recently updated: '+[...rows].sort((a,b)=>b.updated_at.localeCompare(a.updated_at)).slice(0,3).map(r=>r.name).join(', ')))
 $('activitylog').replaceChildren(...(meta.events?.length?meta.events.map(e=>el('p',e.type.replace(/Event$/,'')+' · '+e.repo.name+' · '+new Date(e.created_at).toLocaleDateString())):[el('p','No recent public events available.')]))})
 const whatsappUrl = 'https://wa.me/' + social.whatsapp.replace(/[^0-9]/g, '')
 $('whatsapp').href = whatsappUrl
 $('whatsapp').textContent = 'WhatsApp · ' + social.whatsapp + ' ↗'
 $('contactform').onsubmit = event => {
  event.preventDefault()
  const fields = new FormData(event.currentTarget)
  const subject = fields.get('subject').trim()
  const signature = fields.get('name').trim() + ' <' + fields.get('email').trim() + '>'
  const body = fields.get('message').trim() + '\n\n' + signature
  if (event.submitter?.value === 'whatsapp') {
   const message = encodeURIComponent(subject + '\n\n' + body)
   window.open(whatsappUrl + '?text=' + message, '_blank', 'noopener,noreferrer')
   $('mailstatus').textContent = 'Review your draft in WhatsApp and tap Send.'
  } else {
   location.href = 'mailto:' + social.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
   $('mailstatus').textContent = 'Review and send the draft in your email app.'
  }
 }
 document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
 let timer;const intro=$('intro');function play(){intro.showModal();signature();timer=setTimeout(()=>intro.close(),reduced.matches?350:5500)}
 intro.onclose=()=>{clearTimeout(timer);try{sessionStorage.setItem('ma-intro','done')}catch{/* disabled storage */}}
 $('skipIntro').onclick=()=>intro.close();$('replay').onclick=play;let seen=false;try{seen=sessionStorage.getItem('ma-intro')==='done'}catch{/* disabled storage */}if(!seen&&!reduced.matches)play()
 sectionPoses()
 sky()
}
