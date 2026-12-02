'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AgencyNavLink({href,children}:{href:string;children:React.ReactNode}) {
  const path = usePathname().replace(/\/$/, '') + '/';
  const active = path === href || ((href === '/services/' || href === '/industries/') && path.startsWith(href));
  return <Link href={href} aria-current={active ? (path===href ? 'page' : 'true') : undefined}>{children}</Link>;
}
