import Link from 'next/link';
import { agencyAddress, agencyEmail, agencyName, agencyPhoneDisplay, agencyPhoneHref, whatsappUrl } from '../lib/agency';
import { serviceAreas } from '../lib/seo';
import { serviceRoutes } from '../lib/service-routes';
import ContactActions from './ContactActions';
import TrackingLink from './TrackingLink';
import styles from './SiteShell.module.css';

export default function SiteShell({children}:{children:React.ReactNode}) {
  return <div className={styles.page}>
    <main id="main-content" className={styles.main}>{children}</main>
    <footer className={styles.footer}><div><div className={styles.footerGrid}><section><h2>{agencyName}</h2><address>{agencyAddress}<br/><TrackingLink eventName="click_call" href={agencyPhoneHref}>{agencyPhoneDisplay}</TrackingLink>{!agencyEmail.startsWith('[') && <><br/><a className={styles.email} href={`mailto:${agencyEmail}`}>{agencyEmail}</a></>}</address></section><nav aria-label="Footer services"><h3>Services</h3>{serviceRoutes.map(s=><Link key={s.slug} href={`/services/${s.slug}/`}>{s.label}</Link>)}</nav><section><h3>Service areas</h3><p>{serviceAreas.join(' · ')}</p></section></div><div className={styles.bottom}><span>© {agencyName}. All rights reserved.</span><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms-and-conditions/">Terms and conditions</Link></div></div></footer>
    <ContactActions whatsappUrl={whatsappUrl} />
  </div>;
}
