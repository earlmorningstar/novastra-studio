import Container from '../../components/common/Container';

export default function TrustBar() {
    const brands = ["LogisticsInc", "RetailGlobal", "StripeIntegration", "FastShip", "SafePay"];

    return (
        <div className="py-10 bg-light-section border-y border-slate-100">
            <Container>
                <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-text mb-6">
                    Powering Transactions For Over 5,000+ Local Entities
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center opacity-60">
                    {brands.map((brand) => (
                        <div key={brand} className="text-primary font-extrabold text-sm sm:text-base tracking-wider hover:opacity-100 transition-all duration-300">
              // {brand}
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}