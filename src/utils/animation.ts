import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Animation presets
export const fadeInUp = {
    y: 30,
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out',
};

export const fadeIn = {
    opacity: 0,
    duration: 1.2,
    ease: 'power4.out',
};

export const scaleIn = {
    scale: 1.1,
    duration: 2,
    ease: 'power4.out',
};

// Animation utility functions
export const animateOnScroll = (
    selector: string,
    animation: gsap.TweenVars,
    triggerOptions?: object
) => {
    return gsap.from(selector, {
        ...animation,
        scrollTrigger: {
            trigger: selector,
            start: 'top bottom-=100',
            toggleActions: 'play none none none',
            ...triggerOptions,
        },
    });
};

export const staggerAnimation = (
    selector: string,
    animation: gsap.TweenVars,
    staggerAmount: number = 0.1
) => {
    return gsap.from(selector, {
        ...animation,
        stagger: staggerAmount,
    });
};

export { gsap, ScrollTrigger };

