import { Outlet } from 'react-router-dom'
import AssistantDock from '@/components/assistant/AssistantDock'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import ScrollToTop from '@/components/layout/ScrollToTop'

/**
 * The frame around every page: navbar on top, footer at the bottom,
 * AI/Support buttons in the corner. The current page renders in <Outlet />.
 */
export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen pt-20">
        <Outlet />
      </main>
      <Footer />
      <AssistantDock />
    </>
  )
}
