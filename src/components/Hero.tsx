import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

interface HeroProps {
    headline: string;
    subheadline: string;
    ctaText?: string;
    ctaLink?: string;
}

const Hero: React.FC<HeroProps> = ({ headline, subheadline, ctaText, ctaLink }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-line', {
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power4.out',
                delay: 0.2
            });
            gsap.from('.hero-sub', {
                y: 30,
                opacity: 0,
                duration: 1.2,
                ease: 'power4.out',
                delay: 0.6
            });
            gsap.from('.hero-cta', {
                opacity: 0,
                duration: 1.2,
                ease: 'power4.out',
                delay: 0.8
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="px-[6vw] pt-[25vh] pb-32 min-h-[90vh] flex flex-col items-start max-w-[1600px] mx-auto">
            <div className="overflow-hidden mb-6">
                <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[1.05] hero-line">
                    {headline.split('\n').map((line, i) => (
                        <span key={i} className="block">{line}</span>
                    ))}
                </h1>
            </div>
            <div className="max-w-2xl mt-8">
                <p className="text-lg md:text-2xl text-muted font-normal leading-relaxed hero-sub">
                    {subheadline}
                </p>
            </div>
            {ctaText && ctaLink && (
                <div className="mt-12 hero-cta">
                    <Link
                        to={ctaLink}
                        className="group relative inline-flex items-center gap-4 text-sm font-semibold tracking-wider uppercase bg-offwhite text-charcoal px-8 py-5 hover:bg-accent hover:text-white transition-all duration-500 rounded-sm"
                    >
                        {ctaText}
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 transition-transform">
                            <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" />
                        </svg>
                    </Link>
                </div>
            )}
        </section>
    );
};

export default Hero;
