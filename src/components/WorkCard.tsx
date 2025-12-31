import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '../pages/constants';

gsap.registerPlugin(ScrollTrigger);

interface WorkCardProps {
    project: Project;
}

const WorkCard: React.FC<WorkCardProps> = ({ project }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.work-card-img', {
                scale: 1.1,
                duration: 2,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: 'top bottom-=100',
                    toggleActions: 'play none none none'
                }
            });
            gsap.from('.work-card-info', {
                y: 30,
                opacity: 0,
                duration: 1.5,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: 'top bottom-=50',
                    toggleActions: 'play none none none'
                }
            });
        }, cardRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={cardRef} className="group cursor-pointer overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                <img
                    src={project.image}
                    alt={project.title}
                    className="work-card-img w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                    <span className="text-white text-xs uppercase tracking-[0.2em] font-bold border border-white/30 px-6 py-3 bg-charcoal/50 backdrop-blur-sm">View Project</span>
                </div>
            </div>
            <div className="work-card-info mt-8 flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-semibold tracking-tight mb-2">{project.title}</h3>
                    <p className="text-muted text-sm uppercase tracking-wider">{project.category}</p>
                </div>
                <span className="text-sm text-muted font-medium">{project.year}</span>
            </div>
        </div>
    );
};

export default WorkCard;
