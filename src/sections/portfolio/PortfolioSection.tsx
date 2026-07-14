import { useState } from 'react';
import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import {Heading} from '../../components/ui/Heading';

export default function PortfolioSection() {
    const [activeTab, setActiveTab] = useState<'stores' | 'routes' | 'analytics'>('stores');

    return (
        <Section id="portfolio" background="light">
            <Container>
                <Heading
                    eyebrow="Operational Portfolios"
                    title="See our architecture in action."
                    description="Take a closer look at how we route packages, connect sellers, and display analytics."
                />

                {/* Tab Controls - Centered & Responsive */}
                <div className="flex justify-center mb-10">
                    <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200">
                        {(['stores', 'routes', 'analytics'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${activeTab === tab
                                        ? 'bg-secondary text-white shadow-md'
                                        : 'text-muted-text hover:text-primary'
                                    }`}
                            >
                                {tab} View
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dynamic Display Board based on Active Tab */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl min-h-87.5 flex flex-col justify-between">
                    <div className="space-y-4">
                        <div className="h-6 w-24 bg-accent/20 rounded-full flex items-center justify-center text-xs font-bold text-accent uppercase tracking-wider">
                            {activeTab}
                        </div>

                        {activeTab === 'stores' && (
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-primary">Local Storefront Indexer</h3>
                                <p className="text-muted-text max-w-xl text-sm sm:text-base leading-relaxed">
                                    Interactive catalogs indexing thousands of items. Stores manage live inventory limits, adjusting availability indicators instantly as sales complete.
                                </p>
                            </div>
                        )}

                        {activeTab === 'routes' && (
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-primary">Dynamic Path Routing Matrix</h3>
                                <p className="text-muted-text max-w-xl text-sm sm:text-base leading-relaxed">
                                    Routing engines calculating localized traffic density, courier speed records, and delivery schedules to guarantee completion times in under half an hour.
                                </p>
                            </div>
                        )}

                        {activeTab === 'analytics' && (
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-primary">Neighborhood Financial Dashboard</h3>
                                <p className="text-muted-text max-w-xl text-sm sm:text-base leading-relaxed">
                                    Consolidated tracking charts mapping regional product popularity, merchant turnover metrics, and real-time gig-economy driver compensation distributions.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Graphic placeholder inside the display board */}
                    <div className="mt-8 h-40 bg-slate-50 border border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-xs text-muted-text font-medium">
                        Visual Render Layer: [{activeTab.toUpperCase()}_MODEL_UI]
                    </div>
                </div>

            </Container>
        </Section>
    );
}