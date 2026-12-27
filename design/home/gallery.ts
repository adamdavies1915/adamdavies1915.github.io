import { escapeText as e, mark } from '../index'
import { rosette } from '../blocks/stone'
import { riverfront } from '../blocks/fair'
import bust from '../../brand/identity/marble-rose.webp?url'
import './walk.css'

const repeat=(n:number,draw:(i:number)=>string)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const art=(content:string)=>`<svg class="walk-stone" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">${content}</svg>`
const mirror=(content:string)=>content+'<g transform="translate(1000 0) scale(-1 1)">'+content+'</g>'

// The open arch is a real hole. The next facade and the receding floor show through it.
const pillar=`<g fill="var(--paper)">
 <path d="M344 497V194h25v303Z"/>
 ${repeat(5,i=>`<path d="M${347+i*4.5} 204v283" stroke-width="1.4"/>`)}
 <path d="M340 200h33v-7h-33ZM336 193h41v-6h-41ZM332 187h49v-8h-49Z"/>
 <path d="M340 488h33v8h-33ZM336 496h41v7h-41ZM331 503h51v9h-51Z"/>
 <path d="M332 180h49m-45 6h41m-37 7h33" stroke="var(--accent)" />
 </g>`
const opening='M385 510V187A115 115 0 0 1 615 187V510Z'
const masonry=art(`
 <path stroke="none" fill="var(--paper)" fill-rule="evenodd" d="M0 0H1000V512H0Z${opening}"/>
 <g opacity=".7">
 ${mirror(`<path d="M0 60H321V473H0M0 68H316V465H0M0 478H325V509H0M0 485H318V502H0"/>
 <path d="M17 68V465M23 68V465M306 68V465M300 68V465"/>
 ${pillar}`)}
 <path d="M0 7H1000M0 14H1000M0 39H1000M0 47H1000"/>
 ${repeat(100,i=>`<path d="M${i*10+2} 39v6h5v-6"/>`)}
 ${repeat(40,i=>`<path transform="translate(${i*25+2} 18)" d="M0 16H18V0H2V12H13V5H7V8M22 0V16"/>`)}
 <g transform="translate(500 187)">
 ${[116,122,127,145,151,155].map(r=>`<path d="M-${r} 0a${r} ${r} 0 0 1 ${r*2} 0" fill="var(--paper)"/>`).reverse().join('')}
 ${repeat(31,i=>`<path d="M0 -145v18" transform="rotate(${(i-15)*6})"/>`)}
 <path d="M-18 -156H18L11 -107H-11Z" stroke="var(--accent)" fill="var(--paper)"/>
 <path d="M0 -149l7 16 -7 16 -7 -16Z" fill="var(--accent)"/>
 </g></g>
 <path d="${opening}" stroke="var(--accent)" stroke-width="1.5"/>
 <path d="M0 510H1000" stroke-width="3"/>
 <path d="M0 512H1000V600H0Z" fill="var(--floor)" stroke="none"/>
 <g opacity=".65">
 ${repeat(15,i=>`<path d="M${500+(i-7)*78} 511L${500+(i-7)*111} 600"/>`)}
 <path d="M0 522H1000M0 540H1000M0 568H1000M0 574H1000"/>
 </g>
 <path d="M385 512L337 600M615 512L663 600" stroke="var(--accent)" stroke-width="2"/>`)
const hall=art(`<path d="M0 0H1000V600H0Z" fill="var(--hall-shadow)"/>
 <g opacity=".6">${repeat(12,i=>`<path d="M500 300L${i*100} 600M500 300L${i*100} 0"/>`)}
 ${repeat(6,i=>`<rect x="${270+i*26}" y="${30+i*27}" width="${460-i*52}" height="${540-i*54}"/>`)}</g>`)
const plinth=`<svg class="walk-plinth" viewBox="0 0 280 118" preserveAspectRatio="none" fill="var(--paper)" stroke="currentColor" aria-hidden="true">
 <path d="M29 6H251V14H29ZM35 14H245V20H35ZM42 20H238V98H42ZM35 98H245V105H35ZM26 105H254V113H26Z"/>
 <path d="M50 27H230V91H50Z" stroke="var(--accent)"/><path d="M55 32H225V86H55Z"/>
 <g transform="translate(96 47) scale(.56)" stroke="none" fill="var(--accent)">${mark.replace('<svg','<svg width="156" height="46"')}</g></svg>`

