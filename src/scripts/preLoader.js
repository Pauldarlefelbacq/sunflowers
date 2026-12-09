import gsap from "gsap";
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/all'

gsap.registerPlugin(SplitText, ScrollTrigger, ScrambleTextPlugin, CustomEase)


export function preLoader(lenis){
    lenis.stop()
    const isMobile = window.matchMedia('(max-width: 639px)').matches;
    const firstInset = isMobile
        ? 'inset(21% 20% 26% 20% round 10px)'
        : 'inset(20% 21% 20% 26% round 10px)';
    const slideAxis = isMobile ? 'y' : 'x';

    const loadingNumber = document.querySelector('.intro__loading');
    const tl = gsap.timeline({
        onComplete: () => lenis.start(),
        onUpdate: () => {
            loadingNumber.textContent = `${Math.round(tl.progress() * 100)}%`;
        }
    });

    SplitText.create('.intro__title', {
        type: 'words,chars',
        mask: 'chars',
        onSplit(self) {
            gsap.from(self.chars,  {
                duration: 0.40,
                y: -100,
                autoAlpha: 0,
                stagger: 0.12
            })
        }
    });
    // SplitText.create('.intro__text', {
    //     type: 'words',
    //     mask: 'words',
    //     onSplit(self) {
    //         gsap.from(self.words,  {
    //             duration: 0.2,
    //             y: 100,
    //             autoAlpha: 0,
    //             ease: 'power2.out',
    //             stagger: 0.035
    //         })
    //     }
    // });

    SplitText.create('.intro__text', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
            return gsap.from(self.lines, {
                duration: 0.5,
                scrambleText: {
                    text: "{original}", 
                    chars: "lowerCase",
                    revealDelay: 0.5,
                    speed: 1
                },
                autoAlpha: 0,
                stagger: 0.25
            })
        }
    });


    // gsap.to('.intro__text', {
    //     duration: 2, 
    //     scrambleText: {
    //         text: "{original}", 
    //         chars: "lowerCase", 
    //         revealDelay: 0.5, 
    //         speed: 1, 
    //         newClass: "intro__text"
    //     }
    // });

    tl.to('.intro__content',{
        opacity: 0,
        duration: 0.60,
        delay: 2
    })
    .fromTo('.img_cover', 
    {
        clipPath: firstInset,
        opacity: 0,
        y: '-100%'
    },
    {
        duration: 1,
        ease: 'power2.inOut',
        visibility: 'visible',
        opacity: 1,
        y: 0,
        stagger: 0.1,
    }, '-=0.80')
    .to('.img_centre', {
        // clipPath: 'inset(15% 10% 15% 10% round 10px)',
        clipPath: 'inset(0% 0% 0% 0% round 10px)',
        flexBasis: '100%',
        ease: 'power2.inOut',
        duration: 1,
    })
    .to('.img_droite', {
        [slideAxis]: '100%',
        ease: 'power2.in',
        duration: 1,
        delay: -1
    })
    .to('.img_gauche', {
        [slideAxis]: '-100%',
        ease: 'power2.in',
        duration: 1,
        delay: -1
    })
    .to('.intro', {
        opacity: 0,
        duration: 0.75,
    })
    .to('.header', {
        opacity: 1,
        delay: -0.5
    })
}
