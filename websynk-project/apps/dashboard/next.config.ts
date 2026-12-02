import type { NextConfig } from 'next';
import { serviceRoutes } from './lib/service-routes';
const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  distDir: process.env.WEBSYNK_NEXT_DIST_DIR || '.next',
  output: 'standalone',
  trailingSlash: true,
  async redirects() {
    const preferredHost=[{type:'host' as const,value:'www.websynk.in'}];
    const productionHttp=[
      {type:'host' as const,value:'websynk.in'},
      {type:'header' as const,key:'x-forwarded-proto',value:'http'},
    ];
    return [
      {source:'/:path*.:extension',has:productionHttp,destination:'https://websynk.in/:path*.:extension',permanent:true},
      {source:'/:path*',has:productionHttp,destination:'https://websynk.in/:path*/',permanent:true},
      {source:'/:path*.:extension',has:preferredHost,destination:'https://websynk.in/:path*.:extension',permanent:true},
      {source:'/:path*',has:preferredHost,destination:'https://websynk.in/:path*/',permanent:true},
      ...[
        ['/privacy-policy/', '/#privacy-policy'],
        ['/terms-and-conditions/', '/#terms-and-conditions'],
        ['/portfolio/:path*', '/about/'],
        ['/blog/:path*', '/services/'],
        ['/google-ads-management-noida/', '/services/google-ads/'],
        ['/meta-ads-agency-noida/', '/services/meta-ads/'],
        ['/services/seo-services/', '/services/seo-content/'],
        ['/pricing/', '/contact/#consultation'],
        ...serviceRoutes.map(service => [`/${service.legacy}/`, `/services/${service.slug}/`]),
      ].map(([source, destination]) => ({source,destination,permanent:true})),
    ];
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
    ] }, { source: '/:path(admin|login|api)/:rest*', headers: [{key:'X-Robots-Tag',value:'noindex, nofollow'}] }];
  }
};
export default nextConfig;
