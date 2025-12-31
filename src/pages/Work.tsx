import React from 'react';
import { PROJECTS } from './constants';
import WorkCard from '../components/WorkCard';

const Work: React.FC = () => {
    return (
        <div className="animate-in fade-in duration-1000 pt-32">
            <section className="px-[6vw] py-24 max-w-[1600px] mx-auto">
                <div className="max-w-4xl mb-32">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-12">
                        Portfolio
                    </h1>
                    <p className="text-xl md:text-2xl text-muted font-light leading-relaxed">
                        Selected projects showcasing our commitment to quality, performance, and strategic design for local businesses.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
                    {PROJECTS.map((project) => (
                        <WorkCard key={project.id} project={project} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Work;
