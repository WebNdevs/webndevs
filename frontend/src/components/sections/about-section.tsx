import { getPage, NormalizedPage } from '@/data/content';
import { ContentSections } from './content-sections';

const defaultAboutPage: NormalizedPage = {
  id: "about-page",
  title: "About WebNDevs",
  slug: "/about",
  sourceId: "about-page",
  sourceModule: "content",
  sourceSlug: "/about",
  sourceTitle: "About WebNDevs",
  hero: {
    tag: "ABOUT US",
    title1: "Engineering Digital Excellence,",
    title2: "Empowering Growth.",
    description: "We are a full-cycle software development and AI automation agency dedicated to building high-performance websites, scalable enterprise software, and automated workflows."
  },
  header: {
    tag: "OUR MISSION",
    subheading1: "Empowering Businesses Through",
    subheading2: "Cutting-Edge Technology",
    subtext: "From startups to enterprises, we eliminate tech friction and build reliable, scalable digital solutions that drive real commercial outcomes."
  },
  whyus: {
    section_key: "whyus",
    tag: "CORE PRINCIPLES",
    subheading1: "The Values That",
    subheading2: "Drive Our Engineering",
    subtext: "Our team operates on transparency, technical rigor, and deep alignment with our clients' business goals.",
    items: [
      {
        icon: "Shield",
        title: "Engineering Excellence",
        description: "We write clean, modular, and well-tested code following best-in-class architectural patterns."
      },
      {
        icon: "Users",
        title: "Dedicated Full-Stack Team",
        description: "You work directly with senior software architects and developers who take ownership of your product."
      },
      {
        icon: "Rocket",
        title: "Speed & Scalability",
        description: "We build systems designed to scale seamlessly from thousands to millions of users without degradation."
      },
      {
        icon: "MessageCircle",
        title: "Transparent Collaboration",
        description: "Weekly milestone demos, clear timelines, and open communication with no bureaucratic barriers."
      }
    ]
  },
  stats: {
    section_key: "stats",
    items: [
      { icon: "Code", value: "50+", title: "Production Deployments" },
      { icon: "Star", value: "98%", title: "Client Satisfaction" },
      { icon: "Clock", value: "24/7", title: "Monitoring & Support" },
      { icon: "Zap", value: "<2s", title: "Average Page Load Speed" }
    ]
  },
  cta: {
    full: {
      text: "Start Your Project",
      description: "Have an ambitious idea or an existing system that needs scaling? Let's talk.",
      url: "/contact"
    },
    preview: {
      text: "Explore Services",
      url: "/services"
    }
  }
};

const LEADERSHIP_TEAM = [
  {
    name: "Hitesh Sharma",
    initials: "HS",
    role: "Founder & Principal Architect",
    experience: "8+ Years • Next.js, Laravel, Cloud Systems",
    bio: "Leads system architecture, technical scoping, and enterprise SaaS delivery across global client engagements.",
    linkedin: "https://linkedin.com/company/webndevs",
  },
  {
    name: "Full-Stack Engineering Lead",
    initials: "FE",
    role: "Senior Software & API Architect",
    experience: "6+ Years • TypeScript, React, Distributed APIs",
    bio: "Owns production frontend performance, Core Web Vitals optimization, and high-throughput backend integrations.",
    linkedin: "https://github.com/webndevs",
  },
  {
    name: "AI & Automation Lead",
    initials: "AI",
    role: "AI Workflows & Data Engineering",
    experience: "5+ Years • LLM Agents, n8n, Power BI",
    bio: "Designs custom AI copilots, CRM/ERP workflow automations, and executive BI analytics pipelines.",
    linkedin: "https://linkedin.com/company/webndevs",
  },
];

const DELIVERY_STANDARDS = [
  { title: "NDA Protection", desc: "Strict mutual NDA signed prior to discovery and architecture sharing." },
  { title: "Weekly Sprint Demos", desc: "Transparent staging previews and Jira/Slack progress every Friday." },
  { title: "100% IP Ownership", desc: "Clean Git repositories and full source-code ownership transferred to you." },
  { title: "99.9% Uptime SLA", desc: "Post-launch monitoring, automated backups, and priority engineering support." },
];

export async function AboutSection() {
  const page = (await getPage("content", "/about")) || defaultAboutPage;

  return (
    <section id="about" aria-label="About WebNDevs" className="py-20 px-6 bg-transparent text-gray-100">
      <div className="max-w-7xl mx-auto space-y-20">
        <ContentSections page={page} />

        {/* Leadership & Engineering Team */}
        <div className="pt-8 border-t border-[#1F2937]">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-xs font-semibold uppercase tracking-wider text-[#22C55E] mb-4">
              Leadership &amp; Engineering Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F9FAFB] mb-3">
              Work Directly With Senior Builders
            </h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">
              No hand-offs to junior generalists. Every engagement is led directly by our principal architects and AI engineers in Jaipur, India.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {LEADERSHIP_TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-[#1F2937] bg-[#111827]/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-linear-to-br from-[#22C55E]/20 to-[#06B6D4]/20 border border-[#22C55E]/40 flex items-center justify-center text-lg font-bold text-[#22C55E] shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#F9FAFB]">{member.name}</h3>
                      <p className="text-sm text-[#22C55E] font-medium">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-[#9CA3AF] mb-2">{member.experience}</p>
                  <p className="text-sm text-[#D1D5DB] leading-relaxed">{member.bio}</p>
                </div>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center text-xs font-semibold text-[#22C55E] hover:underline"
                >
                  View Profile →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery & Security Standards */}
        <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/50 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F9FAFB] mb-2">
              Enterprise Delivery &amp; Security Standards
            </h2>
            <p className="text-sm text-[#9CA3AF]">
              Malviya Nagar, Jaipur, Rajasthan 302017, India • Serving US, UK, UAE &amp; Global Teams
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_STANDARDS.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#374151] bg-[#0B0F14]/70 p-4">
                <p className="text-sm font-bold text-[#22C55E] mb-1">✓ {item.title}</p>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}