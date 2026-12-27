import rose from '../../brand/identity/marble-rose.webp?url'
import ivory from '../../brand/identity/marble-ivory.webp?url'
import black from '../../brand/identity/marble-black.webp?url'
import seal from '../../brand/identity/seal.svg?url'
import avatar from '../../brand/identity/avatar.svg?url'
import './portrait.css'

export function marbleImages(){
  return `
    <img class="rose" src="${rose}" alt="Adam Davies wearing his bicycle helmet, in rose marble">
    <img class="black" src="${black}" alt="Adam Davies wearing his bicycle helmet, in black marble">
  `
}

export function marble(){
  return `<ad-marble>${marbleImages()}</ad-marble>`
}

export function portraitSeal(){
  return `<ad-marble class="medal"><img src="${seal}" alt="Adam Davies in a bicycle helmet, framed by a laurel wreath and the words Adam Davies, New Orleans"></ad-marble>`
}

export function portraitSet(){
  return `<div class="ad-portraits">
    ${portraitSeal()}
    <div class="ad-portrait-files">
      <div class="ad-avatars">${[144,72,48].map(width=>'<img src="'+avatar+'" width="'+width+'" height="'+width+'" alt="">').join('')}</div>
      <a download="adam-davies-seal.svg" href="${seal}">Download seal</a>
      <a download="adam-davies-avatar.svg" href="${avatar}">Download avatar</a>
      <a download="rose-marble.webp" href="${rose}">Rose marble bust</a>
      <a download="ivory.webp" href="${ivory}">Ivory bust</a>
      <a download="black.webp" href="${black}">Black marble bust</a>
    </div>
  </div>`
}
