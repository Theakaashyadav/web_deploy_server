'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import AgencyNavigationItems from './AgencyNavigationItems';
import styles from './AgencyHeader.module.css';

export default function MobileNavigation({ whatsappUrl }: { whatsappUrl: string | null }) {
  const pathname=usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [expanded,setExpanded]=useState(false);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    };
    const dismiss = (event:PointerEvent) => {
      if(menu.current && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open=false;
    };
    document.addEventListener('pointerdown', dismiss);
    window.addEventListener('keydown', escape);
    return () => { window.removeEventListener('keydown', escape); document.removeEventListener('pointerdown', dismiss); };
  }, []);
  useEffect(()=>{
    if(menu.current) menu.current.open=false;
  },[pathname]);
  const close = () => { if (menu.current) menu.current.open = false; };
  return <details className={styles.mobileMenu} ref={menu} onToggle={event=>setExpanded(event.currentTarget.open)}>
    <summary aria-label="Open navigation" aria-expanded={expanded} aria-controls="agency-mobile-navigation"><Menu size={22} aria-hidden="true" /></summary>
    <nav id="agency-mobile-navigation" className={styles.mobileNav} aria-label="Mobile navigation" onClick={event => { if (event.target instanceof Element && event.target.closest("a")) close(); }}>
      <Link className={styles.mobileProposal} href="/contact/#consultation">Get a Proposal <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <AgencyNavigationItems />
      <a href={whatsappUrl || '/#contact'} target={whatsappUrl ? '_blank' : undefined} rel={whatsappUrl ? 'noopener noreferrer' : undefined}>Chat on WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
    </nav>
  </details>;
}
