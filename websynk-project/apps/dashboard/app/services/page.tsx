import {serviceCatalogue,quoteHref} from '../../lib/catalogue';
import Link from 'next/link';
import StandardPage from '../../components/StandardPage';
import styles from '../../components/ContentPage.module.css';
import Image from 'next/image';
import { serviceRoutes } from '../../lib/service-routes';
import { serviceBySlug } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata({
  title: 'Website, Design & Digital Marketing Services | Websynk',
  description: 'Explore website development, branding, SEO, paid ads and app services from Websynk in Noida. Compare your options and request a free consultation.',
  path: '/services/',
});

export default function ServicesPage() {
  return <StandardPage title="Website, design and digital marketing services" description="Find the right starting point for a new website, a marketing campaign or ongoing support." path="/services/" visual={{file:"website-development",alt:"Example responsive website design on desktop and mobile"}} action={{href:"#service-catalogue",label:"Browse the catalogue"}}>
    <h2>Choose a starting point</h2><p>Start with the job you need done. Each service page explains the deliverables you can discuss before requesting a proposal.</p>
    <div className={styles.grid}>{serviceRoutes.map(service => <article className={styles.card} key={service.slug}>
      <Image src={`/images/${service.image}.webp`} alt={`${service.label} concept`} width={640} height={420} style={{width:'100%',height:'auto',borderRadius:8}} />
      <h3><Link href={`/services/${service.slug}/`}>{service.label}</Link></h3>
      <ul>{serviceBySlug[service.legacy].deliverables.slice(0,3).map(value=><li key={value}>{value}</li>)}</ul>
    </article>)}</div>
    <h2 id="service-catalogue">Service catalogue</h2>
    {serviceCatalogue.map(group=><section className={styles.card} key={group.group}><h3>{group.category} · {group.group}</h3><ul>{group.items.map(item=><li key={item.slug}><Link href={item.href}>{item.label}</Link>{item.enquire?' — scope enquiry':''}</li>)}</ul></section>)}
    <section id="white-label-outsourcing"><h2>White Label Outsourcing</h2><p>Share the work you need covered, expected review process and handover requirements. Availability and delivery arrangements are confirmed after reviewing the brief.</p><Link href={quoteHref('White Label Outsourcing')}>Enquire about scope</Link> · <Link href="/services/white-label-outsourcing/">Explore white-label scope</Link></section>
    <section className={styles.cta}><h2>Which service should come first?</h2><p>Tell us what you need customers to do and what is currently getting in their way.</p><Link href="/contact/#consultation">Request a free consultation</Link></section>
  </StandardPage>;
}
