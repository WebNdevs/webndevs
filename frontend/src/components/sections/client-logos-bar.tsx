import Link from "next/link";

const CLIENT_LOGOS = [
  { name: "Rentigo", category: "SaaS & PropTech" },
  { name: "DFR Commercials", category: "Enterprise Fleet" },
  { name: "Gem Experience", category: "E-Commerce" },
  { name: "Nidaan Clinic", category: "Healthcare AI" },
  { name: "Reactive Air", category: "Field Operations" },
  { name: "ContactKloud", category: "Cloud Communications" },
];

export function ClientLogosBar() {
  return (
    <section
      aria-label="Trusted Clients"
      className="border-y border-[#1F2937] bg-[#0B0F14]/80 py-8 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#9CA3AF] mb-6">
          Trusted by Growth-Stage Startups &amp; Enterprise Teams Worldwide
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {CLIENT_LOGOS.map((client) => (
            <Link
              key={client.name}
              href="/case-studies"
              className="group flex flex-col items-center justify-center rounded-xl border border-[#1F2937] bg-[#111827]/40 px-4 py-3 text-center transition-all duration-200 hover:border-[#22C55E]/40 hover:bg-[#111827]"
            >
              <span className="text-sm font-bold tracking-tight text-[#9CA3AF] group-hover:text-[#F9FAFB] transition-colors">
                {client.name}
              </span>
              <span className="text-[11px] text-[#6B7280] group-hover:text-[#22C55E] transition-colors">
                {client.category}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
