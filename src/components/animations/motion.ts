import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {animate} from 'motion'
export function activate(){
 gsap.registerPlugin(ScrollTrigger)
 const lenis=new Lenis({autoRaf:true,anchors:true,prevent:n=>!!n.closest('dialog')})
 lenis.on('scroll',ScrollTrigger.update)
 gsap.utils.toArray<HTMLElement>('.timeline>div,main>section:not(.hero) h2').forEach(node=>gsap.from(node,{y:12,duration:.55,scrollTrigger:{trigger:node,start:'top 98%',once:true}}))
 document.querySelectorAll('a.primary').forEach(a=>a.addEventListener('pointerenter',()=>animate(a as HTMLElement,{scale:[1,1.035,1]},{duration:.32})))
}
