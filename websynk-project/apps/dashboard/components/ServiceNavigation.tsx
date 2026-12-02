'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';
import IndustryIcon from './IndustryIcon';
import AgencyNavLink from './AgencyNavLink';
import {industries,industryPath,serviceCatalogue} from '../lib/catalogue';

type Menu = 'Services'|'Industries';
const categories = [...new Set(serviceCatalogue.map(group=>group.category))];
const desktopHover = '(min-width: 961px) and (any-hover: hover) and (any-pointer: fine)';
const menuOpened = 'websynk-menu-open';

export default function ServiceNavigation({label='Services'}:{label?:Menu}) {
  const pathname=usePathname();
  const [expanded,setExpanded] = useState(false);
  const [category,setCategory] = useState<(typeof categories)[number]>(categories[0]);
  const menu=useRef<HTMLDetailsElement>(null);
  const closeTimer=useRef<ReturnType<typeof setTimeout> | null>(null);
  const route='/'+label.toLowerCase()+'/';
  const cancelClose=()=>{
    if(closeTimer.current!==null) clearTimeout(closeTimer.current);
    closeTimer.current=null;
  };
  const close=()=>{
    cancelClose();
    if(menu.current) menu.current.open=false;
  };
  useEffect(()=>{
    const dismiss=(event:PointerEvent)=>{
      if(menu.current && event.target instanceof Node && !menu.current.contains(event.target)) close();
    };
    const opened=(event:Event)=>{if(menu.current && event.target!==menu.current) close();};
    const escape=(event:KeyboardEvent)=>{
      if(event.key!=='Escape' || !menu.current?.open) return;
      event.stopPropagation();
      close();
      menu.current.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown',dismiss);
    document.addEventListener(menuOpened,opened);
    document.addEventListener('keydown',escape);
    return ()=>{
      cancelClose();
      document.removeEventListener('pointerdown',dismiss);
      document.removeEventListener(menuOpened,opened);
      document.removeEventListener('keydown',escape);
    };
  },[]);
  useEffect(()=>{close();},[pathname]);
  const canHover=(event:ReactPointerEvent)=>event.pointerType==='mouse' && window.matchMedia(desktopHover).matches;
  return <div data-service-nav
    onPointerEnter={event=>{
      if(!canHover(event)) return;
      cancelClose();
      if(menu.current && !menu.current.open){
        menu.current.open=true;
        menu.current.dispatchEvent(new Event(menuOpened,{bubbles:true}));
      }
    }}
    onPointerLeave={event=>{
      if(!canHover(event) || !menu.current?.open) return;
      cancelClose();
      closeTimer.current=setTimeout(close,180);
    }}>
    <AgencyNavLink href={route}>{label}</AgencyNavLink>
    <details data-service-picker ref={menu} onToggle={event=>{
      setExpanded(event.currentTarget.open);
      if(event.currentTarget.open) event.currentTarget.dispatchEvent(new Event(menuOpened,{bubbles:true}));
      else cancelClose();
    }}>
      <summary aria-label={`Toggle ${label.toLowerCase()} menu`} aria-expanded={expanded}/>
      <div data-catalogue-panel={label.toLowerCase()}>
        {label==='Services' && <div data-services-layout>
          <div data-category-selector>{categories.map(value=><button type="button" key={value} aria-pressed={category===value} onClick={()=>setCategory(value)}>{value}</button>)}</div>
          <div data-catalogue-directory>{serviceCatalogue.filter(group=>group.category===category).map(group=><section key={group.group}><strong>{group.group}</strong><ul>{group.items.map(item=><li key={item.slug}><Link onClick={close} href={item.href}>{item.label}</Link></li>)}</ul></section>)}</div>
        </div>}
        {label==='Industries' && <ul data-industry-directory>{industries.map(item=><li key={item.slug}><Link onClick={close} href={industryPath(item.slug)}><IndustryIcon slug={item.slug} size={14}/>{item.label}</Link></li>)}</ul>}
        <div data-service-footer><Link href={route} onClick={close}>View All {label} <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
      </div>
    </details>
  </div>;
}
