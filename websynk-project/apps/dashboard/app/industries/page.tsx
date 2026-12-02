import IndustryIcon from '../../components/IndustryIcon';
import Link from 'next/link';
import StandardPage from '../../components/StandardPage';
import styles from '../../components/ContentPage.module.css';
import {pageMetadata} from '../../lib/seo';

export const metadata = pageMetadata({title:'Industries We Serve | Websynk',description:'Illustrative use cases showing how Websynk can design websites and digital journeys around different business needs.',path:'/industries/'});
import { industries, industryPath } from '../../lib/catalogue';

export default function Page(){
  return <StandardPage path="/industries/" visual={{file:"ecommerce-solutions",alt:"Illustrative online catalogue and checkout experience"}} action={{href:"#industry-directory",label:"Find your industry"}} title="Industries We Serve" description="Illustrative use cases showing how Websynk can design websites and digital journeys around different business needs.">
    <nav id="industry-directory" aria-label="Industry directory" className={styles.directory}>{industries.map(industry=><Link key={industry.slug} href={industryPath(industry.slug)}>{industry.label}</Link>)}</nav>
    <div className={styles.grid}>
      {industries.map(({label:title, example:text, service,slug})=><article className={styles.card} key={title} id={slug}>
        <IndustryIcon slug={slug}/><h2>{title}</h2><p><strong>Illustrative use case:</strong> {text}</p><Link href={`/services/${service}/`}>See the service for {title.toLowerCase()}</Link><p><Link href={industryPath(slug)}>Explore {title} website design</Link></p>
      </article>)}
    </div>
    <section className={styles.cta}><h2>Discuss your project</h2><Link href="/contact/#consultation">Request a free consultation</Link></section>
  </StandardPage>;
}
