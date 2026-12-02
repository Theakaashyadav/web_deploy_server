import Link from 'next/link';
import {notFound} from 'next/navigation';
import StandardPage from '../../../components/StandardPage';
import IndustryIcon from '../../../components/IndustryIcon';
import styles from '../../../components/ContentPage.module.css';
import {industries,industryPath,quoteHref} from '../../../lib/catalogue';
import {industryBriefs} from '../../../lib/industry-briefs';
import {serviceRoutes} from '../../../lib/service-routes';
import {pageMetadata} from '../../../lib/seo';

const findIndustry=(slug:string)=>industries.find(industry=>industryPath(industry.slug)===`/industries/${slug}/`);
export const dynamicParams=false;
export const generateStaticParams=()=>industries.map(industry=>({slug:industryPath(industry.slug).split('/')[2]}));

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const industry=findIndustry((await params).slug);
  if(!industry)notFound();
  return pageMetadata({
    title:`${industry.label} Website Design | Websynk`,
    description:`${industry.example} Explore a website and enquiry journey designed around how buyers in this sector make decisions.`,
    path:industryPath(industry.slug),
  });
}

export default async function IndustryPage({params}:{params:Promise<{slug:string}>}){
  const industry=findIndustry((await params).slug);
  if(!industry)notFound();
  const brief=industryBriefs[industry.slug];
  const path=industryPath(industry.slug);
  const enquiry=quoteHref(industry.label);
  const related=serviceRoutes.filter(service=>service.slug===industry.service || service.slug==='seo-content' || service.slug==='website-maintenance');
  return <StandardPage
    path={path}
    parents={[{name:'Industries',href:'/industries/'}]}
    title={`Website Design for ${industry.label}`}
    description={industry.example}
    action={{href:enquiry,label:brief.cta}}
    aside={<div className={styles.industryVisual} data-journey={industry.slug}>
      <div className={styles.industryVisualLabel}><IndustryIcon slug={industry.slug} size={22}/><span>Illustrative concept</span></div>
      <div className={styles.industryMockup}>
        <div className={styles.mockupChrome} aria-hidden="true"><i/><i/><i/></div>
        <div className={styles.mockupBody}>
          <h2>{brief.visual} journey</h2>
          <ol className={styles.reviewFlow}>{brief.journey.map(step=><li key={step}>{step}</li>)}</ol>
        </div>
      </div>
    </div>}>
    <section className={styles.brief}><h2>What visitors need</h2><p>{brief.problem}</p></section>
    <section><h2>What we can build</h2><div className={styles.grid}>{brief.deliverables.map(value=>{
      const separator=value.indexOf(':');
      return <article className={styles.card} key={value}><h3>{value.slice(0,separator)}</h3><p>{value.slice(separator+1).trim()}.</p></article>;
    })}</div></section>
    <section className={styles.delivery}><h2>How customers find you</h2><p>{brief.discovery}</p>
      <h3>What to measure</h3><p>{brief.measurement}. Agree the baseline and who reviews the results before launch.</p>
    </section>
    <section className={styles.faq}><h2>Questions before you enquire</h2>
      <details><summary>{brief.question}</summary><p>{brief.answer}</p></details>
      <details><summary>What affects the proposal and timing?</summary><p>The quote depends on content readiness, approval rounds and the tools needed for your {brief.visual.toLowerCase()} journey. We agree scope and handover before work starts.</p></details>
    </section>
    <section><h2>Related Websynk services</h2><div className={styles.related}>{related.map(service=><Link key={service.slug} href={`/services/${service.slug}/`}>{service.label}</Link>)}</div></section>
    <section className={styles.cta}><h2>Discuss your {industry.label.toLowerCase()} project</h2><p>Share your current setup and the action you want visitors to take. The form prepares a WhatsApp draft for you to review.</p><Link href={enquiry}>{brief.cta}</Link><p><Link href="/industries/">View All Industries</Link></p></section>
  </StandardPage>;
}
