import { getSiteSettingsServer } from "@/lib/siteSettings.server";

export default async function TrustBar() {
    const settings = await getSiteSettingsServer();

    // Fallback static items if no dynamic text is provided
    const items = [
        { title: "MENA-Native", desc: "On-ground teams in UAE & KSA" },
        { title: "Live-Ops Ready", desc: "24/7 support infrastructure" },
        { title: "Data-Driven", desc: "Publisher-friendly reporting" }
    ];

    return (
        <div className="bg-neutral-50 border-y border-neutral-100 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {settings?.trustBarText ? (
                    <div
                        className="text-center text-neutral-600 font-medium rendered-html max-w-4xl mx-auto"
                        dangerouslySetInnerHTML={{ __html: settings.trustBarText }}
                    />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-balance">
                        {items.map((item, idx) => (
                            <div key={idx} className={`flex flex-col items-center ${idx > 0 ? 'md:border-l border-neutral-200' : ''}`}>
                                <span className="text-2xl font-bold text-neutral-900 block mb-1">{item.title}</span>
                                <span className="text-neutral-600">{item.desc}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
