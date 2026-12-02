'use client';
import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
export function track(event:string, details:Record<string,string>={}) { const win=window as Window & {dataLayer?:Record<string,string>[]}; win.dataLayer=win.dataLayer||[]; win.dataLayer.push({event,...details}); }
export default function TrackingLink({
  eventName, children, onClick, href, internal=false, ...props
}:AnchorHTMLAttributes<HTMLAnchorElement>&{eventName:string;internal?:boolean}) {
  const handleClick:NonNullable<AnchorHTMLAttributes<HTMLAnchorElement>['onClick']> = event=>{
    track(eventName);
    onClick?.(event);
  };
  return internal && href
    ? <Link {...props} href={href} onClick={handleClick}>{children}</Link>
    : <a {...props} href={href} onClick={handleClick}>{children}</a>;
}