export type Exhibit = { title:string; description:string; href:string; action:string; dark?:string; light?:string }
export function galleryHTML(projects:Exhibit[],url=(path:string)=>path){
 const rooms=[{
   title:'Adam Davies', text:'I’m a software engineer in New Orleans. My favourite way to find a project is to get on my bike.',
   visual:`<div class="walk-bust"><img src="${bust}" alt="Adam Davies in a bike helmet, sculpted in rose marble">${plinth}</div>`,
   action:'<button class="walk-enter" type="button">Walk into the gallery ↓</button>'
 },...projects.map(item=>{
   const href=e(item.href)
   const poster=item.dark && item.light?`<img class="walk-night" src="${e(item.dark)}" alt=""><img class="walk-day" src="${e(item.light)}" alt="">`:
    `<div class="walk-type">${rosette}<span>${e(item.title)}</span>${mark}</div>`
   return {title:item.title,text:item.description,
    visual:`<a class="walk-frame" href="${href}" aria-label="${e(item.title)}">${poster}</a>`,
    action:`<a href="${href}">${e(item.action)} →</a>`}
 })]
 const end=rooms.length
 return `<header class="walk-head">
  <a href="${url('/')}" aria-label="Adam Davies home">${mark}</a>
  <span>The Permanent Exposition</span>
  <nav><a href="${url('/projects/')}">All projects</a><a href="${url('/blog/')}">Writing</a>
  <button type="button" class="walk-light"></button></nav>
 </header>
 <div class="walk-route" style="--steps:${end}">
  <div class="walk-stage">
   <div class="walk-scene">
   ${rooms.map(({title,text,visual,action},i)=>`<section class="walk-room" style="z-index:${end-i}">
    ${hall}${masonry}
    <div class="walk-display">${visual}</div>
    <div class="walk-caption" style="--letters:${Math.max(10,title.length)}"><${i?'h2':'h1'}>${e(title)}</${i?'h2':'h1'}><p>${e(text)}</p>${action}</div>
   </section>`).join('')}
   <section class="walk-room walk-outside"><div><h2>Back on the river</h2>
    <p>There’s more to read about what happens between bike rides.</p>
    <a href="${url('/blog/')}">Read my essays →</a></div>${riverfront()}</section>
   </div>
   <nav class="walk-controls" aria-label="Gallery stops">
    <button type="button" aria-label="Previous room">←</button>
    <select aria-label="Go to room">${rooms.map(({title},i)=>`<option value="${i}">${i?e(title):'Entrance'}</option>`).join('')}<option value="${end}">Riverfront</option></select>
    <button type="button" aria-label="Next room">→</button>
   </nav>
  </div>
 </div>
`
}
export function activateWalk(root:HTMLElement){
 root.classList.add('walking')
 const route=root.querySelector<HTMLElement>('.walk-route')!
 const stage=root.querySelector<HTMLElement>('.walk-stage')!
 const header=root.querySelector<HTMLElement>('.walk-head')!
 const panels=Array.from(root.querySelectorAll<HTMLElement>('.walk-room'))
 const end=panels.length-1
 const picker=stage.querySelector('select')!
 const [prev,next]=stage.querySelectorAll<HTMLButtonElement>('.walk-controls button')
 const light=root.querySelector<HTMLButtonElement>('.walk-light')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const compact=matchMedia('(max-aspect-ratio: 6/5), (max-width: 780px), (max-height: 480px)')
 const simple=()=>reduced.matches||compact.matches
 function label(){light.textContent=root.dataset.edition==='night'?'Day mode':'Night mode'}
 label()
 light.onclick=()=>{root.dataset.edition=root.dataset.edition==='night'?'day':'night';label();root.dispatchEvent(new Event("editionchange"))}
 const clamp=(x:number)=>Math.min(1,Math.max(0,x))
 let active=-1
 function paint(){
   const flat=simple()
   const extent=route.offsetHeight-stage.offsetHeight
   const top=header.offsetHeight
   const position=flat||extent<=0?0:end*clamp((top-route.getBoundingClientRect().top)/extent)
   const index=Math.floor(position)
   const t=clamp((position-index-.17)/.72)
   const travel=t*t*(3-2*t)
   const current=index+Number(travel>=.5)
   if(active!==current){
     active=current
     picker.value=String(current)
     prev.disabled=current===0
     next.disabled=current===end
   }
   panels.forEach((panel,i)=>{
     panel.inert=!flat&&i!==current
     panel.hidden=!flat&&(i<index||i>index+2)
     if(panel.hidden)return
     // Each successive facade is one fifth the size through the arch.
     const d=index+travel-i
     panel.style.transform=flat?'':`scale(${5**d})`
     panel.style.opacity=flat?'':String(d>0?clamp((.96-d)*4):clamp(1+d*.38))
   })
 }
 function go(n:number){
   if(simple()){
     panels[n].scrollIntoView({block:'start'})
     return
   }
   const stride=(route.offsetHeight-stage.offsetHeight)/end
   window.scrollTo({top:window.scrollY+route.getBoundingClientRect().top-header.offsetHeight+n*stride,behavior:Math.abs(active-n)>1?'instant':'smooth'})
 }
 prev.onclick=()=>go(Math.max(0,active-1))
 next.onclick=()=>go(Math.min(end,active+1))
 picker.onchange=()=>go(+picker.value)
 root.querySelector<HTMLButtonElement>('.walk-enter')!.onclick=()=>go(1)
 let frame=0
 function update(){
   if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})
 }
 const controller=new AbortController()
 const options={signal:controller.signal}
 window.addEventListener('scroll',update,{...options,passive:true})
 window.addEventListener('resize',update,options)
 reduced.addEventListener('change',update,options)
 const removal=new MutationObserver(()=>{
   if(root.isConnected)return
   controller.abort()
   cancelAnimationFrame(frame)
   removal.disconnect()
 })
 requestAnimationFrame(()=>{
   if(root.isConnected)removal.observe(document.body,{subtree:true,childList:true})
   else controller.abort()
   paint()
 })
 return root
}
