import React, { useState } from 'react';

const Contact: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="animate-in fade-in duration-1000 pt-32">
            <section className="px-[6vw] py-24 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                    <div>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-12">
                            Start a <br /> Conversation.
                        </h1>
                        <p className="text-xl text-muted font-light leading-relaxed max-w-md mb-12">
                            Whether you have a specific project in mind or just want to explore what's possible, we're here to help.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <span className="text-muted text-xs uppercase tracking-widest block mb-2">Email us</span>
                                <a href="mailto:hello@lasco.studio" className="text-2xl font-medium hover:text-accent transition-colors">hello@lasco.studio</a>
                            </div>
                            <div>
                                <span className="text-muted text-xs uppercase tracking-widest block mb-2">Call us</span>
                                <a href="tel:+1234567890" className="text-2xl font-medium hover:text-accent transition-colors">+1 (234) 567-890</a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 p-8 md:p-16 rounded-sm">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in zoom-in duration-700">
                                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-8">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-bold tracking-tight mb-4">Message Received</h3>
                                <p className="text-muted">Thank you. We typically respond within one business day.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-8 text-sm font-semibold tracking-widest uppercase border-b border-muted hover:border-offwhite transition-colors"
                                >
                                    Send another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-12">
                                <div className="group relative">
                                    <label className="text-xs uppercase tracking-widest text-muted mb-4 block group-focus-within:text-accent transition-colors">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Jane Doe"
                                        className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-accent text-xl font-light placeholder:text-white/10 transition-colors"
                                    />
                                </div>
                                <div className="group relative">
                                    <label className="text-xs uppercase tracking-widest text-muted mb-4 block group-focus-within:text-accent transition-colors">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="jane@company.com"
                                        className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-accent text-xl font-light placeholder:text-white/10 transition-colors"
                                    />
                                </div>
                                <div className="group relative">
                                    <label className="text-xs uppercase tracking-widest text-muted mb-4 block group-focus-within:text-accent transition-colors">Tell us about your project</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Briefly describe your goals..."
                                        className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-accent text-xl font-light placeholder:text-white/10 transition-colors resize-none"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full group relative inline-flex items-center justify-center gap-4 text-sm font-semibold tracking-wider uppercase bg-offwhite text-charcoal px-10 py-6 hover:bg-accent hover:text-white transition-all duration-500 rounded-sm"
                                >
                                    Send Inquiry
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
