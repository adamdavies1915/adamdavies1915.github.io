import signature from '../brand/arrow-studies/taller-dam.svg?raw'

export type Edition='day'|'night'|'ink'
export const mark=signature.replace('fill="#102A2B"','class="mark" fill="currentColor"')
export const escapeText=(value:string)=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const divider=(section:string,ref:string)=>
  '<div class="divider label"><span>'+escapeText(section)+'</span><span>'+escapeText(ref)+'</span></div>'
export const action=(label:string,kind:'solid'|'outline',disabled=false)=>
  '<button type="button" class="act" data-kind="'+kind+'" '+(disabled?'disabled':'')+'>'+escapeText(label)+'</button>'

const repeat=(n:number,draw:(i:number)=>string)=>Array.from({length:n},(_,i)=>draw(i)).join('')
export function instrument(tilt=-23){
  return '<svg viewBox="-215 -215 430 430" class="instrument" aria-hidden="true" fill="none" stroke="currentColor">'+
    [156,162,192,197].map(r=>'<circle r="'+r+'"/>').join('')+
    repeat(144,i=>'<path transform="rotate('+i*2.5+')" d="M0 -188v'+(i%6?7:20)+'" stroke-width="'+(i%6?1:2)+'"/>')+
    repeat(8,i=>'<ellipse rx="60" ry="156" opacity=".67" transform="rotate('+(i*22.5+tilt)+')"/>')+
    '<g stroke="var(--accent)">'+repeat(48,i=>'<path transform="rotate('+i*7.5+')" d="M0 -55v-25"/>')+
    '<circle r="48" fill="var(--accent)"/>'+repeat(15,i=>{
      const y=i*5-30,x=Math.sqrt(48*48-y*y)
      return '<path stroke="var(--paper)" d="M-'+x+' '+y+'H'+x+'"/>'
    })+'<g transform="rotate('+tilt+')"><path d="M0 -213V213"/><ellipse rx="211" ry="41" stroke="var(--paper)" stroke-width="11"/><ellipse rx="211" ry="41" stroke-width="5"/><circle cy="-195" r="7" fill="var(--paper)"/><circle cy="195" r="7" fill="var(--paper)"/></g></g></svg>'
}
export const collection=[
  ['Bumpy Roads','01-bumpy','A bicycle wheel tracing broken paving.'],
  ['Julep','02-julep','Magnolias spilling from a trumpet.'],
  ['TaxSplit','03-tax','A balance carrying two stacks of coins.'],
  ['Out Spokin’','04-radio','A radio microphone inside a bicycle wheel.']
] as const
const files=import.meta.glob<string>('../brand/exposition/projects/posters/*.svg',{eager:true,query:'?url',import:'default'})
export function poster(id:number,edition:Edition){
  const [name,file,alt]=collection[id]
  const src=files['../brand/exposition/projects/posters/'+file+'-'+(edition==='night'?'dark':'light')+'.svg']
  return '<a class="plate-link" href="'+src+'" target="_blank" rel="noopener"><img class="plate" width="420" height="594" src="'+src+'" alt="'+name+' — '+alt+' Open full poster."></a>'
}
