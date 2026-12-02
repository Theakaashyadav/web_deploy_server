import {industries,industryPath,serviceCatalogue} from './catalogue';
import {specialistBriefs} from './specialist-briefs';

export const serviceRoutes = [
  { slug: 'website-development', legacy: 'website-development-company-greater-noida', label: 'Website Development', image: 'website-development' },
  { slug: 'digital-marketing', legacy: 'digital-marketing-agency-greater-noida', label: 'Digital Marketing', image: 'digital-marketing' },
  { slug: 'seo-content', legacy: 'seo-services-greater-noida', label: 'SEO & Content', image: 'seo-content' },
  { slug: 'app-development', legacy: 'app-development-noida', label: 'App Development', image: 'app-development' },
  { slug: 'ecommerce-development', legacy: 'ecommerce-website-development-noida', label: 'E-commerce Development', image: 'ecommerce-solutions' },
  { slug: 'brand-design', legacy: 'branding-ui-ux-design-noida', label: 'Brand & Design', image: 'brand-design' },
  { slug: 'website-maintenance', legacy: 'website-maintenance-services', label: 'Website Maintenance', image: 'website-maintenance' },
] as const;

export const enquiryServices = {"website-development":"Website development","digital-marketing":"Digital marketing","seo-content":"SEO and local search","app-development":"App development","ecommerce-development":"E-commerce development","brand-design":"Branding and UI/UX design","website-maintenance":"Website maintenance"} as const;

export const specialistRoutes = serviceCatalogue.flatMap(group=>group.items.map(item=>({
  ...item,
  category:group.category,
  group:group.group,
  title:`${item.label} | Websynk Technologies`,
  description:`${specialistBriefs[item.slug]?.intent ?? item.label}. Discuss requirements, measurement and a custom scope with Websynk Technologies.`,
  cta:`Discuss ${item.label}`,
  brief:specialistBriefs[item.slug],
}))).filter(item=>!serviceRoutes.some(service=>service.slug===item.slug));

export const publicPaths = [
  '/', '/services/', '/about/', '/industries/', '/process/', '/contact/',
  ...serviceRoutes.map(service => `/services/${service.slug}/`),
  ...specialistRoutes.map(service=>service.href),
  ...industries.map(industry=>industryPath(industry.slug)),
];
export const indexablePaths = publicPaths.filter(path=>!specialistRoutes.some(item=>item.href===path&&item.enquire));
