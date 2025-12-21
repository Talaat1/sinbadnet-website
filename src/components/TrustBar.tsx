export default function TrustBar() {
    return (
        <div className="bg-neutral-50 border-y border-neutral-100 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-primary-900 block mb-1">MENA-Native</span>
                        <span className="text-neutral-600">On-ground teams in UAE & KSA</span>
                    </div>
                    <div className="flex flex-col items-center border-l md:border-l border-neutral-200">
                        <span className="text-2xl font-bold text-primary-900 block mb-1">Live-Ops Ready</span>
                        <span className="text-neutral-600">24/7 support infrastructure</span>
                    </div>
                    <div className="flex flex-col items-center md:border-l border-neutral-200">
                        <span className="text-2xl font-bold text-primary-900 block mb-1">Data-Driven</span>
                        <span className="text-neutral-600">Publisher-friendly reporting</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
