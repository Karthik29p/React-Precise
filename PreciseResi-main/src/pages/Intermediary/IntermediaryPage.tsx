import { useRef, useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import './IntermediaryPage.css'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { getIntermediaryPage } from '../../services/umbracoApi'

function IntermediaryPage() {

  const navigate = useNavigate()
  const { tab: tabParam } = useParams<{ tab?: string }>()

  const swiperRef = useRef<SwiperType | null>(null)
  const productsSectionRef = useRef<HTMLElement>(null)

  const [speedsDropdownOpen, setSpeedsDropdownOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState('')
  const [activeTab, setActiveTab] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState('')

  const [productOptions, setProductOptions] = useState<string[]>([])
  const [cardsData, setCardsData] = useState<any>({})
  const [speedsData, setSpeedsData] = useState<any>({})
  const [tabToSlug, setTabToSlug] = useState<any>({})
  const [slugToTab, setSlugToTab] = useState<any>({})

  const [bannerImage, setBannerImage] = useState('')
  const [bannerText, setBannerText] = useState('')
  const [speedsImage, setSpeedsImage] = useState('')

  useEffect(() => {

    async function loadCMS() {

      const data = await getIntermediaryPage()
      const props = data.properties

      setBannerImage(`https://localhost:44346${props.bannerImage?.[0]?.url}`)
      setBannerText(props.bannerText)

      const tabs = props.tabs?.items || []

      const options: string[] = []
      const cards: any = {}
      const speeds: any = {}
      const tabSlug: any = {}
      const slugTab: any = {}

      tabs.forEach((tab: any) => {

        const tabProps = tab.content.properties
        const tabName = tabProps.tabName
        const slug = tabProps.slug

        options.push(tabName)

        tabSlug[tabName] = slug
        slugTab[slug] = tabName

        /* ---------- CARDS ---------- */

        const cardItems = tabProps.cards?.items || []

        cards[tabName] = cardItems.map((card: any) => {

          const cardProps = card.content.properties

          const featureMarkup =
            cardProps.features?.items?.[0]?.content?.properties?.featureText?.markup || ''

          const features = featureMarkup
            .replace(/<[^>]+>/g, '')
            .split('\n')
            .filter((x: string) => x.trim() !== '')

          return {
            title: cardProps.cardTitle,
            features
          }

        })

        /* ---------- SPEEDS ---------- */

        const speedItems = tabProps.speeds?.items || []

        let speedsHTML = ''

        speedItems.forEach((s: any) => {

          const speedProps = s.content.properties

          const daysHTML = speedProps.days?.markup || ''
          const descHTML = speedProps.description?.markup || ''

          speedsHTML += `
            <p>
              ${daysHTML} ${descHTML}
            </p>
          `

        })

        speeds[tabName] = {
          html: speedsHTML,
          disclaimer: tabProps.speedsDisclaimer?.markup
        }

        if (tabProps.speedsImage?.[0]?.url) {
          setSpeedsImage(`https://localhost:44346${tabProps.speedsImage[0].url}`)
        }

      })

      setProductOptions(options)
      setCardsData(cards)
      setSpeedsData(speeds)
      setTabToSlug(tabSlug)
      setSlugToTab(slugTab)

      if (options.length) {
        setActiveTab(options[0])
        setSelectedProduct(options[0])
      }

    }

    loadCMS()

  }, [])

  useEffect(() => {

    if (tabParam && slugToTab[tabParam]) {
      const tabName = slugToTab[tabParam]
      setActiveTab(tabName)
      setSelectedProduct(tabName)
    }

  }, [tabParam, slugToTab])

  const handleTabClick = useCallback((tab: string) => {

    setActiveTab(tab)
    setSelectedProduct(tab)

    const slug = tabToSlug[tab]

    if (slug) {
      navigate(`/intermediary/${slug}`, { replace: true })
    }

  }, [navigate, tabToSlug])

  const handleDropdownSelect = (option: string) => {

    setSelectedProduct(option)
    setActiveTab(option)
    setSpeedsDropdownOpen(false)

    const slug = tabToSlug[option]

    if (slug) {
      navigate(`/intermediary/${slug}`, { replace: true })
    }

  }

  const currentCards = cardsData[activeTab] || []
  const currentSpeeds = speedsData[selectedProduct] || { html: '', disclaimer: '' }

  if (!productOptions.length) return <div>Loading...</div>

  return (

    <div className="int-page">

      <Header
        activeProduct={activeTab}
        onProductSelect={(product) => {
          handleTabClick(product)
          productsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      {/* Banner */}
      <section className="int-banner">
        <div className="int-banner-inner">

          {bannerImage && (
            <img src={bannerImage} alt="" className="int-banner-img" />
          )}

          <h2 className="int-banner-heading">{bannerText}</h2>

          <button className="int-contact-btn">
            Contact us
          </button>

        </div>
      </section>

      {/* Products */}
      <section className="int-products-section" ref={productsSectionRef}>

        <div className="int-products-tabs">

          <div className="int-tabs-left">

            {productOptions.map(tab => (
              <button
                key={tab}
                className={`int-tab ${activeTab === tab ? 'int-tab-active' : ''}`}
                onClick={() => handleTabClick(tab)}
              >
                {tab}
              </button>
            ))}

          </div>

          <button className="int-tab int-tab-outlined">
            What's new?
          </button>

        </div>

        <h2 className="int-products-heading">
          WHY CHOOSE PRECISE
        </h2>

        <Swiper
          key={activeTab}
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          onSwiper={(swiper) => { swiperRef.current = swiper }}
          className="int-product-cards"
        >

          {currentCards.map((card: any, idx: number) => (

            <SwiperSlide key={idx}>

              <div className="int-product-card">

                <h3 className="int-card-title">
                  {card.title}
                </h3>

                <ul className="int-card-list">
                  {card.features.map((f: string, i: number) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>

                <button
                  className="int-card-btn"
                  onClick={() => {
                    setModalProduct(card.title)
                    setModalOpen(true)
                  }}
                >
                  Learn more
                </button>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </section>

      {/* CURRENT SPEEDS */}
      <section className="int-speeds">

        <div className="int-speeds-inner">

          <div className="int-speeds-content">

            <h2 className="int-speeds-heading">
              CURRENT SPEEDS
            </h2>

            <div
              className="int-speeds-text"
              dangerouslySetInnerHTML={{
                __html: currentSpeeds.html
              }}
            />

            <button className="int-speeds-btn">
              See full details
            </button>

            <p
              className="int-speeds-disclaimer"
              dangerouslySetInnerHTML={{
                __html: currentSpeeds.disclaimer
              }}
            />

            {/* Dropdown */}
            <div className="int-speeds-dropdown-row">

              <div className="int-speeds-dropdown-wrapper">

                <button
                  className="int-speeds-dropdown"
                  onClick={() => setSpeedsDropdownOpen(!speedsDropdownOpen)}
                >
                  <span className="int-speeds-dropdown-text">
                    {selectedProduct}
                  </span>

                  <svg
                    className={`int-speeds-dropdown-arrow ${speedsDropdownOpen ? 'open' : ''}`}
                    width="23"
                    height="12"
                    viewBox="0 0 23 12"
                    fill="none"
                  >
                    <path
                      d="M2 2L11.5 10L21 2"
                      stroke="#282826"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                </button>

                {speedsDropdownOpen && (

                  <div className="int-speeds-dropdown-menu">

                    {productOptions.map(option => (
                      <button
                        key={option}
                        className={`int-speeds-dropdown-item ${option === selectedProduct ? 'active' : ''}`}
                        onClick={() => handleDropdownSelect(option)}
                      >
                        {option}
                      </button>
                    ))}

                  </div>

                )}

              </div>

              <div className="int-happy-healthy">
                <span className="int-happy-dot"></span>
                <span className="int-happy-text">
                  Happy & healthy
                </span>
              </div>

            </div>

          </div>

          <div className="int-speeds-image">

            {speedsImage && (
              <img src={speedsImage} alt="" className="int-speeds-img" />
            )}

          </div>

        </div>

      </section>

      {/* MODAL */}
      {modalOpen && (
        <div className="int-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="int-modal" onClick={(e) => e.stopPropagation()}>

            <button className="int-modal-close" onClick={() => setModalOpen(false)}>✕</button>

            <h3 className="int-modal-brand">PRECISE.</h3>

            <h2 className="int-modal-heading">
              WE'VE INTRODUCED NEW {modalProduct.toUpperCase()} PRODUCTS
            </h2>

            <button
              className="int-modal-cta"
              onClick={() => {
                setModalOpen(false)
                navigate('/residential-products')
              }}
            >
              Take me to new {modalProduct.toLowerCase()} products
            </button>

          </div>
        </div>
      )}

      <Footer variant="intermediary" />

    </div>

  )

}

export default IntermediaryPage