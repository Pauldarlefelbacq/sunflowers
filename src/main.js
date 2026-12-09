import Lenis from 'lenis'
import Menu from './scripts/menu.js'
import { splitText } from './scripts/splitText.js';
import { heroParalax } from './scripts/heroParallax.js';
import { preLoader } from './scripts/preLoader.js';
import { FlipIt } from './scripts/flip.js';
import Sketch from './scripts/sketch.js'
import Gallery from './scripts/gallery.js'

const lenis = new Lenis({
  autoRaf: true,
  duration: 1.2,
  wheelMultiplier: 1.4,
})
window.lenis = lenis 
const textSplit = document.querySelectorAll('.split-text');

document.fonts.ready.then(() => {
  preLoader(lenis)
  heroParalax()
  FlipIt()
  new Menu();
  textSplit.forEach(txt => {
    splitText(txt)
  });

  const gallery = new Gallery(document.querySelector('.gallery'))
  gallery.start()
  

  const scene = new Sketch()

})

