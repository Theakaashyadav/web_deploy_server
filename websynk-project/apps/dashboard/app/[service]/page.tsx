import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services, serviceBySlug } from '../../lib/content';
import { pageMetadata, serializeSchema, siteUrl } from '../../lib/seo';
import { agencyName, agencyPhoneDisplay, agencyPhoneHref, whatsappUrl } from '../../lib/agency';
import SiteShell from '../../components/SiteShell';
import Breadcrumbs from '../../components/Breadcrumbs';
import TrackingLink from '../../components/TrackingLink';
import styles from '../../components/ContentPage.module.css';

export const dynamicParams=false;
export function generateStaticParams(){return services.map(service=>({service:service.slug}));}
export async function generateMetadata({params}:{params:Promise<{service:string}>}) { const {service:slug}=await params; const item=serviceBySlug[slug]; return item?pageMetadata({title:item.title,description:item.description,path:`/${slug}/`}):{}; }
export default async function ServicePage({params}:{params:Promise<{service:string}>}) { const {service:slug}=await params; const item=serviceBySlug[slug]; if(!item)notFound(); const schema={'@context':'https://schema.org','@graph':[{'@type':'Service','@id':`${siteUrl}/${slug}/#service`,name:item.h1,description:item.description,provider:{'@id':siteUrl+'/#business'},areaServed:{'@type':'Place',name:item.location},url:`${siteUrl}/${slug}/`},{'@type':'FAQPage',mainEntity:item.faqs.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))}]};
  return <SiteShell><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeSchema(schema)}}/><header className={styles.hero}><div className={styles.wrap}><div className={styles.crumbs}><Breadcrumbs items={[{name:item.h1,href:`/${slug}/`}]}/></div><h1>{item.h1}</h1><p>{item.intro[0]}</p></div></header><div className={`${styles.content} ${styles.wrap}`}><section className={styles.prose}>{item.intro.slice(1).map(p=><p key={p}>{p}</p>)}</section>
  <section><h2>What is included</h2><div className={styles.grid}>{item.included.map(value=><article className={styles.card} key={value}><h3>{value}</h3><p>The exact depth and responsibility are confirmed in the written scope after we understand your current setup.</p></article>)}</div></section>
  <section><h2>Our process for {item.keyword}</h2><div className={styles.grid}>{item.process.map((step,index)=><article className={styles.card} key={step.title}><h3>{index+1}. {step.title}</h3><p>{step.text}</p></article>)}</div></section>
  <section><h2>Deliverables</h2><ul>{item.deliverables.map(x=><li key={x}>{x}</li>)}</ul><p>Deliverables are adapted to the approved engagement. We do not imply that every item is included before discovery and a written proposal.</p></section>
  <section><h2>Factors that affect pricing and timeline</h2><p>We do not publish a made-up price or universal turnaround. A responsible estimate accounts for:</p><ul>{item.factors.map(x=><li key={x}>{x}</li>)}</ul><p>After reviewing these factors, we can explain priorities, dependencies and a practical phased option where appropriate.</p></section>
  <section><h2>Who this service is for</h2><div className={styles.grid}>{item.industries.map(x=><article className={styles.card} key={x.title}><h3>{x.title}</h3><p>{x.text}</p></article>)}</div></section>
  <section className={styles.faq}><h2>Frequently asked questions</h2>{item.faqs.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</section>
  <section><h2>Related services</h2><div className={styles.related}>{item.related.map(related=><Link key={related} href={`/${related}/`}>{serviceBySlug[related].h1}</Link>)}</div></section>
  <section className={styles.cta}><h2>Discuss a clear next step</h2><p>Tell {agencyName} what you are trying to improve. We will discuss fit and scope without making ranking, lead or revenue guarantees.</p><div className={styles.actions}><TrackingLink eventName="click_call" href={agencyPhoneHref}>Call {agencyPhoneDisplay}</TrackingLink><TrackingLink eventName="click_whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</TrackingLink><TrackingLink eventName="cta_click" href="/contact/#consultation">Free consultation</TrackingLink></div></section>
  </div></SiteShell>;
}
