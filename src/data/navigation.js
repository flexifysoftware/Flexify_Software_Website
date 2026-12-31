// Every page address (URL) of the website lives here.
// Use ROUTES.about instead of typing '/about' so links never break.

export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  service: (slug) => `/services/${slug}`,
  technologies: '/technologies',
  industries: '/industries',
  portfolio: '/portfolio',
  insights: '/insights',
  careers: '/careers',
  contact: '/contact',
  // Contact page with a service already selected in the form: ROUTES.contactAbout('AI Engineering')
  contactAbout: (serviceTitle) => `/contact?service=${encodeURIComponent(serviceTitle)}`,
}

// Main menu (desktop navbar + mobile drawer). `hasServicesMenu` shows the services dropdown.
export const mainNav = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: ROUTES.about },
  { label: 'Services', to: ROUTES.services, hasServicesMenu: true },
  { label: 'Technologies', to: ROUTES.technologies },
  { label: 'Industries', to: ROUTES.industries },
  { label: 'Portfolio', to: ROUTES.portfolio },
  { label: 'Insights', to: ROUTES.insights },
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Contact', to: ROUTES.contact },
]

export const footerQuickLinks = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: ROUTES.about },
  { label: 'Technologies', to: ROUTES.technologies },
  { label: 'Portfolio', to: ROUTES.portfolio },
  { label: 'Careers', to: ROUTES.careers },
]
