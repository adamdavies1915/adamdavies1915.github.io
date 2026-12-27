import views from '../../brand/identity/turntable.webp?url'
import './turntable.css'

// A square sheet of 64 renders from the same camera. The first view matches
// the still portrait, so browsers without canvas can keep the original.
export function turntable(host: HTMLElement) {
  const canvas = document.createElement('canvas')
  const pen = canvas.getContext('2d')
  if (!pen) return
  const sheet = new Image()
  const layer = document.createElement('div')
  layer.className = 'turntable'
  const columns = 8
  const count = columns * columns
  let index = 0
  let ready = false
  let start: {x:number; index:number; pointer:number} | undefined

  canvas.tabIndex = 0
  canvas.role = 'slider'
  canvas.setAttribute('aria-label','Rotate Adam’s marble bust. Arrow keys turn, Home resets.')
  canvas.setAttribute('aria-valuemin','0')
  canvas.setAttribute('aria-valuemax',String(count-1))
  canvas.title = 'Drag to turn · Double-click to reset'
  canvas.width = canvas.height = 512
  layer.append(canvas)

  function load() {
    if (sheet.src) return
    sheet.src = views
    sheet.decode().then(()=>{
      ready = true
      draw(index)
    }).catch(()=>layer.remove())
  }

  function draw(next:number) {
    index = (next % count + count) % count
    canvas.setAttribute('aria-valuenow',String(index))
    canvas.setAttribute('aria-valuetext',index ? Math.round(index * 360 / count)+' degrees from start' : 'Starting pose')
    if (!ready || !pen) return
    host.classList.toggle('turned',index !== 0)
    pen.clearRect(0,0,512,512)
    if (!index) return
    const edge=sheet.naturalWidth / columns
    pen.drawImage(sheet,(index%columns)*edge,Math.floor(index/columns)*edge,edge,edge,0,0,512,512)
  }

  for (const direction of [-1,1]) {
    const button=document.createElement('button')
    button.type='button'
    button.title=direction<0?'Rotate bust left':'Rotate bust right'
    button.setAttribute('aria-label',button.title)
    button.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 9C3 10 0 17 7 20C13 24 29 22 29 15C29 12 26 10 21 9M8 5L14 9L9 15"/></svg>'
    button.onclick=()=>{load();draw(index+direction*4)}
    layer.append(button)
  }
  layer.onpointerenter=load
  layer.addEventListener('focusin',load)
  canvas.onpointerdown=event=>{
    if (!event.isPrimary || event.button!==0) return
    load()
    canvas.setPointerCapture(event.pointerId)
    start={x:event.clientX,index,pointer:event.pointerId}
  }
  canvas.onpointermove=event=>{
    if (!start || start.pointer!==event.pointerId) return
    const delta=Math.round((event.clientX-start.x)*count/canvas.getBoundingClientRect().width)
    if (index!==(start.index+delta+count)%count) draw(start.index+delta)
  }
  canvas.onlostpointercapture=()=>{start=undefined}
  canvas.ondblclick=()=>draw(0)
  canvas.onkeydown=event=>{
    const step=event.shiftKey?8:1
    const move:Record<string,number>={ArrowLeft:index-step, ArrowDown:index-step, ArrowRight:index+step, ArrowUp:index+step, Home:0,End:count-1}
    if(!Object.hasOwn(move,event.key))return
    event.preventDefault()
    load()
    draw(move[event.key])
  }
  draw(0)
  host.append(layer)
}
