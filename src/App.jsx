import { Route, Routes } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import AboutPage from '@/pages/about/AboutPage'
import CareersPage from '@/pages/careers/CareersPage'
import ContactPage from '@/pages/contact/ContactPage'
import HomePage from '@/pages/home/HomePage'
import IndustriesPage from '@/pages/industries/IndustriesPage'
import InsightsPage from '@/pages/insights/InsightsPage'
import NotFoundPage from '@/pages/not-found/NotFoundPage'
import PortfolioPage from '@/pages/portfolio/PortfolioPage'
import ServiceDetailPage from '@/pages/services/ServiceDetailPage'
import ServicesPage from '@/pages/services/ServicesPage'
import TechnologyPartnershipsPage from '@/pages/services/TechnologyPartnershipsPage'
import TechnologiesPage from '@/pages/technologies/TechnologiesPage'

/**
 * All pages of the website.
 * To add a page: create it in src/pages/, add a <Route> here,
 * and add its address to ROUTES in src/data/navigation.js.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/technology-partnerships" element={<TechnologyPartnershipsPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="technologies" element={<TechnologiesPage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="portfolio" element={<PortfolioPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
