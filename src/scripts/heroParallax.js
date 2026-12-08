import { gsap } from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function heroParalax(){
    gsap.registerPlugin(ScrollTrigger);
        gsap.to(".--parallax", {
            scale: 1.15,
            yPercent: 35,
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true,
                // markers: true
            }
        })
    }
