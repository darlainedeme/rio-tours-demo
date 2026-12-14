import {mountPlanner} from './planner.js'
const $=s=>document.querySelector(s)
const page=JSON.parse($('#page').textContent)
const review=new URL(location.href).searchParams.get('review')==='1'
if(review){
  document.querySelectorAll('.audit').forEach(n=>n.hidden=false)
  document.querySelectorAll('a[href]').forEach(a=>{
    const u=new URL(a.href)
    if(u.origin===location.origin&&u.pathname.endsWith('/')){u.searchParams.set('review','1');a.href=u.href}
  })
}
const menu=$('.menubtn'),mast=$('.mast'),nav=$('#nav')
function openMenu(value){
  menu.setAttribute('aria-expanded',String(value))
  menu.setAttribute('aria-label',value?menu.dataset.close:menu.dataset.open)
  mast.classList.toggle('expanded',value)
}
menu.onclick=()=>{const next=!mast.classList.contains('expanded');openMenu(next);if(next)nav.querySelector('a').focus({preventScroll:true})}
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('expanded')){openMenu(false);menu.focus()}})
document.addEventListener('focusin',e=>{if(!mast.contains(e.target))openMenu(false)})
matchMedia('(min-width: 1081px)').addEventListener('change',()=>openMenu(false))
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{a.hash=location.hash}))
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('[data-dismiss]').onclick=()=>d.close()
 d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)d.close()}})
 d.onclose=()=>{if(d.returnValue==='menu')menu.focus()}
})
$('[data-credits]').onclick=()=>$('.credits').showModal()
if($('.scene')){
 let idx=0,seq=0
 const slide=async diff=>{
   const s=++seq,{slides}=page
   idx=(idx+slides.length+diff)%slides.length
   const data=slides[idx],img=new Image()
   img.alt=data.alt;img.className='scene-img enter'
   img.sizes='(max-width: 840px) 1040px, 100vw';img.srcset=data.srcset;img.src=data.src
   try{await img.decode()}catch{if(!img.naturalWidth)return}
   if(s!==seq)return
   const old=$('.scene').lastElementChild
   $('.scene').append(img)
   requestAnimationFrame(()=>requestAnimationFrame(()=>img.classList.remove('enter')))
   setTimeout(()=>(old.closest('picture')||old).remove(),750)
   $('.where span').textContent=data.name
   $('#index').textContent=String(idx+1).padStart(2,'0')
   $('.track i').style.transform='translateX('+idx*100+'%)'
 }
 $('.prev').onclick=()=>slide(-1)
 $('.next').onclick=()=>slide(1)
 let tx,ty
 $('.hero').addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true})
 $('.hero').addEventListener('touchend',e=>{
   const dx=tx-e.changedTouches[0].clientX,dy=ty-e.changedTouches[0].clientY
   if(Math.abs(dx)>70&&Math.abs(dy)<40)slide(dx>0?1:-1)
 },{passive:true})
}
mountPlanner(page)
