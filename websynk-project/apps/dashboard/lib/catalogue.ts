export const industries = [
  {
    "label": "E-commerce",
    "slug": "e-commerce",
    "example": "Organise a catalogue so shoppers can compare products and complete checkout.",
    "service": "ecommerce-development"
  },
  {
    "label": "Healthcare",
    "slug": "healthcare",
    "example": "Explain clinic services and help patients request appointments.",
    "service": "website-development"
  },
  {
    "label": "Education & E-learning",
    "slug": "education-e-learning",
    "example": "Guide applicants from course comparison to admissions enquiries.",
    "service": "website-development"
  },
  {
    "label": "Travel & Tourism",
    "slug": "travel-tourism",
    "example": "Show itinerary details, departure options and booking enquiries.",
    "service": "website-development"
  },
  {
    "label": "Accounting & Finance",
    "slug": "accounting-finance",
    "example": "Explain scope and help prospects book an introductory consultation.",
    "service": "website-development"
  },
  {
    "label": "Real Estate",
    "slug": "real-estate",
    "example": "Turn floor plans, location details and availability into site-visit enquiries.",
    "service": "website-development"
  },
  {
    "label": "IT & Technology",
    "slug": "it-technology",
    "example": "Explain technical capabilities and route prospects to a relevant demo.",
    "service": "brand-design"
  },
  {
    "label": "Automotive",
    "slug": "automotive",
    "example": "Help customers compare vehicle options and request a test drive.",
    "service": "website-development"
  },
  {
    "label": "B2B",
    "slug": "b2b",
    "example": "Qualify sales enquiries with a form that captures purchasing requirements.",
    "service": "digital-marketing"
  },
  {
    "label": "Plumbing",
    "slug": "plumbing",
    "example": "Show coverage areas and make urgent call-outs easy to request.",
    "service": "seo-content"
  },
  {
    "label": "Movers & Packers",
    "slug": "movers-packers",
    "example": "Collect move dates, destinations and inventory details for quote requests.",
    "service": "website-development"
  },
  {
    "label": "Dental",
    "slug": "dental",
    "example": "Explain treatments and give patients an easy appointment path.",
    "service": "website-development"
  },
  {
    "label": "Law Firms",
    "slug": "law-firms",
    "example": "Separate practice areas and route prospective clients to intake.",
    "service": "website-development"
  },
  {
    "label": "Manufacturing",
    "slug": "manufacturing",
    "example": "Make technical specifications searchable and collect catalogue quote enquiries.",
    "service": "website-development"
  },
  {
    "label": "Pharmaceutical",
    "slug": "pharmaceutical",
    "example": "Organise approved product information and distributor enquiries.",
    "service": "website-maintenance"
  },
  {
    "label": "Hotels & Restaurants",
    "slug": "hotels-restaurants",
    "example": "Show rooms or menus and route guests to reservations.",
    "service": "website-development"
  },
  {
    "label": "Cleaning Businesses",
    "slug": "cleaning-businesses",
    "example": "Explain cleaning plans and collect property details for estimates.",
    "service": "seo-content"
  },
  {
    "label": "Fitness",
    "slug": "fitness",
    "example": "Show class schedules and let visitors enquire about trial sessions.",
    "service": "app-development"
  },
  {
    "label": "Retail",
    "slug": "retail",
    "example": "Show categories and inventory choices before purchase or pickup enquiries.",
    "service": "ecommerce-development"
  },
  {
    "label": "Construction",
    "slug": "construction",
    "example": "Present capabilities and collect project briefs for follow-up.",
    "service": "brand-design"
  },
  {
    "label": "SaaS",
    "slug": "saas",
    "example": "Help prospects compare features and request a product demo.",
    "service": "digital-marketing"
  }
] as const;

export function industryPath(slug:string) {
  const canonical = slug==='e-commerce' ? 'ecommerce' : slug==='education-e-learning' ? 'education-elearning' : slug;
  return `/industries/${canonical}/`;
}

