import React from 'react';

const About: React.FC = () => {
    return (
        <div className="animate-in fade-in duration-1000 pt-32">
            <section className="px-[6vw] py-24 max-w-[1600px] mx-auto">
                <div className="max-w-4xl mb-48">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-12">
                        Built on Trust.
                    </h1>
                    <p className="text-xl md:text-3xl text-muted font-light leading-relaxed">
                        Lasco is a boutique web studio dedicated to crafting digital experiences for businesses that value quality, clarity, and long-term partnerships.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-48">
                    <div className="aspect-[4/5] overflow-hidden bg-white/5">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071"
                            alt="Team collaboration"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                    </div>
                    <div className="space-y-12">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Our Philosophy</h2>
                        <div className="space-y-8 text-lg text-muted font-light leading-relaxed">
                            <p>
                                We believe that the best websites aren't just visually stunning; they are calm, intentional, and useful. In an age of digital noise, we focus on quiet confidence.
                            </p>
                            <p>
                                Founded on the principles of transparency and craftsmanship, Lasco serves local brands that are experts in their physical fields but need a digital presence that matches their expertise.
                            </p>
                            <p>
                                We don't chase trends. We build systems that grow with you.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="py-24 border-t border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        <div className="space-y-4">
                            <h3 className="text-accent font-bold text-xs uppercase tracking-widest">Quality First</h3>
                            <p className="text-muted font-light leading-relaxed">
                                We limit the number of projects we take on to ensure every client receives our full focus and the highest standard of work.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-accent font-bold text-xs uppercase tracking-widest">Local Impact</h3>
                            <p className="text-muted font-light leading-relaxed">
                                We are proud to support local small and medium businesses, helping strengthen our community's economy through professional digital growth.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-accent font-bold text-xs uppercase tracking-widest">Long Term</h3>
                            <p className="text-muted font-light leading-relaxed">
                                A website is just the beginning. We provide ongoing support and strategy to ensure your digital asset continues to deliver value for years.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
