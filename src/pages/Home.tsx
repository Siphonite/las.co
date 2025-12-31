import React from 'react';
import Hero from '../components/Hero';
import WorkCard from '../components/WorkCard';
import { PROJECTS, SERVICES } from './constants';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div className="animate-in fade-in duration-1000">
            <Hero
                headline="Websites designed to grow real businesses."
                subheadline="We design and build modern, fast, and reliable websites for local brands that want to look professional and convert visitors into customers."
                ctaText="View our work"
                ctaLink="/work"
            />

            <section className="px-[6vw] py-48 bg-charcoal max-w-[1600px] mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <span className="text-accent text-xs uppercase tracking-[0.3em] font-bold block mb-4">Featured Work</span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
                            Selected Projects
                        </h2>
                    </div>
                    <Link to="/work" className="hidden md:block text-sm font-semibold tracking-widest uppercase border-b border-muted hover:border-offwhite transition-colors pb-1">
                        All Projects
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {PROJECTS.slice(0, 4).map((project) => (
                        <WorkCard key={project.id} project={project} />
                    ))}
                </div>
            </section>

            <section className="px-[6vw] py-48 bg-white/5">
                <div className="max-w-[1600px] mx-auto">
                    <div className="max-w-3xl mb-24">
                        <span className="text-accent text-xs uppercase tracking-[0.3em] font-bold block mb-4">Our Services</span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
                            Expertise that delivers measurable results.
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        {SERVICES.map((service) => (
                            <div key={service.id} className="group">
                                <span className="text-muted text-xs block mb-8 font-mono">{service.id}</span>
                                <h3 className="text-2xl font-bold tracking-tight mb-6 group-hover:text-accent transition-colors">{service.title}</h3>
                                <p className="text-muted leading-relaxed font-light">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-[6vw] py-48 max-w-[1600px] mx-auto">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight mb-12">
                        Ready to elevate your digital presence?
                    </h2>
                    <p className="text-xl text-muted mb-12 font-light leading-relaxed">
                        Stop losing potential customers to dated design. We help established local businesses
                        look as professional online as they are in person.
                    </p>
                    <Link
                        to="/contact"
                        className="group relative inline-flex items-center gap-4 text-sm font-semibold tracking-wider uppercase bg-offwhite text-charcoal px-10 py-6 hover:bg-accent hover:text-white transition-all duration-500 rounded-sm"
                    >
                        Start a project
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
