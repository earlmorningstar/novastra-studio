import Container from '../../components/common/Container';

export default function TrustBar() {
    const technologies = [
        "React",
        "TypeScript",
        "Node.js",
        "Vite",
        "Tailwind CSS",
        "MongoDB",
        "AI Automation"
    ];

    return (
        <div className="py-12 bg-light-section border-y border-slate-100 overflow-hidden">
            <Container className="flex flex-col items-center">
                <p className="text-center text-xs font-bold uppercase tracking-widest text-muted-text mb-8">
                    Powered By High-Performance Modern Technology Systems
                </p>

                {/* Horizontal container with center alignment and wrapping rules */}
                <div className="flex flex-wrap justify-center items-center gap-y-4 gap-x-6 sm:gap-x-10 md:gap-x-12 opacity-80">
                    {technologies.map((tech) => (
                        <div
                            key={tech}
                            className="px-4 py-2 bg-white border border-slate-200/50 text-primary font-bold text-xs sm:text-sm rounded-custom shadow-premium hover:text-secondary hover:border-secondary/20 transition-all duration-300 select-none hover:-translate-y-0.5"
                        >
                            {tech}
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}