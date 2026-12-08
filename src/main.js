import Lenis from 'lenis'
import Menu from './scripts/menu.js'
import { splitText } from './scripts/splitText.js';
import { heroParalax } from './scripts/heroParallax.js';

const lenis = new Lenis({
  autoRaf: true,
  duration: 1.2,
  wheelMultiplier: 1.4,
})
const textSplit = document.querySelectorAll('.split-text');

document.fonts.ready.then(() => {
  heroParalax()
  new Menu();
  textSplit.forEach(txt => {
    splitText(txt)
  });
})

const gallery = new Gallery(document.querySelector('.gallery'))