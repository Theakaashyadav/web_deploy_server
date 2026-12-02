import Link from 'next/link';
export default function NotFound() {
  return <main style={{maxWidth:720,margin:'100px auto',padding:24,lineHeight:1.8}}><p>WEBSYNK TECHNOLOGIES</p><h1>This page could not be found.</h1><p>The address may have changed or the page may no longer exist.</p><p><Link href="/">Home</Link> · <Link href="/services/">Services</Link> · <Link href="/blog/">Blog</Link> · <Link href="/contact/">Contact us</Link></p></main>;
}
