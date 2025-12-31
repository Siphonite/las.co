import React from 'react';
import { SERVICES } from './constants';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
    return (
        <div className="animate-in fade-in duration-1000 pt-32">
            <section className="px-[6vw] py-24 max-w-[1600px] mx-auto">
                <div className="max-w-4xl mb-32">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-12">
                        Capabilities
                    </h1>
                    <p className="text-xl md:text-2xl text-muted font-light leading-relaxed">
                        We provide specialized digital solutions that move the needle for real brands. No jargon, no hype, just effective results.
                    </p>
                </div>

                <div className="space-y-32">
                    {SERVICES.map((service, index) => (
                        <div key={service.id} className={`flex flex-col md:flex-row gap-16 md:gap-32 items-start ${index !== 0 ? 'pt-32 border-t border-white/5' : ''}`}>
                            <div className="w-full md:w-1/3">
                                <span className="text-accent font-mono text-sm block mb-4">/ 0{index + 1}</span>
                                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
                                    {service.title}
                                </h2>
                            </div>
                            <div className="w-full md:w-2/3">
                                <p className="text-xl md:text-3xl font-light leading-relaxed text-offwhite mb-12">
                                    {service.description}
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-muted">
                                    <div className="space-y-4">
                                        <h4 className="text-offwhite font-bold text-sm uppercase tracking-widest">Process</h4>
                                        <p className="text-sm font-light leading-relaxed">
                                            Every project starts with deep research into your business model and audience. We don't just build websites; we build business tools.
                                        </p>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-offwhite font-bold text-sm uppercase tracking-widest">Outcomes</h4>
                                        <ul className="text-sm font-light leading-relaxed space-y-2 list-disc list-inside">
                                            <li>Increased conversion rates</li>
                                            <li>Enhanced brand perceived value</li>
                                            <li>Faster loading speeds</li>
                                            <li>Mobile-first accessibility</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-[6vw] py-48 bg-white/5 mt-32 text-center">
                <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight mb-12">
                    Not sure what you need?
                </h2>
                <Link to="/contact" className="text-lg font-medium underline decoration-accent decoration-2 underline-offset-8">
                    Schedule a free consultation
                </Link>
            </section>
        </div>
    );
};

export default Services;
