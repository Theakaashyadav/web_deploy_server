import Link from 'next/link';
import { siteUrl } from '../lib/seo';
import { serializeSchema } from '../lib/seo';
export default function Breadcrumbs({items}:{items:{name:string;href:string}[]}) { const all=[{name:'Home',href:'/'},...items]; const schema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:all.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:siteUrl+item.href}))}; return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeSchema(schema)}}/><nav aria-label="Breadcrumbs">{all.map((item,index)=><span key={item.href}>{index?' / ':''}<Link href={item.href}>{item.name}</Link></span>)}</nav></>; }
