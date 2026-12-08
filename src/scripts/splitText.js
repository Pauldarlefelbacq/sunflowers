import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger)

export function splitText(txt) {
    SplitText.create(txt, {
        type: "lines, word",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
            return gsap.from(self.lines, {
                duration: 1,
                y: 100,
                autoAlpha: 0,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: txt,
                    start: "top 95%",
                    // markers: true
                }
            });
        }
    })
}