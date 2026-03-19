import { useState, useMemo, useCallback, useEffect } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import './ResidentialProducts.css'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { getResidentialPage, getProducts } from '../../services/umbracoApi'

function ResidentialProducts() {

  const [activePage, setActivePage] = useState(1)
  const [products, setProducts] = useState<any[]>([])
  const [tiers, setTiers] = useState<any[]>([])
  const [pageData, setPageData] = useState<any>(null)
  const [selectedProduct, setSelectedProduct] = useState('')

  // ✅ NEW STATES (SAFE)
  const [sortBy, setSortBy] = useState('rate-asc')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  // ================= FETCH =================
  useEffect(() => {

    getResidentialPage().then((props: any) => {

      if (!props) return

      setPageData(props)

      const mappedTiers = props.criteriaList?.items?.map((item: any) => ({
        tier: parseInt(item.content.properties.tier),
        defaults: item.content.properties.defaults,
        ccjs: item.content.properties.ccJs,
        mortgageArrears: item.content.properties.mortgageArrears,
        unsecuredValue: item.content.properties.unsecuredArrears,
        dmpsValue: item.content.properties.dmPs?.markup,
        keyCriteria: item.content.properties.keyCriteria?.items || []
      }))

      setTiers(mappedTiers || [])

      return getProducts(props.productApiUrl, activePage)

    }).then((apiData: any) => {

      if (!apiData) return

      const mapped = apiData.products.map((p: any) => ({
        code: p.productCode,
        type: p.productType,
        maxLTV: (p.maximumLoanToValue ?? 0) + '%',
        minLoan: `£${p.minimumLoanValue?.toLocaleString()}`,
        maxLoan: `£${p.maximumLoanValue?.toLocaleString()}`,
        rate: p.interestRate ?? 0,
        reversion: `BBR + ${p.reversionMarginRate ?? 0}%`,
        productFee: p.productFeeAmount ? `£${p.productFeeAmount.toLocaleString()}` : '-',
        ercs: p.ercApplicable ? 'Yes' : 'No',
        minTier: p.adverseLevelMinimum ?? 0,
        maxTier: p.adverseLevelMaximum ?? 0
      }))

      setProducts(mapped)

    })

  }, [activePage])

  const currentTier = tiers.find(t => t.tier === activePage)

  // ✅ FILTER + SORT (SAFE)
  const filteredProducts = useMemo(() => {

    let result = products.filter(p =>
      activePage >= p.minTier && activePage <= p.maxTier
    )

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(p =>
        p.code.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.maxLTV.toLowerCase().includes(q) ||
        p.rate.toString().includes(q)
      )
    }

    switch (sortBy) {
      case 'rate-asc':
        result = [...result].sort((a, b) => a.rate - b.rate)
        break
      case 'rate-desc':
        result = [...result].sort((a, b) => b.rate - a.rate)
        break
    }

    return result

  }, [products, activePage, searchQuery, sortBy])

  // ================= PDF =================
  const handleDownloadPDF = useCallback(() => {
    const doc = new jsPDF()

    autoTable(doc, {
      head: [['Code', 'Type', 'LTV', 'Min Loan', 'Max Loan', 'Rate']],
      body: filteredProducts.map(p => [
        p.code, p.type, p.maxLTV, p.minLoan, p.maxLoan, `${p.rate}%`
      ])
    })

    doc.save('ResidentialProducts.pdf')
  }, [filteredProducts])

  return (
    <div className="rp-page">

      <Header activeProduct="Residential" />

      {/* BANNER */}
      <section className="rp-banner">
        <div className="rp-banner-inner">
          <h2 className="rp-banner-heading">RESIDENTIAL. IMPROVED.</h2>
          <button className="rp-contact-btn">Contact us</button>
        </div>
      </section>

      {/* SUB NAV */}
      <section className="rp-subnav">
        <div className="rp-subnav-top">
          <div className="rp-subnav-top-inner">
            <div className="rp-subnav-residential">
              <span className="rp-subnav-residential-text">Residential</span>
              <div className="rp-subnav-arrow"></div>
            </div>
            <button className="rp-subnav-whats-new">What's New</button>
          </div>
        </div>

        <div className="rp-subnav-bottom">
          <div className="rp-subnav-bottom-inner">
            <button className="rp-subnav-link rp-subnav-link-active">Product Finder</button>
            <button className="rp-subnav-link">Product Information</button>
            <button className="rp-subnav-link">Submitting Business</button>
            <button className="rp-subnav-link">Product Fees</button>
            <button className="rp-subnav-link">Product Guide</button>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="rp-products-section">
        <div className="rp-products-inner">

          <h2 className="rp-section-heading">
            {pageData?.pageTitle || 'Residential Products'}
          </h2>

          {/* TIER */}
          <div className="rp-tab-bar">
            <button className="rp-tab-active-btn">New Residential products</button>

            <span className="rp-tab-label">Tier</span>

            <div className="rp-pagination">
              {[1, 2, 3, 4, 5].map(page => (
                <button
                  key={page}
                  className={`rp-page-btn ${activePage === page ? 'rp-page-btn-active' : ''}`}
                  onClick={() => setActivePage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>

          {/* CRITERIA */}
          {currentTier && (
            <div className="rp-criteria-panel">
              <table className="rp-ct">
                <tbody>
                  <tr>
                    <td className="rp-ct-label"><strong>Defaults</strong></td>
                    <td className="rp-ct-value">{currentTier.defaults}</td>
                    <td className="rp-ct-label"><strong>Unsecured arrears</strong></td>
                    <td className="rp-ct-info">{currentTier.unsecuredValue}</td>
                  </tr>
                  <tr>
                    <td className="rp-ct-label"><strong>CCJs</strong></td>
                    <td className="rp-ct-value">{currentTier.ccjs}</td>
                    <td className="rp-ct-label"><strong>DMPs</strong></td>
                    <td className="rp-ct-info" dangerouslySetInnerHTML={{ __html: currentTier.dmpsValue }} />
                  </tr>
                  <tr>
                    <td className="rp-ct-label"><strong>Mortgage arrears</strong></td>
                    <td className="rp-ct-value">{currentTier.mortgageArrears}</td>
                  </tr>
                </tbody>
              </table>

              <div className="rp-criteria-bottom">
                <p className="rp-criteria-note">
                  Defaults, CCJs or secured arrears recorded 3 months before application are not accepted.
                </p>
                <button className="rp-see-more-btn">See more criteria</button>
              </div>
            </div>
          )}

          {/* ✅ CORRECT POSITION */}
          <div className="rp-table-header-row">
            <h3 className="rp-table-title">Residential Products</h3>

            <div className="rp-table-sort">
              <span>Sort by</span>

              <select
                className="rp-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rate-asc">Rate (Low &gt; High)</option>
                <option value="rate-desc">Rate (High &gt; Low)</option>
              </select>

              <button
                className="rp-search-icon"
                onClick={() => setShowSearch(!showSearch)}
              >
                🔍
              </button>
            </div>
          </div>

          {showSearch && (
            <div className="rp-search-bar">
              <input
                className="rp-search-input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}

          {/* TABLE HEADER */}
          <div className="rp-product-card-row rp-table-header">
            <div className="rp-pc-grid">
              {['Product Code','Product Type','Max LTV','Min Loan','Max Loan','Rate','Reversion Rate','Product Fee','ERCs']
                .map(label => (
                  <div className="rp-pc-field" key={label}>
                    <span className="rp-pc-label">{label}</span>
                  </div>
              ))}
            </div>
            <div className="rp-pc-radio"></div>
          </div>

          {/* PRODUCTS */}
          {filteredProducts.map((row, index) => {
            const altClass = index % 2 !== 0 ? 'rp-product-card-alt' : ''

            return (
              <div
                key={row.code}
                className={`rp-product-card-row ${altClass} ${selectedProduct === row.code ? 'rp-product-card-selected' : ''}`}
                onClick={() => setSelectedProduct(row.code)}
              >
                <div className="rp-pc-grid">

                  {[
                    ['Product Code', row.code],
                    ['Product Type', row.type],
                    ['Max LTV', row.maxLTV],
                    ['Min Loan', row.minLoan],
                    ['Max Loan', row.maxLoan],
                    ['Rate', `${row.rate}%`],
                    ['Reversion Rate', row.reversion],
                    ['Product Fee', row.productFee],
                    ['ERCs', row.ercs],
                  ].map(([label, value]) => (
                    <div className="rp-pc-field" key={label}>
                      <span className="rp-pc-label">{label}</span>
                      <span className="rp-pc-value">{value}</span>
                    </div>
                  ))}

                </div>

                <div className="rp-pc-radio">
                  <span className={`rp-radio ${selectedProduct === row.code ? 'rp-radio-selected' : ''}`}></span>
                </div>

              </div>
            )
          })}

          

          {/* FOOTER */}
          <div className="rp-table-footer">
            <span className="rp-results-count">
              <strong>{filteredProducts.length}</strong> products found
            </span>
            <button className="rp-download-link" onClick={handleDownloadPDF}>
              Download search result
            </button>
            <button className="rp-start-calc-btn">
              Start Calculation
            </button>
          </div>

        </div>
      </section>

      {/* ================= KEY CRITERIA ================= */}
{currentTier?.keyCriteria?.length > 0 && (
  <section className="rp-key-criteria">
    <div className="rp-key-criteria-inner">

      <h2 className="rp-section-heading">RESIDENTIAL KEY CRITERIA</h2>

      <div className="rp-kc-card">

        <div className="rp-kc-grid">

          {currentTier.keyCriteria.map((kc: any, index: number) => (
            <div key={index} className="rp-kc-block">

              <h3 className="rp-kc-block-title">
                {kc.content.properties.sectionTitle}
              </h3>

              <div
                className="rp-kc-content"
                dangerouslySetInnerHTML={{
                  __html:
                    (kc.content.properties.leftContent?.markup || '') +
                    (kc.content.properties.rightContent?.markup || '')
                }}
              />

            </div>
          ))}

        </div>

      </div>

    </div>
  </section>
)}

      <Footer variant="intermediary" />

    </div>
  )
}

export default ResidentialProducts