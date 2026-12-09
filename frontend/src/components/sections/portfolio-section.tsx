import { HeaderSection, HeaderSectionProps } from '../cards/header-card';
import { getPage, getPageSection } from '@/data/content';
import { StatsCardGrid, StatsCardProps } from '../cards/stats-card';
import { ShortCTA, ShortCTAProps } from './cta-section';
import { PageHero, PageHeroProps } from './pagehero';
import { ResultCardGrid, ResultCardProps } from "../cards/result-card";
import { ContentSections } from './content-sections';

const FLAGSHIP_ENGINEERING_WORK: ResultCardProps[] = [
  {
    title: "Multi-Clinic AI Triage & Workflow Automation",
    category: "AI Automation • Next.js • Python",
    badge: "success",
    description:
      "Replaced fragmented manual intake with an AI support assistant, automated scheduling, and live clinic operations dashboards.",
    metrics: ["-65% Admin Workload", "<3 min Response Time"],
    results: [
      "65% reduction in manual administrative workload",
      "Patient response time dropped from hours to under 3 minutes",
      "Zero scheduling conflicts across multi-location clinics",
    ],
    tags: ["AI Agents", "Next.js", "Python", "Healthcare"],
    url: "/case-studies/healthcare-ai-automation",
  },
  {
    title: "SaaS Cloud Re-Architecture to 100K Monthly Users",
    category: "Custom SaaS • Next.js • Redis",
    badge: "success",
    description:
      "Eliminated database locks and downtime by re-architecting a multi-tenant SaaS platform with Redis caching and edge rate limiting.",
    metrics: ["99.99% Uptime", "-70% API Latency"],
    results: [
      "Sustained 99.99% uptime scaling 10x to 100K monthly users",
      "70% faster API response times under peak load",
      "35% lower cloud infrastructure cost per active user",
    ],
    tags: ["Next.js", "SaaS", "Redis", "Cloud Architecture"],
    url: "/case-studies/saas-cloud-scaling",
  },
  {
    title: "E-Commerce Programmatic SEO & Speed Overhaul",
    category: "Performance • Technical SEO",
    badge: "success",
    description:
      "Executed Core Web Vitals optimization and programmatic category architecture for a high-SKU online retail storefront.",
    metrics: ["+42% Revenue", "5.2s → 1.1s Load"],
    results: [
      "42% increase in total online store revenue within 6 months",
      "140% surge in organic search traffic within 90 days",
      "Average mobile page load reduced from 5.2s to 1.1s",
    ],
    tags: ["Next.js", "Programmatic SEO", "Core Web Vitals"],
    url: "/case-studies/ecommerce-seo-growth",
  },
  {
    title: "PropTech Portal & Automated CRM Lead Routing",
    category: "Web App • CRM Automation",
    badge: "success",
    description:
      "Built an interactive property search portal connected to real-time CRM lead scoring and automated SMS/email follow-up.",
    metrics: ["3x Qualified Leads", "+28% Closed Deals"],
    results: [
      "3x qualified buyer & seller leads in the first 90 days",
      "Lead response time cut from 4 hours to instant routing",
      "28% increase in closed transactions over two quarters",
    ],
    tags: ["React", "Laravel API", "CRM Integration"],
    url: "/case-studies/real-estate-digital-growth",
  },
];

export type PortfolioSectionProps = {
  variant?: "preview" | "full";
}

export async function PortfolioSection({ variant = 'full' }: PortfolioSectionProps) {
  const page = await getPage("content", "/portfolio");
  const result = getPageSection<HeaderSectionProps & { items?: ResultCardProps[] } & { cta?: ShortCTAProps }>(page, "result");
  const stat = getPageSection<HeaderSectionProps & { items?: StatsCardProps[] } >(page, "stats");
  const cmsItems = (result?.items as ResultCardProps[]) || [];
  const mergedItems = [...FLAGSHIP_ENGINEERING_WORK, ...cmsItems];
  const items = variant === "preview" ? mergedItems.slice(0, 6) : mergedItems;
  if (!page) return null;

  if (variant === "full") {
    return (
      <section id="portfolio" aria-label="Our Portfolio" className="py-20 px-6 bg-transparent text-gray-100">
        <div className="max-w-7xl mx-auto">
          <ContentSections
            page={{
              ...page,
              result: {
                ...(result || {}),
                items: mergedItems,
              },
            }}
          />
        </div>
      </section>
    );
  }

  
  return (
    <section id="portfolio" aria-label="Our Portfolio" className="py-20 px-6 bg-transparent text-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Page Hero */}
        <PageHero variant={variant} {...page.hero as PageHeroProps} />

        <HeaderSection {...page.result as HeaderSectionProps} />

        {/* Projects Grid */}
        <ResultCardGrid items={items} />

        {/* Stats Section - dynamically rendered from API if present, otherwise static */}
        <StatsCardGrid items={stat?.items as StatsCardProps[]} />

        {/* CTA */}
        <ShortCTA
          variant={variant}
          preview={{ text: "Explore All Case Studies", url: "/case-studies" }}
        />
      </div>
    </section>
  );
}