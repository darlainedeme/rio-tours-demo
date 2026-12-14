import {routes,languages,locales,site} from './config.js'
import {planner} from './words.js'

const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key=['language','start','end','time','adults','children','visit','pace','area','access','name','contact','requests','seen','budget','extra']
export function matches(tags,time,pace){
 const hours=[24,3,4,9,24][time]
 return routes.map((r,i)=>({i,score:r.tags.filter(id=>tags.includes(id)).length+(tags.includes(12)?1:0),r}))
   .filter(x=>x.score && x.r.hours<=hours)
   .sort((a,b)=>b.score-a.score || (Number(pace)===1?a.r.level-b.r.level:0) || a.i-b.i).slice(0,2)
}
export function summary(l,data,titles){
 const t=planner[l]
 const lines=[t.msg,'']
 if(data.choice>=0)lines.push(t.chosen+' · '+titles[data.choice])
 lines.push(t.interest+' · '+data.tags.map(i=>t.interests[i]).join(', '))
 for(const [index,k] of key.entries()){
   if(data[k]===undefined||String(data[k]).trim()==='')continue
   let v=String(data[k]).trim()
   if(k==='language')v=languages[v]
   if(k==='start'||k==='end')v=new Intl.DateTimeFormat(locales[l],{dateStyle:'long',timeZone:'UTC'}).format(new Date(v))
   if(['time','visit','pace'].includes(k))v=t[k][v]
   lines.push(t.fields[index]+' · '+v)
 }
 return [...lines,'',t.end].join('\n')
}
export function mountPlanner({l,titles,page}){
 const dialog=document.querySelector('#planner'),content=document.querySelector('#content'),t=planner[l]
 const initial=i=>({tags:i>=0?[...routes[i].tags]:[],choice:i,time:0,visit:0,pace:0,language:l,adults:1,children:0})
 let step=0,data=initial(-1),origin=null
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date())
 const field=(id,type='text',extra='',hint='',full=false)=>{
   const k=key[id],v=esc(data[k]),attr=`name="${k}" id="pref-${k}" ${extra} placeholder="${esc(hint)}"`
   const input=type==='textarea'?`<textarea rows="2" ${attr}>${v}</textarea>`:`<input type="${type}" ${attr} value="${v}">`
   return `<label class="${full?'wide':''}">${t.fields[id]}${input}</label>`
 }
 const select=(id,values,full=false)=>`<label class="${full?'wide':''}">${t.fields[id]}<select name="${key[id]}">${values.map((v,i)=>`<option value="${i}" ${i==data[key[id]]?'selected':''}>${v}</option>`).join('')}</select></label>`
 function body(){
   if(step===0)return `<div class="choices">${t.interests.map((v,i)=>`<label><input type="checkbox" name="tags" value="${i}" ${data.tags.includes(i)?'checked':''}><span>${v}</span></label>`).join('')}</div>`
   if(step===1)return `<fieldset><legend>${t.fields[0]}</legend><div class="choices radio">${Object.entries(languages).map(([k,v])=>`<label><input type="radio" name="language" value="${k}" ${data.language===k?'checked':''}><span lang="${locales[k]}">${v}</span></label>`).join('')}</div></fieldset>
    <div class="fields">${field(1,'date','min="'+today()+'"')}${field(2,'date','min="'+today()+'"')}
     ${select(3,t.time,true)}${field(4,'number','min="1" step="1" inputmode="numeric" required')}${field(5,'number','min="0" step="1" inputmode="numeric" required')}
     ${select(6,t.visit)}${select(7,t.pace)}
     ${field(8,'text','maxlength="60"',t.hint[2])}${field(9,'text','maxlength="140"',t.hint[3])}
    </div>`
   if(step===2)return `<div class="fields">${field(10,'text','maxlength="65" autocomplete="name"')}${field(11,'text','maxlength="100"',t.hint[4])}
     ${field(12,'textarea','maxlength="245"',t.hint[5],true)}${field(13,'text','maxlength="140"')}${field(14,'text','maxlength="65"',t.hint[6])}
     ${field(15,'textarea','maxlength="190"','',true)}</div><p class="privacy">${t.request}</p>`
   const recs=matches(data.tags,data.time,data.pace)
   const msg=summary(l,data,titles)
   return `${data.choice<0?(recs.length?`<p class="smalltitle">${t.suggest}</p>${recs.map(({i,r})=>`<button type="button" class="suggest" data-add="${i}"><span>${titles[i]} · ${String(r.hours).replace('.5',' h 30')+(r.hours%1?'':' h')}</span><b>+ ${t.add}</b></button>`).join('')}`:`<p class="custommatch">${t.fallback}</p>`):''}
   <div class="message" tabindex="0" dir="auto">${esc(msg)}</div>
   <div class="send">
   <a class="btn solid" data-wa href="https://wa.me/${site.phone}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer">${t.send} ↗</a>
   <a class="btn email" href="mailto:${site.email}?subject=${encodeURIComponent(t.subject)}&amp;body=${encodeURIComponent(msg)}">${t.mail} ↗</a>
   <button type="button" data-copy class="minor">${t.copy}</button></div><p role="status" id="status"></p>`
 }
 function draw(){
   content.innerHTML=`<form novalidate><div class="bar" aria-hidden="true"><div style="width:${(step+1)*25}%"></div></div>
   <p class="smalltitle">${t.step} ${step+1} / 4</p><h2 id="step-name" tabindex="-1">${t.headings[step]}</h2><p class="sub">${t.sub[step]}</p>
   ${data.choice>=0?`<div class="chosen">${t.chosen} · ${titles[data.choice]}<button type="button" data-remove>${t.remove} ×</button></div>`:''}
   ${body()}<p id="alert" role="alert"></p>
   <div class="stepfoot">${step?`<button type="button" data-back>← ${t.back}</button>`:''}
   ${step<3?`<button type="submit" class="btn solid">${step===2?t.review:t.next} →</button>`:`<button type="button" data-edit>${t.edit}</button><button type="button" data-reset>${t.clear}</button>`}</div>
   ${!step?`<p class="privacy">${t.privacy}</p>`:''}</form>`
   dialog.scrollTop=0
   content.querySelector('h2').focus({preventScroll:true})
 }
 function save(){
  const form=content.querySelector('form')
  if(!form)return
  const formData=new FormData(form)
  if(step===0)data.tags=formData.getAll('tags').map(Number)
  for(const k of key)if(formData.has(k))data[k]=formData.get(k)
 }
 const fail=(n,field)=>{
   const alert=content.querySelector('#alert')
   alert.textContent=t.errors[n]
   const el=content.querySelector('[name="'+field+'"]')
   el.setAttribute('aria-invalid','true')
   el.setAttribute('aria-describedby','alert')
   el.focus()
 }
 content.addEventListener('submit',e=>{
   e.preventDefault()
   save()
   if(!step&&!data.tags.length)return fail(0,'tags')
   if(step===1){
     for(const k of ['start','end'])if(!e.target.elements[k].validity.valid || (data[k] && data[k]<today()))return fail(1,k)
     if(data.start&&data.end&&data.start>data.end)return fail(1,'end')
     for(const k of ['adults','children'])if(!e.target.elements[k].validity.valid || !Number.isSafeInteger(+data[k]))return fail(2,k)
   }
   if(step===2&&data.contact.trim()&&!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.trim())||(/^\+?[\d ().-]+$/.test(data.contact.trim())&&data.contact.replace(/\D/g,'').length>=7)))return fail(3,'contact')
   if(step<3){step++;draw()}
 })
 content.addEventListener('input',e=>{e.target.removeAttribute('aria-invalid');content.querySelector('#alert').textContent='';save()})
 content.addEventListener('click',async e=>{
   const el=e.target.closest('button[type=button]')
   if(!el)return
   save()
   if(el.hasAttribute('data-back'))step--
   if(el.hasAttribute('data-edit'))step=0
   if(el.hasAttribute('data-reset')){step=0;data=initial(-1)}
   if(el.hasAttribute('data-add'))data.choice=Number(el.dataset.add)
   if(el.hasAttribute('data-remove'))data.choice=-1
   if(el.hasAttribute('data-copy')){
     const msg=content.querySelector('.message')
     try{await navigator.clipboard.writeText(msg.textContent);content.querySelector('#status').textContent=t.copied}
     catch{const sel=window.getSelection();sel.selectAllChildren(msg);content.querySelector('#status').textContent=t.manual}
     return
   }
   draw()
 })
 document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{
   const i=b.dataset.plan===''?-1:Number(b.dataset.plan)
   if(origin!==i){data=initial(i);step=0;origin=i}
   dialog.returnValue=b.classList.contains('mobileplan')?'menu':''
   dialog.showModal()
   draw()
 }))
}
