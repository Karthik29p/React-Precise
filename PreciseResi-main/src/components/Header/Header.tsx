import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'
import preciseLogo from '../../assets/images/precise-logo-header.svg'
import { tabToSlug } from '../../data/intermediaryData'

interface HeaderProps {
  onProductSelect?: (product: string) => void;
  activeProduct?: string;
}

function Header({ onProductSelect, activeProduct = 'Residential' }: HeaderProps) {
  const [productsOpen, setProductsOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Logo */}
        <a href="/" className="header-logo">
          <img src={preciseLogo} alt="Precise" className="header-logo-img" />
        </a>

        {/* Intermediaries Dropdown */}
        <div className="header-dropdown">
          <span className="header-dropdown-text">Intermediaries</span>
          <svg width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L4.5 4L8 1" stroke="#282826" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          {/* Products with dropdown */}
          <div
            className="header-nav-item header-dropdown products-dropdown-wrapper"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <span className="header-nav-text" onClick={() => setProductsOpen(!productsOpen)}>Products</span>
            <svg className={`dropdown-arrow ${productsOpen ? 'open' : ''}`} width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L4.5 4L8 1" stroke="#282826" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            {/* Products Dropdown Menu */}
            {productsOpen && (
              <div className="products-dropdown-menu">
                {['Residential', 'Bridging', 'Help to buy', 'Right to buy', 'Product transfers'].map(item => (
                  <button
                    key={item}
                    className={`dropdown-menu-item ${item === activeProduct ? 'dropdown-menu-item-active' : ''}`}
                    onClick={() => {
                      const slug = tabToSlug[item]
                      navigate(`/intermediary/${slug}`)
                      if (onProductSelect) onProductSelect(item)
                      setProductsOpen(false)
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="header-nav-text">Calculator</span>
          <span className="header-nav-text">Criteria</span>
        </nav>

        {/* Menu Button */}
        <button className="header-menu-btn">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="1" y1="3" x2="17" y2="3" stroke="#282826" strokeWidth="2" strokeLinecap="round"/>
            <line x1="1" y1="9" x2="17" y2="9" stroke="#282826" strokeWidth="2" strokeLinecap="round"/>
            <line x1="1" y1="15" x2="17" y2="15" stroke="#282826" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="header-menu-text">Menu</span>
        </button>

        {/* Login / Register Button */}
        <button className="header-login-btn">Login / Register</button>
      </div>
    </header>
  )
}

export default Header
