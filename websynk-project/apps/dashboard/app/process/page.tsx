import Link from 'next/link';
import StandardPage from '../../components/StandardPage';
import styles from '../../components/ContentPage.module.css';
import {pageMetadata} from '../../lib/seo';

export const metadata = pageMetadata({title:'Our Process | Websynk',description:'See how a Websynk project moves from consultation and research to launch and ongoing improvement, and what we need from you at each stage.',path:'/process/'});
const outcomes = ['A brief with agreed priorities','A proposal and agreed scope','Approved designs and a review build','A checked page and redirect list','Written sign-off on key journeys','A verified live release and handover','An agreed next review or support plan'];
const items = [
  [
    "Consultation",
    "Share your priorities, audience and current website or campaign."
  ],
  [
    "Research",
    "Review the proposed scope, audience and success measures."
  ],
  [
    "Design and development",
    "Provide brand assets and approve layouts and content at agreed review points."
  ],
  [
    "SEO setup",
    "Review page topics, metadata and important existing URLs."
  ],
  [
    "Testing",
    "Check key customer journeys and sign off on the agreed acceptance criteria."
  ],
  [
    "Launch",
    "Confirm launch timing and provide the necessary hosting or account access."
  ],
  [
    "Ongoing improvement",
    "Review observations and agree which improvements or maintenance tasks to prioritise."
  ]
] as const;

export default function Page(){
  return <StandardPage path="/process/" aside={<><h2>Before launch</h2><p>We agree what you will review and approve. Keep one consolidated feedback list and name a person who can sign off.</p></>} action={{href:"/contact/#consultation",label:"Discuss Your Project"}} title="Our Process" description="See how a Websynk project moves from consultation and research to launch and ongoing improvement, and what we need from you at each stage.">
    <ol className={styles.routeTimeline}>
      {items.map(([title, text], index)=><li key={title}>
        <h2>{title}</h2><p><strong>Your input:</strong> {text}</p><p><strong>Checkpoint:</strong> {outcomes[index]}.</p>
      </li>)}
    </ol>
    <section className={styles.cta}><h2>Discuss your project</h2><Link href="/contact/#consultation">Request a free consultation</Link></section>
  </StandardPage>;
}
