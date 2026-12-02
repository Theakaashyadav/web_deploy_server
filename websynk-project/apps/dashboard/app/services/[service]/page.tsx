import {serviceCatalogue,quoteHref} from '../../../lib/catalogue';
import {serviceBriefs} from '../../../lib/service-briefs';
import {offeringCopy} from '../../../lib/offering-copy';
import Image from 'next/image';
import { serviceRoutes, specialistRoutes } from '../../../lib/service-routes';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { serviceBySlug } from '../../../lib/content';
import { pageMetadata, serializeSchema, siteUrl } from '../../../lib/seo';
import { agencyName, agencyPhoneDisplay, agencyPhoneHref, whatsappUrl } from '../../../lib/agency';
import SiteShell from '../../../components/SiteShell';
import Breadcrumbs from '../../../components/Breadcrumbs';
import TrackingLink from '../../../components/TrackingLink';
import styles from '../../../components/ContentPage.module.css';

export const dynamicParams=false;
export function generateStaticParams(){return [...serviceRoutes,...specialistRoutes].map(service=>({service:service.slug}));}
export async function generateMetadata({params}:{params:Promise<{service:string}>}) { const {service:slug}=await params; const route=serviceRoutes.find(service=>service.slug===slug); const item=route && serviceBySlug[route.legacy]; const specialist=specialistRoutes.find(service=>service.slug===slug); if(specialist){const meta=pageMetadata({title:specialist.title,description:specialist.description,path:specialist.href}); return specialist.enquire?{...meta,robots:{index:false,follow:meta.robots && typeof meta.robots==='object' && 'follow' in meta.robots ? meta.robots.follow : false}}:meta;} return item?pageMetadata({title:item.title,description:item.description,path:`/services/${slug}/`}):{}; }
export default async function ServicePage({params}:{params:Promise<{service:string}>}) { const {service:slug}=await params; const route=serviceRoutes.find(service=>service.slug===slug); const item=route && serviceBySlug[route.legacy]; if(!item || !route){const specialist=specialistRoutes.find(service=>service.slug===slug); if(!specialist?.brief)notFound(); return <SpecialistPage item={specialist}/>;} const brief=serviceBriefs[route.slug]; const enquiry=`/contact/?service=${route.slug}#consultation`; const schema={'@context':'https://schema.org','@graph':[{'@type':'Service','@id':`${siteUrl}/services/${slug}/#service`,name:item.h1,description:item.description,provider:{'@id':siteUrl+'/#business'},areaServed:{'@type':'Place',name:item.location},url:`${siteUrl}/services/${slug}/`},{'@type':'FAQPage',mainEntity:item.faqs.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))}]};
  return <SiteShell><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeSchema(schema)}}/><header className={styles.hero}><div className={styles.wrap}><div className={styles.crumbs}><Breadcrumbs items={[{name:'Services',href:'/services/'},{name:item.h1,href:`/services/${slug}/`}]}/></div><div className={styles.editorialSplit}><div><h1>{item.h1}</h1><p>{item.intro[0]}</p><TrackingLink className={styles.heroAction} eventName="cta_click" href={enquiry}>{brief.cta}</TrackingLink></div><Image className={styles.heroImage} src={`/images/${route.image}.webp`} alt={`${route.label} concept illustration`} width={640} height={420} sizes="(max-width:700px) 92vw, 45vw" preload /></div></div></header><div className={`${styles.content} ${styles.wrap}`}><section className={styles.brief} data-service-brief={slug}><h2 id={slug==='seo-content' ? 'seo-services' : undefined}>{brief.title}</h2><p>{brief.body}</p><p><Link href={enquiry}>Bring this brief to your consultation</Link></p></section><section className={styles.prose}>{item.intro.slice(1).map(p=><p key={p}>{p}</p>)}</section>
  {slug==="digital-marketing" && <section><h2 id="google-ads">Google Ads</h2><p>Reach people actively searching for your service and track which search terms generate enquiries.</p><h2>What we measure</h2><ol><li>Visibility: search impressions and ad reach.</li><li>Visits: campaign landing-page traffic.</li><li>Enquiries: calls or forms captured.</li><li>Qualified leads: enquiries that meet agreed criteria.</li></ol><p><Link href="/services/google-ads/">Explore Google Ads</Link></p><h2 id="meta-ads">Meta Ads</h2><p>Test creative and audience combinations across Facebook and Instagram against agreed conversion goals.</p><p><Link href="/services/meta-ads/">Explore Meta Ads</Link></p></section>}
  {serviceCatalogue.flatMap(group=>[...group.items]).filter(item=>item.legacyHref.startsWith(`/services/${slug}/#`) && !['google-ads','meta-ads'].includes(item.slug)).map(item=><section className={styles.card} id={item.slug} key={item.slug}><h2>{item.label}</h2><p>{offeringCopy[item.slug]}</p>{item.enquire&&<p>Availability and delivery scope are confirmed after reviewing your brief.</p>}<Link href={item.href}>Explore {item.label}</Link></section>)}
  {slug==='app-development'&&<p><Link href="/services/mobile-app-marketing/">Discuss Mobile App Marketing</Link></p>}
  <section><h2>What is included</h2><div className={styles.grid}>{item.included.map(value=><article className={styles.card} key={value}><h3>{value}</h3></article>)}</div></section>
  <section><h2>Our process for {item.keyword}</h2><div className={styles.grid}>{item.process.map((step,index)=><article className={styles.card} key={step.title}><h3>{index+1}. {step.title}</h3><p>{step.text}</p></article>)}</div></section>
  <section className={styles.delivery}><h2>Deliverables to agree in your proposal</h2><ul>{item.deliverables.map(x=><li key={x}>{x}</li>)}</ul><p>Deliverables are adapted to the approved engagement. We do not imply that every item is included before discovery and a written proposal.</p></section>
  <section><h2>Factors that affect pricing and timeline</h2><p>Your proposal depends on the following scope and delivery factors.</p><ul>{item.factors.map(x=><li key={x}>{x}</li>)}</ul><p>After reviewing these factors, we can explain priorities, dependencies and a practical phased option where appropriate.</p></section>
  <section><h2>Who this service is for</h2><div className={styles.grid}>{item.industries.map(x=><article className={styles.card} key={x.title}><h3>{x.title}</h3><p>{x.text}</p></article>)}</div></section>
  <section className={styles.faq}><h2>Frequently asked questions</h2>{item.faqs.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</section>
  <section><h2>Related services</h2><div className={styles.related}>{serviceRoutes.filter(related=>item.related.includes(related.legacy)).map(related=><Link key={related.slug} href={`/services/${related.slug}/`}>{related.label}</Link>)}</div></section>
  <section className={styles.cta}><h2>Discuss a clear next step</h2><p>Tell {agencyName} what you are trying to improve. We will discuss fit and scope without making ranking, lead or revenue guarantees.</p><div className={styles.actions}><TrackingLink eventName="click_call" href={agencyPhoneHref}>Call {agencyPhoneDisplay}</TrackingLink><TrackingLink eventName="click_whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</TrackingLink><TrackingLink eventName="cta_click" href={enquiry}>{brief.cta}</TrackingLink></div></section>
  </div></SiteShell>;
}
function SpecialistPage({item}:{item:(typeof specialistRoutes)[number]}) {
  const {brief}=item;
  const enquiry=quoteHref(item.label);
  const parent=item.legacyHref.split('#')[0];
  const parentLabel=serviceRoutes.find(service=>parent===`/services/${service.slug}/`)?.label ?? 'All Services';
  const related=specialistRoutes.filter(other=>other.group===item.group && other.slug!==item.slug).slice(0,3);
  return <SiteShell>
    <header className={styles.hero}><div className={styles.wrap}>
      <div className={styles.crumbs}><Breadcrumbs items={[{name:'Services',href:'/services/'},{name:item.label,href:item.href}]}/></div>
      <div className={styles.editorialSplit}>
        <div><h1>{item.label}</h1><p>{brief.intent}.</p>{item.enquire&&<p>Availability and delivery scope are discussed during consultation.</p>}
        <TrackingLink className={styles.heroAction} eventName="cta_click" href={enquiry}>{item.cta}</TrackingLink></div>
        <aside className={styles.heroAside}><h2>Review workflow</h2><ol className={styles.reviewFlow}>{brief.deliverables.map(value=><li key={value}>{value}</li>)}</ol></aside>
      </div>
    </div></header>
    <div className={`${styles.content} ${styles.wrap}`}>
      <section className={styles.brief}><h2>Illustrative use case</h2><p>{brief.scenario}.</p><p>The initial review would identify what can be checked now, what access is needed, and who will own any changes.</p></section>
      <section className={styles.delivery}><h2>Inputs, decisions and handover</h2><ol>
        <li><strong>Start with your brief.</strong> Share your goal, current setup and any existing reports relevant to {item.label}.</li>
        <li><strong>Agree what to inspect.</strong> Prioritise {brief.deliverables[0].toLowerCase()} and confirm access and review responsibilities.</li>
        <li><strong>Review the outcome.</strong> Agree what will be delivered and who will own the next review.</li>
      </ol></section>
      <section><h2>What you can measure</h2><p>{brief.measurement}. We agree the baseline and reporting method before comparing results.</p></section>
      <section className={styles.faq}><h2>Questions before you enquire</h2>
        <details><summary>What affects the quote and timing?</summary><p>The proposal depends on the complexity of {brief.deliverables[0].toLowerCase()}, access readiness, approval rounds and whether scope includes implementation.</p></details>
        <details><summary>Can we start with a review?</summary><p>Share an example of the issue and any existing reports. We can discuss whether a review is an appropriate first step and what it would cover.</p></details>
      </section>
      <section><h2>Related services</h2><div className={styles.related}><Link href={parent}>{parentLabel}</Link>{related.map(service=><Link key={service.slug} href={service.href}>{service.label}</Link>)}</div></section>
      <section className={styles.cta}><h2>Request a custom quote</h2><p>Tell us what you need and what is already in place. The enquiry prepares a WhatsApp draft for you to review and send.</p><Link href={enquiry}>{item.cta}</Link></section>
    </div>
  </SiteShell>;
}
