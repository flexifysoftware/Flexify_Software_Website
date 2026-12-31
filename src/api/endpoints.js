// Every backend URL path in one place.
// Your backend must provide these routes (full details in API_DOCUMENTATION.md).

export const ENDPOINTS = {
  contact: '/contact', //                    POST  project inquiry from the Contact page
  chat: '/chat', //                          POST  AI Assist message

  jobs: '/careers/jobs', //                  GET   open positions
  applications: '/careers/applications', //  POST  job / general application (multipart, with résumé)

  insights: '/insights', //                  GET   articles list
  insight: (slug) => `/insights/${slug}`, // GET   one article

  portfolio: '/portfolio', //                GET   portfolio projects
}
