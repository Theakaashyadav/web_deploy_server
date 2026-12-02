import Image from 'next/image';
import Link from 'next/link';
import SiteShell from './SiteShell';
import Breadcrumbs from './Breadcrumbs';
import styles from './ContentPage.module.css';

export default function StandardPage({title,description,path,children,visual,action,aside,parents=[]}:{title:string;description:string;path?:string;children:React.ReactNode;visual?:{file:string;alt:string};action?:{href:string;label:string};aside?:React.ReactNode;parents?:{name:string;href:string}[]}) {
  return <SiteShell>
    <header className={styles.hero}><div className={styles.wrap}>
      <div className={styles.crumbs}><Breadcrumbs items={[...parents,{name:title,href:path ?? '#'}]}/></div>
      <div className={visual || aside ? styles.editorialSplit : undefined}>
        <div><h1>{title}</h1><p>{description}</p>{action&&<Link className={styles.heroAction} href={action.href}>{action.label}</Link>}</div>
        {aside&&<aside className={styles.heroAside}>{aside}</aside>}{visual&&<Image className={styles.heroImage} src={`/images/${visual.file}.webp`} width={640} height={420} sizes="(max-width:700px) 92vw, 45vw" alt={visual.alt} preload />}
      </div>
    </div></header>
    <div className={`${styles.content} ${styles.wrap}`}>{children}</div>
  </SiteShell>;
}
