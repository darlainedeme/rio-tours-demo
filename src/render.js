import {site,home,base,photo,pathFor,slides,routes,languages,locales} from './config.js'
import { images } from './images.js'
import { alt } from './alt.js'
import { copy } from './copy.js'
import { itineraries } from './tours.js'
import { planner } from './words.js'

const all = Object.keys(languages)
const links = ['tours','about','custom','contact']
const num = n => String(n).padStart(2,'0')
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon = (path,cls='') => `<svg aria-hidden="true" class="ico ${cls}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`
const arrow=icon('<path d="M3 12h17m-7-7 7 7-7 7"/>','arr')
const diagonal=icon('<path d="M5 19 19 5M6 5h13v13"/>','diag')
const pin=icon('<path d="M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>')
const globe=icon('<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19"/>')
const close=icon('<path d="M5 5l14 14M5 19 19 5"/>')
const seal=icon('<path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5z"/><path d="m8.5 12 2.3 2.5L16 9"/>')
const mark=`<svg viewBox="0 0 68 47" aria-hidden="true" class="mark" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="19" cy="12" r="7.2" stroke="none" fill="currentColor"/>
  <path d="M3 32c10 0 10-9 16-9 5 0 6 6 11 6C38 29 37 5 46 5c8 0 7 25 19 25M3 37q7-4 15-1t16 0 16 0 15 0M12 43q4-2 10 0t13 0 13 0 10 0"/>
</svg>`
const word = `${mark}<span>Rio <i>with</i> Ernani</span>`
const ext = 'target="_blank" rel="noopener noreferrer"'
const abbr = () => Object.entries(languages).map(([lang,label])=>`<span lang="${locales[lang]}">${label}</span>`).join(' <b>·</b> ')
const btn = (t,css='solid',i='')=>`<button class="btn ${css}" data-plan="${i}">${t} ${diagonal}</button>`
const duo=arr=>`${arr[0]} <i>${arr[1]}</i>`
const dates=(date,l)=>new Intl.DateTimeFormat(locales[l],{dateStyle:'long',timeZone:'UTC'}).format(new Date(date))
const duration=(n,l)=>n%1?Math.floor(n)+' h 30'+(l==='fr'?'':' min'):n+' h'
function picture(key,l,sizes='(min-width: 850px) 32vw, 96vw',cls='',eager=false){
 const {w,h,widths}=images[key]
 return `<img class="${cls}" alt="${esc(alt[key][all.indexOf(l)])}" width="${w}" height="${h}" src="${photo(key,800)}" srcset="${widths.map(v=>photo(key,v)+' '+v+'w').join(', ')}" sizes="${sizes}" ${eager?'fetchpriority="high" loading="eager"':'loading="lazy"'} decoding="async">`
}
function nav(l,tour){
 const t=copy[l]
 return `<a class="skip" href="#main">${t.skip}</a>
 <header id="top" class="mast"><div class="wrap navline">
 <a href="${home(l)}" class="logo">${word}</a>
 <nav id="nav" aria-label="${t.main}">${links.map((id,i)=>`<a href="${home(l)}#${id}">${t.nav[i]}</a>`).join('')}${btn(t.cta,'sun mobileplan')}</nav>
 <div class="tools"><nav aria-label="${t.lang}" class="langs">${all.map(k=>`<a data-lang="${k}" lang="${locales[k]}" hreflang="${locales[k]}" title="${languages[k]}" aria-label="${k.toUpperCase()} · ${languages[k]}" href="${pathFor(k,tour)}" ${l===k?'aria-current="page"':''}>${k.toUpperCase()}</a>`).join('')}</nav>
 ${btn(t.cta,'topcta',tour?routes.indexOf(tour):'')}
 <button class="menubtn" aria-label="${t.menu}" aria-expanded="false" aria-controls="nav" data-close="${t.close}" data-open="${t.menu}"><span></span><span></span></button></div>
 </div></header>`
}
function hero(l){
 const t=copy[l]
 return `<section class="hero" aria-labelledby="headline">
 <div class="scene"><picture><source media="(max-width: 650px)" sizes="100vw" srcset="${photo('car-mobile',480)} 480w, ${photo('car-mobile',850)} 850w">${picture(slides[0][0],l,'(max-width: 840px) 1040px, 100vw','scene-img',true)}</picture></div>
 <div class="wrap lead">
 <p class="kicker light"><span></span>${t.tag}</p>
 <h1 id="headline">${duo(t.headline)}</h1>
 <p class="intro">${t.intro}</p>
 <div class="speaks" role="group" aria-label="${t.spoken}">${globe}<span class="sr">${t.spoken}</span>${abbr()}</div>
 <div class="actions"><a class="btn sun" href="#tours">${t.explore} ${arrow}</a><button class="textlink" data-plan="">${t.custom} ${diagonal}</button></div>
 </div>
 <div class="wrap deck"><div class="pager"><span id="index">01</span><span class="track"><i></i></span>${num(slides.length)}</div>
 <div class="where">${pin}<span aria-live="polite">${slides[0][1]}</span></div>
 <div class="arrows"><button class="circle prev" aria-label="${t.previous}">${arrow}</button><button class="circle next" aria-label="${t.next}">${arrow}</button></div></div>
 </section>`
}
function card(l,r,i){
 const t=copy[l], [title,desc]=itineraries[l][i]
 return `<article class="tile"><a href="${pathFor(l,r)}" title="${t.details}">
 <div class="frame">${picture(r.pictures[0],l,'(min-width: 1000px) 30vw,(min-width: 650px) 45vw,92vw')}</div>
 <div class="data"><span>${num(i+1)}</span><span>${duration(r.hours,l)} &nbsp; · &nbsp; ${t.level[r.level]}</span></div>
 <h3>${title} ${diagonal}</h3></a><p>${desc}</p></article>`
}
function prompt(t,n){
 if(!site.preview)return ''
 return `<span hidden class="audit"><strong>${t.draft} · ${num(n)}</strong> ${t.review[n-1]}</span>`
}
function main(l){
 const t=copy[l]
 return `${hero(l)}
 <section id="tours" class="wrap pad"><div class="chapter"><div><p class="kicker">${t.label}</p><h2>${duo(t.collection)}</h2></div><p>${t.deck}</p></div>${prompt(t,4)}
 <div class="tiles">${routes.map((r,i)=>card(l,r,i)).join('')}</div></section>
 <section class="story"><div class="spread wrap">
 <div class="montage">${picture('window',l,'(min-width: 900px) 36vw,70vw','big') }${picture('arches',l,'(min-width: 900px) 22vw,43vw','little')}</div>
 <div class="words"><p class="kicker">${t.local}</p><h2>${duo(t.story)}</h2><p>${t.note}</p><p>${t.note2}</p>
 <a href="${pathFor(l,routes[1])}" class="textlink">${t.storycta} ${arrow}</a>
 <a href="https://www.instagram.com/p/Cg5_DG7gZlJ/" class="minor" ${ext}>${t.post} ${diagonal}</a>${prompt(t,3)}</div></div></section>
 <section class="wrap pad spread guide" id="about">
 <div class="words"><p class="kicker">${t.about} · ${site.guide}</p><h2>${duo(t.hello)}</h2>
 <p>${t.bio} ${site.guidingSince?t.since+' '+site.guidingSince+'.':''}</p><p>${t.bio2}</p>
 <p class="guide-langs">${t.spoken}<br>${abbr()}</p>${prompt(t,2)}
 <div class="verify">${seal}<div><strong>${t.verify} · Cadastur ${site.certificate}</strong>
 <span>${t.ministry} · ${t.valid} ${dates(site.expires,l)}</span>
 <a href="${site.cadastur}" ${ext}>${t.lookup} ${diagonal}</a>
 <a href="${site.registry}">${t.download} (XLSX) ↓</a>
 <a href="${site.dataset}" ${ext} class="ref">${t.row} ${diagonal}</a></div></div>
 ${prompt(t,8)}</div>
 <figure>${picture(site.portrait||'skyline',l,'(min-width: 880px) 41vw,90vw')}
 <figcaption>${site.portrait?site.guide:'Mirante Dona Marta'} <i>Rio de Janeiro</i></figcaption>${prompt(t,1)}</figure>
 </section>
 ${site.reviews.length?`<section class="wrap pad"><h2>${t.testimonials}</h2>${site.reviews.map(r=>`<blockquote>${esc(r.quote[l])}<a href="${esc(r.source)}">${esc(r.author)}</a></blockquote>`).join('')}</section>`:''}
 <section class="custom" id="custom">
 <div class="words"><p class="kicker">${t.bespoke}</p><h2>${duo(t.personal)}</h2><blockquote>${t.example}</blockquote><p>${t.lead}</p>${btn(t.start,'sun')}${prompt(t,5)}</div>
 ${picture('shore',l,'(min-width: 840px) 48vw,100vw')}</section>
 <section class="faq pad wrap"><div><p class="kicker">FAQ</p><h2>${t.faqTitle}</h2>${prompt(t,6)}</div><div>${t.faq.map(([q,a])=>`<details><summary>${q}<span aria-hidden="true"></span></summary><p>${a}</p></details>`).join('')}</div></section>`
}
function tourBody(l,r,i){
 const t=copy[l],d=t.detail,[title,desc,fit,steps,tickets,info]=itineraries[l][i],n=(i+1)%routes.length
 return `<article class="wrap tour">
 <a class="back" href="${home(l)}#tours">${arrow} ${d[0]}</a>
 <header><p class="kicker">${t.label} · ${num(i+1)}</p><h1>${title}</h1><p>${desc}</p></header>
 <div class="tourhero">${picture(r.pictures[0],l,'90vw','',true)}</div>
 <div class="tourcols"><div class="sequence"><p class="kicker">${d[1]}</p><h2>${r.area}</h2>
 <ol>${steps.map((s,j)=>`<li><span aria-hidden="true">${num(j+1)}</span>${s}</li>`).join('')}</ol>${prompt(t,4)}</div>
 <aside><dl>${[[d[2],duration(r.hours,l)],[d[3],t.level[r.level]],[d[4],fit],[d[11],abbr()]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 ${btn(d[7],'solid',i)}<p>${d[8]}</p></aside></div>
 <div class="pair">${r.pictures.slice(1).map(p=>picture(p,l,'(min-width: 700px) 44vw,90vw')).join('')}</div>
 <div class="tips"><div><h2>${d[5]}</h2><p>${tickets}</p><a href="${r.official}" ${ext} class="textlink">${d[9]} ${diagonal}</a></div><div><h2>${d[6]}</h2><p>${info}</p></div>${prompt(t,6)}</div>
 <div class="nexttour">${btn(d[7],'solid',i)}<a class="textlink" href="${pathFor(l,routes[n])}">${d[10]} · ${itineraries[l][n][0]} ${arrow}</a></div></article>`
}
function footer(l){
 const t=copy[l]
 return `<footer id="contact"><div class="wrap">
 <div class="contact"><div><p class="kicker">${t.direct}</p><h2>${t.foot}</h2>${btn(t.cta,'sun')}</div>
 <div><a href="https://wa.me/${site.phone}?text=${encodeURIComponent(planner[l].greeting)}" ${ext}>WhatsApp · ${site.phoneDisplay} ${diagonal}</a>
 <a href="mailto:${site.email}">${site.email} ${diagonal}</a>
 <a href="https://www.instagram.com/${site.instagram}/" ${ext}>@${site.instagram} ${diagonal}</a>${prompt(t,7)}</div></div>
 <div class="end"><a class="logo" href="${home(l)}">${word}</a>${site.preview?`<span>${t.demo}</span>`:''}<button data-credits>${t.credits}</button><a href="#top">${t.top} ↑</a></div></div></footer>
 <dialog class="credits" aria-labelledby="credits-title"><div class="dialogtop"><h2 id="credits-title">${t.credits}</h2><button class="circle" data-dismiss aria-label="${t.close}">${close}</button></div><div class="credit-list">
 ${Object.entries(images).map(([k,x])=>`<div><a href="${x.link}" ${ext}>${esc(alt[k][all.indexOf(l)])} · ${esc(x.photographer)} ${diagonal}</a><a href="${x.license}" ${ext}>${x.rights||'Unsplash License'}</a></div>`).join('')}</div></dialog>
 <dialog id="planner" aria-labelledby="step-name"><div class="dialogtop"><span>${mark} ${t.cta}</span><button class="circle" data-dismiss aria-label="${t.close}">${close}</button></div><div id="content"></div></dialog>`
}
export function render(l,r){
 const i=routes.indexOf(r),t=copy[l],title=r?itineraries[l][i][0]+' · '+t.title:t.title,desc=r?itineraries[l][i][1]:t.desc
 const absolute=p=>new URL(p,site.url).href, url=absolute(pathFor(l,r))
 const social=absolute(base+'photos/'+(r?r.pictures[0]==='sunset'?'beach':r.pictures[0]:'car')+'-share.jpg')
 const business={'@context':'https://schema.org','@type':'LocalBusiness',name:site.guide,url:absolute(home(l)),image:social,telephone:'+'+site.phone,email:site.email,address:{'@type':'PostalAddress',addressLocality:'Rio de Janeiro',addressRegion:'RJ',addressCountry:'BR'},areaServed:'Rio de Janeiro',sameAs:['https://www.instagram.com/'+site.instagram+'/'],knowsLanguage:Object.values(locales),identifier:'Cadastur '+site.certificate}
 const payload={l,titles:itineraries[l].map(x=>x[0]),page:i,slides:slides.map(([k,name])=>({name,alt:alt[k][all.indexOf(l)],src:photo(k,800),srcset:images[k].widths.map(w=>photo(k,w)+' '+w+'w').join(', ')}))}
 return `<!doctype html>
<html lang="${locales[l]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${site.preview?'<meta name="robots" content="noindex, nofollow, noarchive">':''}
<meta name="theme-color" content="#faf8f2"><link rel="canonical" href="${url}">
${all.map(k=>`<link rel="alternate" hreflang="${locales[k]}" href="${absolute(pathFor(k,r))}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${absolute(pathFor('en',r))}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${social}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${({en:'en_GB',pt:'pt_BR',es:'es_ES',fr:'fr_FR'})[l]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}icon.svg">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}fonts/newsreader-standard-normal.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}fonts/newsreader-standard-italic.woff2">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(business)}</script></head>
<body class="${r?'detail':'home'}">${nav(l,r)}<main id="main" tabindex="-1">${r?tourBody(l,r,i):main(l)}</main>${footer(l)}
<script type="application/json" id="page">${JSON.stringify(payload).replaceAll('<','\\u003C')}</script>
<script type="module" src="/client.js"></script></body></html>`
}