export const packages = [
  {
    "label": "Digital Marketing",
    "slug": "digital-marketing",
    "group": "Marketing",
    "audience": "Teams planning several channels",
    "scope": "Channel review and measurement plan",
    "factors": "Number of channels and landing pages"
  },
  {
    "label": "SEO",
    "slug": "seo",
    "group": "Marketing",
    "audience": "Sites with search visibility issues",
    "scope": "Technical audit and content priorities",
    "factors": "Site size and implementation scope"
  },
  {
    "label": "Local SEO",
    "slug": "local-seo",
    "group": "Marketing",
    "audience": "Businesses serving local customers",
    "scope": "Location pages and business information review",
    "factors": "Number of locations and service areas"
  },
  {
    "label": "Small Business SEO",
    "slug": "small-business-seo",
    "group": "Marketing",
    "audience": "Small sites starting with a narrow scope",
    "scope": "Review of priority pages and a short action plan",
    "factors": "Number of priority pages"
  },
  {
    "label": "App Development",
    "slug": "app-development",
    "group": "Development",
    "audience": "Businesses planning a mobile product",
    "scope": "User flows, prototype and agreed build",
    "factors": "Platforms, screens and integrations"
  },
  {
    "label": "AEO & GEO",
    "slug": "aeo-geo",
    "group": "Marketing",
    "audience": "Teams exploring answer engine optimisation and generative engine optimisation",
    "scope": "Review content for clear answers and source context, subject to scope confirmation",
    "factors": "Topics, platforms and baseline content"
  },
  {
    "label": "Software Development",
    "slug": "software-development",
    "group": "Development",
    "audience": "Teams evaluating a custom workflow",
    "scope": "Discuss requirements and feasibility before confirming delivery scope",
    "factors": "Integrations, permissions and workflows"
  },
  {
    "label": "Website Maintenance",
    "slug": "website-maintenance",
    "group": "Ongoing support",
    "audience": "Teams with a live site",
    "scope": "Update checks, backups and agreed support",
    "factors": "Stack, update frequency and response expectations"
  },
  {
    "label": "PPC",
    "slug": "ppc",
    "group": "Marketing",
    "audience": "Advertisers buying paid clicks",
    "scope": "Campaign setup and conversion measurement",
    "factors": "Channels, creative and ad spend"
  },
  {
    "label": "Web Development",
    "slug": "web-development",
    "group": "Development",
    "audience": "Teams building or redesigning a website",
    "scope": "Responsive templates, content structure and launch checks",
    "factors": "Templates, content and integrations"
  },
  {
    "label": "SMO",
    "slug": "smo",
    "group": "Marketing",
    "audience": "Businesses refining existing social profiles",
    "scope": "Social media optimisation through profile, link and content presentation review",
    "factors": "Profiles and content assets"
  },
  {
    "label": "Social Media Marketing",
    "slug": "social-media-marketing",
    "group": "Marketing",
    "audience": "Teams planning an active publishing programme",
    "scope": "Content planning, creative scope and reporting",
    "factors": "Publishing frequency and channels"
  },
  {
    "label": "E-commerce SEO",
    "slug": "e-commerce-seo",
    "group": "Marketing",
    "audience": "Stores looking to improve product discovery",
    "scope": "Discuss catalogue indexing and category optimisation, subject to confirmation",
    "factors": "Catalogue size and platform"
  },
  {
    "label": "E-commerce PPC",
    "slug": "e-commerce-ppc",
    "group": "Marketing",
    "audience": "Stores exploring paid acquisition",
    "scope": "Discuss campaign structure, tracking and product data needs, subject to confirmation",
    "factors": "Catalogue, targeting and spend"
  },
  {
    "label": "AI Development",
    "slug": "ai-development",
    "group": "Development",
    "audience": "Teams exploring an AI use case",
    "scope": "Discuss feasibility, data and constraints before confirming availability",
    "factors": "Data quality, integrations and evaluation requirements"
  }
] as const;

