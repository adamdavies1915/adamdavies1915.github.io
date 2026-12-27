import {escapeText as e,mark} from '../index'
import {rosette} from './stone'
import './rooms.css'

const many=(n:number,fn:(i:number)=>string)=>Array.from({length:n},(_,i)=>fn(i)).join('')
export function riverfront(){
 const wing=`<path d="M130 315V197L460 279V315Z" fill="var(--hall)"/>
 ${many(8,i=>`<path d="M${146+41*i} 315v-${71-i*9}a15 20 0 0 1 30 0v${71-i*9}Z" fill="var(--deep)"/>`)}
 <path d="M130 197L460 279" stroke="var(--clay)" stroke-width="12"/>
 ${many(4,i=>`<g transform="translate(${180+i*74} ${207+i*18})"><path d="M0 0V-67" stroke="var(--text)" stroke-width="2"/><path d="M0 -67l37 10 -37 11Z" fill="var(--gold)"/></g>`)}`
 return `<svg class="ad-river" viewBox="0 0 1200 392" role="img" aria-label="A cable car crosses the river by a great wheel, a radio tower and a domed pavilion.">
   <circle cx="210" cy="196" r="120" fill="var(--gold)"/>
   ${many(14,i=>`<path stroke="var(--paper)" stroke-width="${1+i*.5}" d="M${210-Math.sqrt(14400-(10*i-21)**2)} ${175+i*10}h${2*Math.sqrt(14400-(10*i-21)**2)}"/>`)}
   <g transform="translate(620 0)">
     <g transform="translate(-18 0) scale(.91 1)">${wing}<g transform="scale(-1 1)">${wing}</g></g>
     <path d="M-191 316V201a173 173 0 0 1 346 0v115Z" fill="var(--clay)"/>
     ${many(9,i=>`<path d="M-18 28Q${-18+(i-4)*37} 69 ${-18+(i-4)*40} 202" stroke="var(--gold)" stroke-width="3" fill="none"/>`)}
     <path fill="var(--deep)" d="M-200 191h364v124h-364Z"/>
     <path d="M-200 311V207H164V311${many(8,i=>`H${158-i*45}v-63a18 26 0 0 0 -36 0v63`)}Z" fill="var(--hall)"/>
     <path d="M-217 193h398v12h-398Z" fill="var(--gold)"/>
     <path d="M-18 0l6 23 21 5 -21 6 -6 22 -6 -22 -21 -6 21 -5Z" fill="var(--gold)"/>
   </g>
   <g transform="translate(985 188)">
    <circle r="129" fill="var(--paper)" stroke="var(--hall)" stroke-width="8"/>
    <circle r="111" stroke="var(--clay)" stroke-width="3" fill="none"/>
    ${many(28,i=>`<g transform="rotate(${i*360/28})"><path d="M0 0V-128" stroke="var(--hall)" stroke-width="2"/>${i%2?'':'<circle cy="-128" r="11" fill="var(--clay)"/>'}</g>`)}
    <path d="M-65 127L0 -16L65 127H44L0 27L-44 127Z" fill="var(--hall)"/><circle r="17" fill="var(--gold)"/>
   </g>
   <path d="M38 317L101 45L164 317H141L101 119L61 317Z" fill="var(--hall)"/>
   <path d="M0 59L101 55Q606 276 1230 9" stroke="var(--text)" stroke-width="3" fill="none"/>
   <g class="ad-car"><path d="M0 0V24" stroke="var(--text)" stroke-width="5"/><path d="M-36 23H36V63L24 74H-24L-36 63Z" fill="var(--clay)"/><path d="M-31 29h29v21h-29Zm33 0h29v21H2Z" fill="var(--deep)"/><path d="M-36 57H36" stroke="var(--gold)" stroke-width="4"/></g>
   <path fill="var(--deep)" d="M0 314h1200v78H0Z"/>
   ${many(6,i=>many(14,j=>`<rect x="${j*95-70+(i*23+j*11)%73}" y="${324+i*12}" width="${32+(i*13+j*25)%47}" height="5" fill="var(--${['clay','hall','gold','hall'][(i+j*7)%4]})"/>`))}
 </svg>`
}

export function pavilion(title:string,intro:string){
 return `<section class="ad-pavilion"><h2>${e(title)}</h2><p>${e(intro)}</p>${riverfront()}</section>`
}

export function ticket(title:string,place:string,invitation:string,punched=false){
 const node=document.createElement('section')
 node.className='ad-ticket'
 node.innerHTML=`<div><header>${mark}<span>${e(place)}</span></header><h2>${e(title)}</h2><p>${e(invitation)}</p></div>
 <button type="button" aria-label="Punch ticket" title="Punch ticket">${rosette}<span></span></button>`
 const button=node.querySelector('button')!
 function punch(used:boolean){
   button.setAttribute('aria-pressed',String(used))
   button.setAttribute('aria-label',used?'Admitted. Reset ticket':'Punch ticket')
   button.title=used?'Reset ticket':'Punch ticket'
   button.querySelector('span')!.textContent=used?'Admitted':'Punch ticket'
 }
 button.onclick=()=>punch(button.getAttribute('aria-pressed')!=='true')
 punch(punched)
 return node
}
