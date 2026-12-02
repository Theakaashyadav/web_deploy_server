import Link from 'next/link';
import StandardPage from '../../components/StandardPage';
import TrackingLink from '../../components/TrackingLink';
import { agencyAddress, agencyMapsUrl, agencyPhoneDisplay, agencyPhoneHref, establishedYear } from '../../lib/agency';
import { team } from '../../lib/content';
import { pageMetadata } from '../../lib/seo';
import styles from './About.module.css';

export const metadata = pageMetadata({
  title: 'About Our Noida Website and Digital Agency | Websynk',
  description: 'Meet Websynk Technologies, founded in Noida in 2021. Explore how we plan websites, SEO and digital marketing, or tell us what your business needs.',
  path: '/about/',
});

const capabilities = [
  { title: 'Website development', href: '/website-development-company-greater-noida/', text: 'Give customers a clear way to understand your services, find answers and make an enquiry on any device.' },
  { title: 'SEO and local search', href: '/services/seo-content/', text: 'Improve the pages and technical foundations that help people find accurate, useful information about your business.' },
  { title: 'Digital marketing', href: '/digital-marketing-agency-greater-noida/', text: 'Connect campaigns with relevant landing pages, clear offers and measurement you can use to decide what to improve.' },
];

const steps = [
  { title: 'Understand your priorities', text: 'We review your current setup, who you want to reach and what customers need to do next.' },
  { title: 'Agree on the scope', text: 'We document deliverables, responsibilities and review points so you know what to expect.' },
  { title: 'Build, review and hand over', text: 'We check the agreed work, explain what has changed and discuss ongoing support if you need it.' },
];

export default function About() {
  return (
    <StandardPage path="/about/" visual={{file:"brand-design",alt:"Illustrative sample of brand design assets"}} action={{href:"/process/",label:"See the project process"}} title="About Websynk Technologies" description="We build websites and plan digital marketing around how customers find, understand and contact your business.">
      <div className={styles.layout}>
        <section className={styles.story} aria-labelledby="our-story">
          <p className={styles.eyebrow}>Our story · Noida office</p>
          <h2 id="our-story">A digital agency founded in Noida in {establishedYear}</h2>
          <p>Websynk Technologies works with businesses on websites, apps, design and digital marketing. We start by understanding what your customers need and where your current website or marketing makes that harder than it should be.</p>
          <p>That might mean clearer service pages, a simpler enquiry form or better campaign tracking. We agree on what to tackle first and explain what it will take to deliver.</p>
        </section>

        <section aria-labelledby="what-we-do">
          <h2 id="what-we-do">What we help businesses do</h2>
          <div className={styles.grid}>
            {capabilities.map(item => (
              <article className={styles.card} key={item.href}>
                <h3><Link href={item.href}>{item.title}</Link></h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="our-approach">
          <h2 id="our-approach">How we work</h2>
          <ol className={styles.steps}>
            {steps.map(step => (
              <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>
            ))}
          </ol>
          <p>We explain what we can deliver and how we will evaluate the work. Search rankings, lead volumes, sales and revenue are never guaranteed.</p>
        </section>

        {team.length > 0 && (
          <section aria-labelledby="our-team">
            <h2 id="our-team">Meet the team</h2>
            <div className={styles.grid}>
              {team.map(member => (
                <article className={styles.card} key={member.name}>
                  <h3>{member.name}</h3><p>{member.role}</p><p>{member.bio}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className={styles.office} aria-labelledby="our-office">
          <div>
            <h2 id="our-office">Our Noida office</h2>
            <address>{agencyAddress}<br />
              <TrackingLink eventName="click_call" href={agencyPhoneHref}>{agencyPhoneDisplay}</TrackingLink>
            </address>
            <p><a href={agencyMapsUrl}>Get directions to our office</a></p>
          </div>
          <div>
            <h2>Discuss your project</h2>
            <p>We serve businesses across Noida, Greater Noida and Delhi NCR. Tell us what you want to improve, and we’ll help you define a practical scope.</p>
            <TrackingLink className={styles.cta} eventName="cta_click" href="/contact/#consultation">Request a free consultation</TrackingLink>
          </div>
        </section>
      </div>
    </StandardPage>
  );
}
