import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { agencyName, whatsappUrl } from '../lib/agency';
import AgencyNavigationItems from './AgencyNavigationItems';
import MobileNavigation from './MobileNavigation';
import TrackingLink from './TrackingLink';
import styles from './AgencyHeader.module.css';

export default function AgencyHeader() {
  return <div className={styles.shell} data-shared-header>
    <a className={styles.skipLink} href="#main-content">Skip to content</a>
    <header className={styles.header} data-agency-header>
      <div className={styles.headerInner}>
        <Link className={styles.brand} href="/" aria-label={`${agencyName} home`}><Image className={styles.siteLogo} src="/logo.svg" width={240} height={64} alt="" priority /></Link>
        <nav className={styles.desktopNav} aria-label="Main navigation"><AgencyNavigationItems /></nav>
        <div className={styles.headerActions}>
          <TrackingLink internal className={styles.headerContact} eventName="cta_click" href={"/contact/#consultation"}>Get a Proposal <ArrowUpRight size={17} aria-hidden="true" /></TrackingLink>
          <MobileNavigation whatsappUrl={whatsappUrl} />
        </div>
      </div>
    </header>
  </div>;
}
