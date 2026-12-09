import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(Flip, ScrollTrigger)

export function FlipIt(){
    const cards = document.querySelectorAll('.card')
    const state = Flip.getState(cards);
    swap(cards)
    Flip.from(state, {
        // duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: {
            trigger: '.cards',
            start: 'top top',
            end: 'bottom 0%',
            pin: true,
            scrub: true,
        }
    })
}
function swap([a, b]) {
  // a.parentNode.children[0] === a ? a.parentNode.appendChild(a) : a.parentNode.appendChild(b);
  a.style.order = a.style.order === '1' ? 0 : 1;
}