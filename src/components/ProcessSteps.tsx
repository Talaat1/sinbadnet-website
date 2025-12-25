interface ProcessStepsProps {
    title?: string;
    subtitle?: string;
    steps?: { title: string; description: string }[];
}

export default function ProcessSteps({
    title = "How We Work",
    subtitle = "A seamless extension of your publishing team.",
    steps = []
}: ProcessStepsProps) {
    // Default fallback if no steps provided
    const displaySteps = steps.length > 0 ? steps.map((s, i) => ({ ...s, number: `0${i + 1}` })) : [
        {
            number: '01',
            title: 'Discovery & Scope',
            description: 'We audit your game or campaign needs, define MENA-specific KPIs, and build a tailored roadmap.',
        },
        {
            number: '02',
            title: 'Team Setup',
            description: 'We assign a dedicated project manager and assemble a team of native specialists (translators, influencers, mods).',
        },
        {
            number: '03',
            title: 'Execution & QA',
            description: 'Whether it’s rolling out LQA passes or launching ad campaigns, we execute with speed and rigorous quality checks.',
        },
        {
            number: '04',
            title: 'Reporting & Optimization',
            description: 'Weekly publisher-grade reporting with transparent data. We iterate based on real performance metrics.',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-neutral-900">{title}</h2>
                    <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {displaySteps.map((step) => (
                        <div key={step.number} className="relative">
                            <div className="text-6xl font-black text-neutral-100 absolute -top-8 -left-2 select-none -z-10">
                                {step.number}
                            </div>
                            <div className="pt-4">
                                <h3 className="text-xl font-bold text-neutral-900 mb-3">{step.title}</h3>
                                <p className="text-neutral-600 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
