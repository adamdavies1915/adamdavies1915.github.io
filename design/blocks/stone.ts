import './rooms.css'
import {instrument} from '../index'
import {marble} from './portrait'

const repeat=(n:number,fn:(i:number)=>string)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const ornament=(box:string,art:string)=>`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="${box}" fill="none" stroke="currentColor" stroke-linejoin="round">${art}</svg>`
const mirror=(v:string)=>v+'<g transform="scale(-1 1)">'+v+'</g>'
const flower=repeat(9,i=>`<path transform="rotate(${(i-4)*18})" d="M0 0Q-7 -10 0 -23Q7 -10 0 0" fill="currentColor" stroke="none"/>`)+
  '<circle r="4" fill="currentColor"/>'
const rose=repeat(12,i=>`<path transform="rotate(${30*i})" d="M0 0Q-9 -14 0 -25Q9 -14 0 0" fill="currentColor" stroke="none"/>`)+
  '<circle r="6" fill="var(--paper)"/><circle r="3" fill="currentColor"/>'
export const rosette=ornament('-27 -27 54 54',rose)

export type Pattern='Meander'|'Palmettes'|'Rosettes'
export function frieze(pattern:Pattern='Meander'){
  const shapes={
    Meander:'<path stroke-width="3" stroke-linecap="square" d="M0 26H30V3H6V20H23V10H13V14M36 26V0"/>',
    Palmettes:'<g transform="translate(18 24) scale(.76)">'+flower+'</g>',
    Rosettes:'<g transform="translate(18 15) scale(.51)">'+rose+'</g>'
  }
  return '<div class="ad-frieze" aria-hidden="true">'+ornament('0 0 36 30',shapes[pattern]).repeat(64)+'</div>'
}

const volute=`<circle cx="0" cy="0" r="15" fill="var(--paper)"/>
  <path d="M-14 0A14 14 0 0 1 14 0A12 12 0 0 1 -10 0A10 10 0 0 1 10 0A8 8 0 0 1 -6 0A6 6 0 0 1 6 0A4 4 0 0 1 -2 0A2 2 0 0 1 2 0"/>`

const column=`<g fill="var(--paper)" stroke-width="1.6">
 <path d="M-26 16H26L30 281H-30Z"/>
 ${repeat(8,i=>`<path d="M${-27+i*7} 278l${(3.5-i)*.8} -240q2.4 -9 4.8 0l${(i-3.5)*.8} 240" stroke-width="1.1"/>`)}
 <path d="M-44 -26H44V-19H-44ZM-39 -19H39V-12H-39ZM-33 14H33V21H-33ZM-28 22H28V28H-28Z"/>
 <path d="M-32 -12H32V14H-32Z"/>
 ${mirror('<g transform="translate(30 2)">'+volute+'</g>')}
 <g transform="translate(0 9) scale(.54)" color="var(--accent)">${flower}</g>
 <path d="M-31 280H31V286H-31ZM-29 286H29Q38 290 34 296H-34Q-38 290 -29 286ZM-39 297H39V303H-39ZM-44 303H44V313H-44Z"/>
 </g>`

function sun(){
 return '<circle r="181" fill="var(--accent)" stroke="none"/>'+repeat(28,i=>{
    const y=i*8-42, x=Math.sqrt(181**2-y*y)
    return `<path d="M${-x} ${y}H${x}" stroke="var(--paper)" stroke-width="${1+i*.19}"/>`
 })
}

export type Subject='Portrait'|'Sphere'|'Empty'
export function portico(subject:Subject='Portrait'){
 const arch=ornament('-320 0 640 660',`
  <g transform="translate(0 307)">
    <path d="M-270 0V-15A270 270 0 0 1 270 -15V0M-218 0V-15A218 218 0 0 1 218 -15V0" stroke-width="2"/>
    <g transform="translate(0 -15)">
      ${[222,227,254,261,265].map(r=>`<path d="M-${r} 0A${r} ${r} 0 0 1 ${r} 0"/>`).join('')}
      ${repeat(27,i=>`<path d="M0 -254v27" transform="rotate(${(i-13)*6.6})"/>`)}
      ${repeat(106,i=>`<path d="M0 -261v6" stroke-width="2" transform="rotate(${(i-52.5)*1.68})"/>`)}
      <path d="M-31 -274H31L20 -210H-20Z" fill="var(--paper)" stroke-width="2"/>
      <g transform="translate(0 -226) scale(1.1)" color="var(--accent)">${flower}</g>
    </g>
    ${mirror('<g transform="translate(244 0)">'+column+'</g>')}
    <path d="M-302 314H302V323H-302ZM-315 323H315V333H-315Z" stroke-width="2"/>
    ${subject==='Portrait'?'<g transform="translate(0 -8)">'+sun()+'</g>':''}
    ${subject!=='Empty'?'<path d="M-119 314v-12h238v12M-106 302v-8h212v8M-99 294l11 -16h176l11 16" stroke-width="2"/>':''}
  </g>`)
 const centre=subject==='Portrait'?marble():
  subject==='Sphere'?'<div class="ad-orb">'+instrument()+'</div>':''
 return '<div class="ad-portico">'+arch+centre+'</div>'
}

export function pediment(){
 const cycle=`<g stroke-width="3" stroke="var(--action)">
   ${mirror('<circle cx="47" cy="0" r="29"/><g transform="translate(47 0)" stroke-width=".7">'+repeat(12,i=>`<path d="M0 -28V28" transform="rotate(${15*i})"/>`)+'</g>')}
   <path d="M-47 0L-21 -32L-7 0H-47M-7 0L26 -35H-21L-27 -46M-37 -46H-17M47 0L22 -46H36Q45 -46 39 -39"/>
   <circle cx="-7" r="6"/></g>`
 return '<div class="ad-pediment">'+ornament('-500 -12 1000 237',`
 ${mirror('<path stroke-width="3" d="M0 0L489 155L485 167L0 14M0 23L410 155H0M0 29L376 150H0"/>')}
 <path d="M-480 175H480V186H-480ZM-464 187H464V207H-464ZM-471 208H471V215H-471Z" stroke-width="2"/>
 ${repeat(57,i=>`<path fill="currentColor" d="M${-452+i*16} 188h8v11h-8Z"/>`)}
 <g transform="translate(0 102)">${cycle}</g>
 ${mirror(`<g transform="translate(121 110) scale(.84)" color="var(--accent)">${rose}</g><path d="M164 109H219M151 115H238M143 121H257M136 127H276M126 133H295"/>`)}
 `)+'</div>'
}
