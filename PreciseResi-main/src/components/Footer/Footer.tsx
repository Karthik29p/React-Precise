import './Footer.css'
import preciseLogo from '../../assets/images/precise-logo.png'
import socialIcons from '../../assets/images/social-icons.svg'

interface FooterProps {
  variant?: 'home' | 'intermediary'
}

function Footer({ variant = 'home' }: FooterProps) {
  if (variant === 'intermediary') {
    return (
      <footer className="int-footer">
        <div className="int-footer-bg">
          <div className="int-footer-inner">
            {/* For Intermediary use only - left side */}
            <p className="int-footer-notice-text">For Intermediary use only</p>

            {/* Links Column 1 */}
            <nav className="int-footer-links-primary">
              <a href="#">About us</a>
              <a href="#">Careers</a>
              <a href="#">Legal</a>
              <a href="#">Modern Slavery</a>
            </nav>

            {/* Links Column 2 */}
            <nav className="int-footer-links-secondary">
              <a href="#">Terms &amp; Conditions</a>
              <a href="#">Privacy</a>
              <a href="#">Cookies</a>
            </nav>

            {/* Social + Copyright */}
            <div className="int-footer-right">
              <div className="int-footer-social">
                <img src={socialIcons} alt="Social media" className="int-social-icons-img" />
              </div>
              <p className="int-footer-copyright">
                @{new Date().getFullYear()} Untitled UI. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Logo */}
        <div className="footer-logo">
          <img src={preciseLogo} alt="Precise" className="footer-logo-img" />
        </div>

        {/* Links Column 1 */}
        <nav className="footer-links-primary">
          <a href="#">About us</a>
          <a href="#">OSB Careers</a>
          <a href="#">Legal</a>
          <a href="#">Modern Slavery</a>
        </nav>

        {/* Links Column 2 */}
        <nav className="footer-links-secondary">
          <a href="#">Terms &amp; Conditions</a>
          <a href="#">Privacy</a>
          <a href="#">Cookies</a>
        </nav>

        {/* Social + Copyright */}
        <div className="footer-right">
          <div className="footer-social">
            <img src={socialIcons} alt="Social media" className="social-icons-img" />
          </div>
          <p className="footer-copyright">
            @{new Date().getFullYear()} Untitled UI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
