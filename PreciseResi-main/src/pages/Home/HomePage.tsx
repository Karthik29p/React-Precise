import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './HomePage.css'
import Footer from '../../components/Footer'
import headerNav from '../../assets/images/header-nav.svg'
import { getHomePage } from '../../services/umbracoApi'

function HomePage() {

  const navigate = useNavigate()

  const [content, setContent] = useState<any>(null)

  useEffect(() => {

    getHomePage().then((data) => {
      setContent(data)
    })

  }, [])

  if (!content) return <p>Loading...</p>

  const props = content.properties

  const bannerImage = props.banner?.[0]?.url
  const bannerText = props.bannerText
  const bannerText2 = props.bannerText2
  const description = props.description?.markup

  const menu1 = props.menu1?.[0]?.route?.path
  const menu2 = props.menu2?.[0]?.route?.path

  return (

    <div className="page">

      {/* Header */}
      <header className="header">
        <img src={headerNav} alt="Precise" className="header-nav-img" />
      </header>

      {/* Hero Section */}
      <section className="hero-bg">

        <div className="hero-content">

          <div className="hero-image-wrapper">

            {bannerImage && (
              <img
                src={`https://localhost:44346${bannerImage}`}
                alt="Banner"
                className="hero-bg-img"
              />
            )}

            <h2 className="hero-heading">
              {bannerText}
              <br />
              {bannerText2}
            </h2>

          </div>

        </div>

        <div className="hero-buttons">

          <button
            className="btn-primary"
            onClick={() => navigate(menu1)}
          >
            Intermediaries
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate(menu2)}
          >
            I am a customer
          </button>

        </div>

      </section>

      {/* About Section */}
      <section className="about-section">
        <div
          className="about-inner"
          dangerouslySetInnerHTML={{
            __html: description
          }}
        />
      </section>

      {/* Footer */}
      <Footer variant="home" />

    </div>

  )
}

export default HomePage