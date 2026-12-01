import { HeaderSection, HeaderSectionProps } from '../cards/header-card';
import { ContentViewer } from '../cards/content-view';
import { ShortCTA, ShortCTAProps } from './cta-section';
import { PageHero, PageHeroProps } from './pagehero';
import { getArticleCollection, getPage } from '@/data/content';

export async function CaseStudySection() {
  const [section, items] = await Promise.all([
    getPage("article", "/case-studies"),
    getArticleCollection("case-studies"),
  ]);

  if (!section) return null;

  return (
    <section id='case-studies' className="py-20 px-6 bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto">
        <PageHero {...section?.hero as PageHeroProps}/>
        <HeaderSection {...section?.header as HeaderSectionProps}/>

        <ContentViewer items={items} category="case-studies" />

        <ShortCTA variant="full" {...section?.cta as ShortCTAProps}/>

      </div>
    </section>
  );
}
