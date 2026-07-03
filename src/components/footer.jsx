import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'

const footerLinks = {
  product: [
    { label: 'Create XI', href: '/build-xi' },
    { label: 'Community', href: '/explore' },
    { label: 'Leaderboards', href: '/leaderboards' },
    { label: 'Clubs', href: '/clubs' },
    { label: 'Predictions', href: '/matches' },
  ],
  company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Community Guidelines', href: '#' },
    { label: 'Report Issue', href: '#' },
  ],
  legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
}

const socialLinks = [
  { href: '#', label: 'Twitter' },
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'YouTube' },
  { href: '#', label: 'Discord' },
]

export function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-16 lg:py-20 text-center border-b border-border"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Ready to join the community?
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Create your first XI, share your takes, and become part of the fastest-growing football community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/signup')}
              className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background rounded-2xl font-semibold text-lg shadow-lg shadow-foreground/20 hover:bg-foreground/90 transition-colors cursor-pointer"
            >
              Get Started Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/build-xi')}
              className="inline-flex items-center justify-center px-8 py-4 bg-muted text-foreground rounded-2xl font-semibold text-lg hover:bg-muted/80 transition-colors cursor-pointer"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="py-12 lg:py-16 grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center">
                <span className="text-background font-bold text-lg">XI</span>
              </div>
              <span className="font-bold text-xl">XI Social</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6">
              The ultimate football social platform for fans who live and breathe the beautiful game.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors text-xs font-medium"
                  aria-label={social.label}
                >
                  {social.label.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} XI Social. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with passion for football fans worldwide
          </p>
        </div>
      </div>
    </footer>
  )
}
