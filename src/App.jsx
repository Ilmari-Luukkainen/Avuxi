import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Notices from './components/Notices.jsx'
import Faq from './components/Faq.jsx'
import QuoteCta from './components/QuoteCta.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import QuoteFormDialog from './components/QuoteFormDialog.jsx'
import NoticeDialog from './components/NoticeDialog.jsx'
import PrivacyDialog from './components/PrivacyDialog.jsx'

function App() {
  const [quoteFormOpen, setQuoteFormOpen] = useState(false)
  const [noticeDialog, setNoticeDialog] = useState(null)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const openNotice = (type = null) => {
    setNoticeDialog({ type })
  }

  return (
    <>
      <a className="skip-link" href="#sisalto">
        Siirry sisältöön
      </a>
      <Navbar onOpenQuoteForm={() => setQuoteFormOpen(true)} />
      <main id="sisalto" tabIndex={-1}>
        <Hero onOpenQuoteForm={() => setQuoteFormOpen(true)} />
        <About />
        <Services />
        <Notices onOpenNotice={openNotice} />
        <Faq />
        <QuoteCta onOpenQuoteForm={() => setQuoteFormOpen(true)} />
        <Contact />
      </main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <BackToTop />
      {quoteFormOpen && (
        <QuoteFormDialog onClose={() => setQuoteFormOpen(false)} />
      )}
      {noticeDialog && (
        <NoticeDialog
          initialType={noticeDialog.type}
          onClose={() => setNoticeDialog(null)}
        />
      )}
      {privacyOpen && <PrivacyDialog onClose={() => setPrivacyOpen(false)} />}
    </>
  )
}

export default App
