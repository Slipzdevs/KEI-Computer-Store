import { ChevronRight, LockKeyhole, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { store } from '../config/store'
import { configuredInquiryLinks } from '../utils/productInquiry'

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.2v3.2H10V21h3.4Z" /></svg>
}

function TelegramIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m21.7 4.4-3.2 15.1c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L5.9 13.1 1 11.6c-1.1-.3-1.1-1.1.2-1.6L20.3 2.7c.9-.3 1.7.2 1.4 1.7Z" /></svg>
}

export function SiteFooter() {
  const socialLinks = configuredInquiryLinks('', {
    email: '',
    telegram: store.socialLinks.telegram,
    whatsapp: store.socialLinks.whatsapp,
    facebook: store.socialLinks.facebook,
  })
  const socialHref = new Map(socialLinks.map(({ label, href }) => [label, href]))
  const socialChannels = [
    { label: 'Facebook', inquiryLabel: 'Open Facebook', Icon: FacebookIcon },
    { label: 'Telegram', inquiryLabel: 'Open Telegram', Icon: TelegramIcon },
    { label: 'WhatsApp chat', inquiryLabel: 'Open WhatsApp', Icon: MessageCircle },
  ]

  return (
    <footer className="site-footer">
      <div className="page-wrap footer-main">
        <section className="footer-brand-column" aria-label={`${store.name} information`}>
          <Link className="brand footer-brand" to="/" aria-label={`${store.name} home`}>
            <span className="brand-mark" aria-hidden="true">{store.monogram}</span>
            <span>{store.name}</span>
          </Link>
          <p>Browse products and specifications, then contact or visit the store to confirm details.</p>
          <nav className="footer-social-links" aria-label="Social media">
            {socialChannels.map(({ label, inquiryLabel, Icon }) => {
              const href = socialHref.get(inquiryLabel)
              return href
                ? <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon /></a>
                : <span key={label} className="is-unconfigured" aria-label={`${label} link not configured`} title={`${label} link not configured`}><Icon /></span>
            })}
          </nav>
        </section>

        <nav className="footer-links-column" aria-label="Quick links">
          <h2>Quick Links</h2>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/contact">About Us</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <nav className="footer-links-column" aria-label="Customer support">
          <h2>Customer Support</h2>
          <Link to="/shipping">Shipping Information</Link>
          <Link to="/returns">Returns &amp; Warranty</Link>
          <Link to="/faq">FAQs</Link>
        </nav>
      </div>
      <div className="page-wrap footer-bottom">
        <span>© {new Date().getFullYear()} {store.name}. Product showcase.</span>
        <Link className="footer-owner-link" to="/admin"><LockKeyhole size={15} aria-hidden="true" /><span>Only Store Owner</span><ChevronRight size={16} aria-hidden="true" /></Link>
      </div>
    </footer>
  )
}