const catalogueSource = [
  {
    "category": "Digital Marketing",
    "group": "Search Engine Optimisation",
    "items": [
      {
        "label": "Local SEO",
        "slug": "local-seo",
        "href": "/services/seo-content/#local-seo",
        "enquire": false
      },
      {
        "label": "Google Penalty Recovery",
        "slug": "google-penalty-recovery",
        "href": "/services/seo-content/#google-penalty-recovery",
        "enquire": true
      },
      {
        "label": "International SEO",
        "slug": "international-seo",
        "href": "/services/seo-content/#international-seo",
        "enquire": true
      },
      {
        "label": "Enterprise SEO",
        "slug": "enterprise-seo",
        "href": "/services/seo-content/#enterprise-seo",
        "enquire": true
      },
      {
        "label": "On-Page SEO",
        "slug": "on-page-seo",
        "href": "/services/seo-content/#on-page-seo",
        "enquire": false
      },
      {
        "label": "Technical SEO",
        "slug": "technical-seo",
        "href": "/services/seo-content/#technical-seo",
        "enquire": false
      },
      {
        "label": "National SEO",
        "slug": "national-seo",
        "href": "/services/seo-content/#national-seo",
        "enquire": true
      },
      {
        "label": "Mobile SEO",
        "slug": "mobile-seo",
        "href": "/services/seo-content/#mobile-seo",
        "enquire": false
      }
    ]
  },
  {
    "category": "Digital Marketing",
    "group": "Digital Advertising and Social",
    "items": [
      {
        "label": "PPC",
        "slug": "ppc",
        "href": "/services/digital-marketing/#ppc",
        "enquire": false
      },
      {
        "label": "Google Ads",
        "slug": "google-ads",
        "href": "/services/digital-marketing/#google-ads",
        "enquire": false
      },
      {
        "label": "Meta Ads",
        "slug": "meta-ads",
        "href": "/services/digital-marketing/#meta-ads",
        "enquire": false
      },
      {
        "label": "Digital Marketing",
        "slug": "digital-marketing",
        "href": "/services/digital-marketing/#digital-marketing",
        "enquire": false
      },
      {
        "label": "Social Media Marketing",
        "slug": "social-media-marketing",
        "href": "/services/digital-marketing/#social-media-marketing",
        "enquire": false
      },
      {
        "label": "Content Marketing",
        "slug": "content-marketing",
        "href": "/services/digital-marketing/#content-marketing",
        "enquire": false
      },
      {
        "label": "Mobile App Marketing",
        "slug": "mobile-app-marketing",
        "href": "/services/digital-marketing/#mobile-app-marketing",
        "enquire": true
      },
      {
        "label": "Facebook Marketing",
        "slug": "facebook-marketing",
        "href": "/services/digital-marketing/#facebook-marketing",
        "enquire": false
      },
      {
        "label": "Instagram Marketing",
        "slug": "instagram-marketing",
        "href": "/services/digital-marketing/#instagram-marketing",
        "enquire": false
      },
      {
        "label": "ChatGPT Advertising",
        "slug": "chatgpt-advertising",
        "href": "/services/digital-marketing/#chatgpt-advertising",
        "enquire": true
      }
    ]
  },
  {
    "category": "Digital Marketing",
    "group": "AI Search Optimisation",
    "items": [
      {
        "label": "AI Marketing",
        "slug": "ai-marketing",
        "href": "/services/seo-content/#ai-marketing",
        "enquire": true
      },
      {
        "label": "AI SEO",
        "slug": "ai-seo",
        "href": "/services/seo-content/#ai-seo",
        "enquire": true
      },
      {
        "label": "ChatGPT SEO",
        "slug": "chatgpt-seo",
        "href": "/services/seo-content/#chatgpt-seo",
        "enquire": true
      },
      {
        "label": "Gemini SEO",
        "slug": "gemini-seo",
        "href": "/services/seo-content/#gemini-seo",
        "enquire": true
      },
      {
        "label": "Perplexity SEO",
        "slug": "perplexity-seo",
        "href": "/services/seo-content/#perplexity-seo",
        "enquire": true
      },
      {
        "label": "GEO",
        "slug": "geo",
        "href": "/services/seo-content/#geo",
        "enquire": true
      }
    ]
  },
  {
    "category": "Web Development",
    "group": "Build and support",
    "items": [
      {
        "label": "Website Development",
        "slug": "website-development",
        "href": "/services/website-development/",
        "enquire": false
      },
      {
        "label": "Brand & Design",
        "slug": "brand-design",
        "href": "/services/brand-design/",
        "enquire": false
      },
      {
        "label": "Website Maintenance",
        "slug": "website-maintenance",
        "href": "/services/website-maintenance/",
        "enquire": false
      }
    ]
  },
  {
    "category": "App Development",
    "group": "Mobile products",
    "items": [
      {
        "label": "App Development",
        "slug": "app-development",
        "href": "/services/app-development/",
        "enquire": false
      }
    ]
  },
  {
    "category": "E-commerce Solutions",
    "group": "Stores and acquisition",
    "items": [
      {
        "label": "E-commerce Development",
        "slug": "e-commerce-development",
        "href": "/services/ecommerce-development/",
        "enquire": false
      },
      {
        "label": "E-commerce SEO",
        "slug": "e-commerce-seo",
        "href": "/services/ecommerce-development/#e-commerce-seo",
        "enquire": true
      },
      {
        "label": "E-commerce PPC",
        "slug": "e-commerce-ppc",
        "href": "/services/ecommerce-development/#e-commerce-ppc",
        "enquire": true
      }
    ]
  },
  {
    "category": "White Label Outsourcing",
    "group": "Scope enquiry",
    "items": [
      {
        "label": "White Label Outsourcing",
        "slug": "white-label-outsourcing",
        "href": "/services/#white-label-outsourcing",
        "enquire": true
      }
    ]
  }
] as const;

export const serviceCatalogue = catalogueSource.map(group => ({
  ...group,
  items: (group.group === 'Search Engine Optimisation' ? [
    {label:'SEO & Content',slug:'seo-content',href:'/services/seo-content/',enquire:false},
    ...group.items,
  ] : group.items).map(item => {
    const slug = item.slug === 'e-commerce-development' ? 'ecommerce-development' : item.slug;
    return {...item, slug, legacyHref:item.href, href:`/services/${slug}/`};
  }),
}));

export const quoteHref = (label:string) => '/contact/?package='+encodeURIComponent(label)+'#consultation';
