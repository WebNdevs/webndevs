import { CTASection } from '@/components/sections/cta-section';
import { MapPin, ShieldCheck, Clock, Code2 } from 'lucide-react';

const CONSULTING_PILLARS = [
  {
    icon: ShieldCheck,
    title: "NDA-Protected Consultation",
    description: "Your IP, product specs, and architecture ideas stay strictly confidential from day one.",
  },
  {
    icon: Code2,
    title: "Senior Architect Review",
    description: "Speak directly with engineers who architect and build production systems—not junior sales reps.",
  },
  {
    icon: Clock,
    title: "Fixed-Scope or Dedicated Squad",
    description: "Transparent milestones, weekly staging demos, and 100% source-code ownership.",
  },
];

export async function ContactPage() {
  return (
    <div className="bg-[#0B0F14]">
      <section aria-label="Contact Us Page" className="pt-28 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-xs font-semibold uppercase tracking-wider text-[#22C55E] mb-4">
              Technical Discovery &amp; Scoping
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#F9FAFB] mb-4 leading-tight">
              Schedule a Technical{" "}
              <span className="bg-linear-to-r from-[#22C55E] to-[#06B6D4] bg-clip-text text-transparent">
                Discovery Call
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              Tell us about your product roadmap, engineering bottleneck, or AI automation goal. Within 24 hours,
              a senior architect will review your scope and share a clear timeline, architecture recommendation, and investment range.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {CONSULTING_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#1F2937] bg-[#111827]/60 p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#22C55E]" />
                  </div>
                  <h2 className="text-lg font-bold text-[#F9FAFB] mb-2">{pillar.title}</h2>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/40 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-sm text-[#D1D5DB]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span>
                <strong>Headquarters:</strong> Malviya Nagar, Jaipur, Rajasthan 302017, India
              </span>
            </div>
            <div className="flex flex-wrap gap-6 text-xs sm:text-sm text-[#9CA3AF]">
              <span>Mon–Sat • 9:00 AM – 6:00 PM IST</span>
              <span>US: +1 (762) 760-3015</span>
              <span>IN: +91 (988) 760-3015</span>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
