import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Globe2, Layers3, MapPin, Menu, MessageCircle, Phone, Search, ShoppingBag, Smartphone, Sparkles, TrendingUp } from 'lucide-react';
import { agencyAddress, agencyEmail, agencyMapsUrl, agencyPhoneDisplay, agencyPhoneHref, deliveredProjects, establishedYear } from '../lib/agency';
import Image from 'next/image';
import { serviceRoutes } from '../lib/service-routes';
import editorial from './Editorial.module.css';
import { services as servicePages } from '../lib/content';
import { serializeSchema } from '../lib/seo';
import TrackingLink from './TrackingLink';
import EnquiryForm from './EnquiryForm';
import ContactActions from './ContactActions';
import styles from './AgencyLanding.module.css';
import { portfolio, reviews } from '../lib/content';

type AgencyLandingProps = { agencyName: string; whatsappUrl: string | null };
const services = [
  [
    "Website Development",
    "website-development",
    "Desktop and mobile business website concept",
    "Business websites, campaign landing pages and redesigns that make it easier for customers to enquire.",
    "Responsive layouts",
    "CMS handover",
    "#website-development"
  ],
  [
    "Digital Marketing",
    "digital-marketing",
    "Campaign planning workspace with creative concepts",
    "Plan Google Ads and Meta Ads around the audience, offer and landing page.",
    "Campaign setup",
    "Conversion tracking",
    "#digital-marketing"
  ],
  [
    "SEO & Content",
    "seo-content",
    "Technical SEO audit and search reporting workspace",
    "Give local customers useful pages and help search engines understand your services.",
    "Technical audit",
    "Local content plan",
    "#seo"
  ],
  [
    "App Development",
    "app-development",
    "Mobile app screens showing a simple appointment journey",
    "Turn repeat customer tasks into a focused mobile experience.",
    "User flows",
    "Product prototype",
    "#consultation"
  ],
  [
    "Brand & Design",
    "brand-design",
    "Coordinated brand colours, identity materials and digital application",
    "Give customers a consistent experience across your site and marketing.",
    "Visual identity",
    "Interface design",
    "#consultation"
  ],
  [
    "Website Maintenance",
    "website-maintenance",
    "Website maintenance checklist and site preview",
    "Keep an existing site dependable after launch.",
    "Update checks",
    "Backup review",
    "#consultation"
  ],
  [
    "E-commerce Solutions",
    "ecommerce-solutions",
    "Store catalogue, product detail and checkout across devices",
    "Make products easier to browse and help customers move through checkout.",
    "Catalogue structure",
    "Checkout testing",
    "#consultation"
  ]
];
const processSteps = [
  { title: 'Business consultation', text: 'Understand your audience, current website, priorities, budget and the enquiries that matter to your business.' },
  { title: 'Research & strategy', text: 'Review search intent, relevant competitors and customer journeys, then agree on the scope and success measures.' },
  { title: 'Design & development', text: 'Create the structure, content and responsive experience, with clear checkpoints for feedback and approval.' },
  { title: 'SEO implementation', text: 'Connect useful content with semantic headings, metadata, internal links and crawlable technical foundations.' },
  { title: 'Test & optimise', text: 'Check mobile layouts, accessibility, links, forms and performance before making the website public.' },
  { title: 'Website launch', text: 'Prepare the approved release, confirm important URLs and check the website after publication.' },
  { title: 'Measure & refine', text: 'Agree on ongoing marketing, reporting and maintenance requirements, then use the available evidence to guide improvements.' },
];
const industries = [
  ['Real estate', 'Explain developments clearly and connect interested buyers with the right enquiry journey.'],
  ['Education', 'Help families understand courses, admissions and the information they need before applying.'],
  ['Healthcare', 'Make services, practitioner information and contact options easier to find.'],
  ['Hotels & resorts', 'Present rooms, facilities and booking information in a clear mobile experience.'],
  ['E-commerce', 'Organise products and answer buying questions before the checkout.'],
  ['Restaurants', 'Give local visitors useful menus, location details and reservation information.'],
  ['Financial services', 'Explain services transparently with clear disclosures and relevant enquiry options.'],
  ['Local businesses', 'Connect useful service pages, consistent business details and local search visibility.'],
  ['Startups', 'Translate a new idea into a focused website or product experience with a practical starting scope.'],
  ['Corporate businesses', 'Bring company information, services and business enquiries into a consistent digital presence.'],
];
const serviceAreas = ['Greater Noida', 'Greater Noida West', 'Noida Extension', 'Noida', 'Knowledge Park', 'Pari Chowk', 'Techzone IV', 'Gaur City', 'Alpha and Beta sectors', 'Surajpur', 'Noida Expressway', 'Delhi NCR'];
const faqs = [
  ['How do I choose the best website development agency in Greater Noida?', 'Look for a team that understands your business requirements, explains the project scope, creates responsive websites and follows technical SEO best practices. Ask about communication, ownership, launch checks and support before choosing a partner.'],
  ['What digital marketing services does Websynk Technologies provide?', 'Our digital marketing work connects SEO, content, paid advertising strategy, social media and lead generation with your business priorities. The exact services, campaign platforms and reporting are agreed after discussing your requirements.'],
  ['How much does website development cost in Greater Noida?', 'Website development costs depend on the number of pages, design requirements, functionality, integrations, content and support. Share your requirements for a tailored quotation and a clear explanation of what is included.'],
  ['Do you provide SEO services in Greater Noida West?', 'We welcome SEO enquiries from Greater Noida West and nearby areas. We review your website, business goals and the proposed scope before confirming availability and an appropriate approach. Our physical office is in Sector 142, Noida.'],
  ['How long does it take to develop a business website?', 'The timeline depends on the project complexity, content readiness, required features and approval process. We agree on milestones after reviewing the scope, rather than promising the same turnaround for every website.'],
  ['Can you manage Meta Ads and Google Ads campaigns?', 'Yes. We offer campaign setup, audience targeting, optimisation and reporting for Meta Ads and Google Ads. We discuss your audience, offer, landing page and account access before agreeing the scope. Advertising spend and platform charges are separate from the service fee.'],
  ['Do you provide website maintenance after development?', 'Yes. Website maintenance and support are available after development. We agree which updates, content changes, backups, checks and response times are included in your support scope; ongoing charges are set out in your proposal.'],
  ['How long does SEO take to show results?', 'SEO is an ongoing process. Meaningful improvements can take several months and depend on competition, website condition, content quality and authority. Rankings and enquiry volumes cannot be guaranteed.'],
  ['Do you develop mobile-friendly and SEO-friendly websites?', 'Our development approach considers responsive layouts, semantic HTML, crawlable content, clear navigation and page performance. Technical SEO and device checks form part of the agreed website scope.'],
  ['How can I contact Websynk Technologies?', 'Call +91 91150 82252, use the WhatsApp links on this website or prepare an enquiry using the contact form. Our office is at 603, Advant Navis Business Park, Sector 142, Noida, Uttar Pradesh, India.'],
].filter((_, index) => index !== 0 && index !== 8);
function BrandMark() {
  return <svg width="35" height="35" viewBox="0 0 35 35" fill="none" aria-hidden="true"><path d="M4 10.5L11 24.5L17.5 11L24 24.5L31 10.5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M27 4H32V9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}


export default function AgencyLanding({ agencyName, whatsappUrl }: AgencyLandingProps) {
  const [brandName, ...brandDescription] = agencyName.split(' ');
  const brand = <><BrandMark /><span><strong>{brandName}<span className={styles.brandDot}>.</span></strong><small>{brandDescription.join(' ')}</small></span></>;
  const chat = whatsappUrl ? { href: whatsappUrl, target: '_blank', rel: 'noopener noreferrer' } : { href: '#contact' };

  return <div className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeSchema({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([question, answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))})}} />
    <main id="main-content" className={styles.main}>
      <section className={`${styles.heroSection} ${editorial.hero}`} aria-labelledby="hero-heading">
        <div className={`${styles.hero} ${styles.container} ${editorial.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={editorial.eyebrow}>Based in Noida · Serving Greater Noida</p>
            <h1 id="hero-heading">Website Development &amp; Digital Marketing Agency in Greater Noida</h1>
            <p className={styles.heroDescription}>Build a website that makes enquiries easy. Pair it with local SEO and campaigns that help customers in Noida and Greater Noida find you.</p>
            <div className={styles.heroActions}><TrackingLink className={styles.primaryButton} eventName="cta_click" href="/contact/#consultation">Get a Free Consultation <ArrowUpRight size={18} aria-hidden="true" /></TrackingLink><a className={styles.textButton} href="/services/">Explore Services <ArrowDown size={16} aria-hidden="true" /></a></div>
          </div>
          <figure className={editorial.visual}>
            <div className={editorial.deviceScene}>
              <Image src="/images/websynk-responsive-hero.webp" width={1200} height={900}
                sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1336px) 48vw, 650px"
                alt="Tilted desktop browser and overlapping smartphone showing the same sage and ivory Websynk website concept" preload />
              <div className={editorial.projectCard}>
                <Check size={20} aria-hidden="true" />
                <span><strong>{deliveredProjects}</strong> projects delivered</span>
              </div>
            </div>
            <figcaption>Websynk design concept · Desktop and mobile</figcaption>
          </figure>
        </div>
      </section>
      <section className={`${styles.proofStrip} ${editorial.proof}`} aria-label="Our company milestone"><div className={styles.container}><div className={styles.proofStat}><strong>Established in {establishedYear}</strong></div></div></section>
      <section id="services" className={`${styles.services} ${styles.container}`} aria-labelledby="services-heading">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}><span className={styles.sectionLine} />WHAT WE DO</p><h2 id="services-heading">Website development, marketing and SEO</h2></div><p>Explore the approach, deliverables and questions behind each service before discussing a scope for your business.</p></div>
        {[services.slice(0,2),services.slice(2)].map((group,index) => (
          <div className={index === 0 ? editorial.featured : editorial.compact} key={index}>
            {group.map(([title,image,alt,description,first,second,href]) => (
              <article className={styles.service} id={index ? image : undefined} key={image}>
                <Image className={styles.servicePhoto} src={`/images/${image}.webp`} alt={alt} width={640} height={420}
                  sizes={index === 0 ? '(max-width: 700px) 95vw, 48vw' : '(max-width: 700px) 47vw, (max-width: 1050px) 32vw, 19vw'} />
                <div className={editorial.cardCopy}>
                  <h3>{title}</h3><p>{description}</p>
                  <ul className={styles.deliverables}><li>{first}</li><li>{second}</li></ul>
                  <a className={editorial.featureLink} href={`/services/${serviceRoutes.find(service=>service.image===image)?.slug}/`}>{href === '#consultation' ? `Discuss ${title.toLowerCase()}` : `Explore ${title.toLowerCase()}`} <ArrowRight size={14} aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>
      <div className={`${styles.container} ${editorial.proposal}`}><p><a href="/services/">View All Services</a></p><TrackingLink href="#consultation" eventName="cta_click">Get a Proposal <ArrowUpRight size={16} aria-hidden="true" /></TrackingLink></div>
      {portfolio.length>0&&<section className={`${styles.services} ${styles.container}`} aria-labelledby="selected-work-heading"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>VERIFIED PROJECTS</p><h2 id="selected-work-heading">Selected work</h2></div><a href="/portfolio/">View all case studies</a></div><div className={styles.serviceGrid}>{portfolio.slice(0,3).map(item=><a className={styles.service} key={item.slug} href={`/portfolio/${item.slug}/`}><h3>{item.title}</h3><p>{item.summary}</p></a>)}</div></section>}
      {reviews.length>0&&<section className={`${styles.services} ${styles.container}`} aria-labelledby="reviews-heading"><div className={styles.sectionHeading}><h2 id="reviews-heading">Client reviews</h2></div><div className={styles.serviceGrid}>{reviews.map(item=><blockquote className={styles.service} key={`${item.name}-${item.quote}`}><p>“{item.quote}”</p><footer>{item.name}{item.company?`, ${item.company}`:''}</footer></blockquote>)}</div></section>}
      <section id="website-development" className={`${styles.expertise} ${styles.container}`} aria-labelledby="web-development-heading">
        <div className={styles.expertiseCopy}><p className={styles.eyebrow}><span className={styles.sectionLine} />WEBSITES WITH A BUSINESS PURPOSE</p><h2 id="web-development-heading">Website development for growing businesses</h2><p>Create a professional website that does more than look good. At Websynk Technologies, we plan responsive, user-friendly websites around your audience, content and business objectives.</p><p>From a corporate website or focused landing page to a custom platform or online store, the foundation is clear information, thoughtful design and an SEO-friendly structure.</p><a className={styles.textButton} href="#consultation">Discuss your website <ArrowUpRight size={17} aria-hidden="true" /></a></div>
        <div className={styles.expertisePanel}><Code2 size={31} strokeWidth={1.3} aria-hidden="true" /><h3>Build the right foundation.</h3><ul><li>Business and corporate websites</li><li>Custom websites and landing pages</li><li>Responsive design and website redesign</li><li>E-commerce storefronts and product journeys</li><li>CMS and admin dashboard requirements</li><li>Maintenance and support scoped to your needs</li></ul><a href="#consultation">Request a website quotation <ArrowRight size={16} aria-hidden="true" /></a></div>
      </section>
      <section id="digital-marketing" className={`${styles.marketingSection} ${editorial.marketing}`} aria-labelledby="marketing-heading">
        <div className={`${styles.expertise} ${styles.container} ${editorial.marketingGrid}`}>
          <div className={styles.expertiseCopy}>
            <h2 id="marketing-heading">Digital marketing and local SEO</h2>
            <p>Give people a clear path from finding your business to asking about your services. We plan local SEO and content around customer questions and connect Google Ads and Meta Ads campaigns to relevant landing pages.</p>
            <dl className={editorial.channels}><div id="google-ads"><dt>Google Ads</dt><dd>Reach people searching for your service and review which search terms lead to enquiries.</dd></div><div id="meta-ads"><dt>Meta Ads</dt><dd>Compare creative and audiences across Facebook and Instagram before scaling spend.</dd></div></dl>
            <a className={styles.textButton} href="#consultation">Discuss your marketing goals <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div id="seo" className={editorial.measure}>
            <h3>What we measure</h3>
            <ol>
              <li><strong>Visibility</strong><span>Search impressions for your service pages</span></li>
              <li><strong>Website visits</strong><span>Visits to campaign landing pages</span></li>
              <li><strong>Enquiries</strong><span>Form enquiries and calls recorded by your team</span></li>
              <li><strong>Qualified leads</strong><span>Enquiries that meet your service and location criteria</span></li>
            </ol>
          </div>
        </div>
      </section>
      <section id="about" className={styles.about} aria-labelledby="about-heading"><div className={`${styles.aboutInner} ${styles.container}`}>
        <div className={styles.aboutArtwork}><Image src="/logo.svg" width={240} height={64} alt="Websynk Technologies" /></div>
        <div className={styles.aboutCopy}><p className={styles.eyebrow}><span className={styles.sectionLine} />A LITTLE ABOUT WEBSYNK</p><h2 id="about-heading">Why Choose<br /><span>Websynk Technologies?</span></h2><p className={styles.aboutLead}>We are a digital solutions company with a physical office in Noida and a focus on business needs across Greater Noida and Delhi NCR.</p><p>Our work connects website and app development, creative design, search visibility and marketing. We start with your audience and objectives so the brand, technology and customer journey support the same direction.</p><p>Expect a clear discussion of scope, responsive design, search-friendly foundations and practical communication. Ongoing maintenance, campaign reporting and support are defined around your requirements.</p><div className={styles.aboutValues}><span><Check size={16} aria-hidden="true" />Business-focused strategy</span><span><Check size={16} aria-hidden="true" />Responsive, accessible design</span><span><Check size={16} aria-hidden="true" />SEO-friendly architecture</span><span><Check size={16} aria-hidden="true" />Clear project communication</span></div><a className={styles.textButton} href="#process">Explore our approach <ArrowUpRight size={18} aria-hidden="true" /></a></div>
      </div></section>
      <section id="industries" className={`${styles.industries} ${styles.container}`} aria-labelledby="industries-heading"><a href="/industries/">Explore Industries</a><div className={styles.sectionHeading}><div><p className={styles.eyebrow}><span className={styles.sectionLine} />DIFFERENT BUSINESSES. DISTINCT NEEDS.</p><h2 id="industries-heading">How businesses use our services</h2></div><p>Examples of how a useful digital experience can support different businesses. These are use cases, not a list of past clients.</p></div><div className={styles.industryGrid}>{industries.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section id="process" className={`${styles.process} ${styles.container} ${editorial.process}`} aria-labelledby="process-heading"><a href="/process/">See Our Process</a><div className={styles.sectionHeading}><div><p className={styles.eyebrow}><span className={styles.sectionLine} />HOW WE WORK</p><h2 id="process-heading">Our Website Development<br />&amp; Digital Marketing Process</h2></div><p>A shared direction, clear checkpoints and useful evidence. We agree which steps and ongoing services belong in your project.</p></div><ol className={styles.timeline}>{processSteps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></section>
      <section id="service-areas" className={styles.areaSection} aria-labelledby="areas-heading"><div className={`${styles.container} ${styles.areaLayout}`}><div><p className={styles.eyebrow}><span className={styles.sectionLine} />LOCAL KNOWLEDGE. CONNECTED THINKING.</p><h2 id="areas-heading">Based in Noida.<br /><span>Serving your business.</span></h2><p>Our physical office is in Sector 142, Noida. We provide website development, SEO and digital marketing services across Greater Noida and the surrounding areas below. These are service areas, not separate office locations.</p><a className={styles.textButton} href="#contact">Talk to your local digital team <ArrowUpRight size={17} aria-hidden="true" /></a></div><ul className={styles.areaList}>{serviceAreas.map(area => <li key={area}><MapPin size={13} aria-hidden="true" />{area}</li>)}</ul></div></section>
      <section id="faq" className={`${styles.faq} ${styles.container}`} aria-labelledby="faq-heading"><div><p className={styles.eyebrow}><span className={styles.sectionLine} />LET&apos;S CLEAR THINGS UP</p><h2 id="faq-heading">Website &amp; Digital<br /><span>Marketing FAQs</span></h2><p>Useful answers before you choose your next digital partner.<br /><a {...chat}>Ask us about your project <ArrowUpRight size={15} aria-hidden="true" /></a></p></div><div className={styles.faqItems}>{faqs.map(([question, answer], index) => <details id={`faq-${index + 1}`} key={question}><summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>
      <section id="consultation" className={`${styles.consultation} ${styles.container} ${editorial.consultation}`} aria-labelledby="consultation-heading"><div className={styles.consultationCopy}><p className={styles.eyebrow}><span className={styles.sectionLine} />START WITH A USEFUL CONVERSATION</p><h2 id="consultation-heading">Get Your Free<br /><span>Consultation</span></h2><p>Tell us what you want to improve. The form prepares a WhatsApp draft for you to review and send. We can then discuss your goals and the scope of work.</p><p>Prefer a direct conversation? <a href={agencyPhoneHref}>Call {agencyPhoneDisplay}</a> or <a {...chat}>chat on WhatsApp</a>.</p><a className={styles.textButton} href="#contact">Contact details and office directions <ArrowUpRight size={17} aria-hidden="true" /></a></div><EnquiryForm /></section>
      <section id="contact" className={styles.contact} aria-labelledby="contact-heading"><div className={styles.container}>
        <div className={styles.contactHeading}><div><p className={styles.eyebrow}><span className={styles.statusDot} />YOUR NEXT CHAPTER STARTS HERE</p><h2 id="contact-heading">Ready to Grow<br /><span>Your Business Online?</span></h2><p>Partner with Websynk for website development, SEO and digital marketing solutions in Greater Noida.<br />Start with a free consultation and a clear conversation about your requirements.</p></div><a className={styles.contactCircle} href="#consultation" aria-label="Get your free consultation"><ArrowUpRight size={73} strokeWidth={1.3} aria-hidden="true" /><span>LET&apos;S TALK</span></a></div>
        <div className={styles.contactDetails}>
          <div className={styles.contactDetail}><span className={styles.contactIcon}><Phone size={20} aria-hidden="true" /></span><div><span>GIVE US A CALL</span><a className={styles.contactPhone} href={agencyPhoneHref}>{agencyPhoneDisplay}</a><p>Good conversations start with hello.</p></div></div>
          <div className={styles.contactDetail}><span className={styles.contactIcon}><MapPin size={21} aria-hidden="true" /></span><div><span>FIND US IN NOIDA</span><address>{agencyAddress}</address><a className={styles.directions} href={agencyMapsUrl} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={14} aria-hidden="true" /></a></div></div>
          <a className={styles.contactChat} {...chat}><MessageCircle size={25} strokeWidth={1.5} aria-hidden="true" /><span>Start with a simple hello.<strong>Chat on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></strong></span></a>
        </div>
      </div></section>
    </main>
    <footer className={styles.footer}><div className={styles.container}>
      <div className={styles.footerMain}><a className={styles.brand} href="#main-content" aria-label={`${agencyName} home`}>{brand}</a><p>Thoughtful technology. Distinctive design.<br />Your digital partner in Noida and Greater Noida.</p><nav aria-label="Footer navigation"><a href="#about">Company</a><a href="#contact">Contact</a><a href="#service-areas">Service areas</a><a href={agencyPhoneHref}>Call us <ArrowUpRight size={14} aria-hidden="true" /></a></nav></div>
      <address className={styles.footerAddress}>{agencyName} · {agencyAddress} · <a href={agencyPhoneHref}>{agencyPhoneDisplay}</a>{!agencyEmail.startsWith('[') && <> · <a href={`mailto:${agencyEmail}`}>{agencyEmail}</a></>}</address>
      <div className={styles.policies}><details id="privacy-policy"><summary>Privacy policy</summary><div><p>This form prepares a WhatsApp draft in your browser. Your details go to WhatsApp when you open the draft. Review and send it there to contact us. Please leave sensitive personal information out of your enquiry.</p><p>Google Tag Manager may load analytics or advertising tags. The form keeps your contact details and project information out of the data layer. The host may process operational logs.</p></div></details><details id="terms-and-conditions"><summary>Project terms</summary><div><p>A consultation does not create a paid project. Scope, fees, payments, milestones, approvals, ownership and maintenance are agreed separately in writing.</p><p>Advertising spend and third-party fees are separate unless included in the proposal. Rankings, leads, sales and revenue are never guaranteed.</p></div></details></div><div className={styles.footerBottom}><span>© {agencyName}. All rights reserved.</span><a href="#privacy-policy">Privacy policy</a><a href="#terms-and-conditions">Project terms</a></div>
    </div></footer>
    <ContactActions whatsappUrl={whatsappUrl} />
  </div>;
}
