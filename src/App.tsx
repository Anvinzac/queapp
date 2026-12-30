import { useEffect, useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  CloudSun,
  Compass,
  HandCoins,
  HeartHandshake,
  House,
  Languages,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Search,
  ShieldCheck,
  SignalLow,
  Smartphone,
  Store,
  Sun,
  Tractor,
  Users,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react'

import { categories, categoryDetails, features, type Feature } from './features'
import { featureReferences } from './references'

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand-mark ${light ? 'brand-mark--light' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 42 42" fill="none">
        <path d="M7 25C12 11 29 10 35 25" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M13 30C17 21 26 21 30 30" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="21" cy="33" r="2.2" fill="currentColor" />
      </svg>
    </span>
  )
}

function HeroDashboard({ tab, setTab }: { tab: 'Today' | 'Alerts'; setTab: (tab: 'Today' | 'Alerts') => void }) {
  return (
    <div className="hero-visual" aria-label="Preview of the Sama community dashboard">
      <div className="hero-orbit hero-orbit--one" />
      <div className="hero-orbit hero-orbit--two" />
      <div className="weather-card">
        <div className="weather-card__icon"><Sun size={23} /></div>
        <div><strong>28°</strong><span>Light rain later</span></div>
        <span className="weather-card__time">4 PM</span>
      </div>
      <div className="connection-pill"><span /> Low-data mode · 24 KB</div>

      <div className="app-preview">
        <div className="browser-bar">
          <span className="browser-dots"><i /><i /><i /></span>
          <span className="browser-address"><ShieldCheck size={10} /> sama.community</span>
          <span className="browser-menu">•••</span>
        </div>
        <div className="app-layout">
          <aside className="app-sidebar">
            <div className="app-logo"><BrandMark light /></div>
            <button className="app-nav-icon app-nav-icon--active" aria-label="Home"><House size={18} /></button>
            <button className="app-nav-icon" aria-label="Market"><Store size={18} /></button>
            <button className="app-nav-icon" aria-label="Messages"><MessageCircle size={18} /></button>
            <button className="app-nav-icon" aria-label="Community"><Users size={18} /></button>
            <div className="app-sidebar__bottom"><button className="app-nav-icon" aria-label="Help"><CircleHelp size={18} /></button></div>
          </aside>
          <div className="app-content">
            <div className="app-greeting">
              <div>
                <span>BARANGAY SAN ISIDRO</span>
                <h2>Magandang hapon <span>👋</span></h2>
              </div>
              <button className="app-avatar" aria-label="Open profile">AR</button>
            </div>
            <div className="app-tabs">
              <button className={tab === 'Today' ? 'active' : ''} onClick={() => setTab('Today')}>Today</button>
              <button className={tab === 'Alerts' ? 'active' : ''} onClick={() => setTab('Alerts')}>Alerts <span>2</span></button>
            </div>

            {tab === 'Today' ? (
              <div className="app-today">
                <div className="app-stat-grid">
                  <div className="app-stat app-stat--green"><span><Users size={14} /> Neighbors</span><strong>186</strong><small>+12 this month</small></div>
                  <div className="app-stat app-stat--gold"><span><CircleHelp size={14} /> Requests</span><strong>6</strong><small>2 need a hand</small></div>
                  <div className="app-stat app-stat--coral"><span><CalendarDays size={14} /> Events</span><strong>3</strong><small>This week</small></div>
                </div>
                <div className="app-section-title"><h3>Happening nearby</h3><button>View all <ArrowUpRight size={11} /></button></div>
                <div className="notice-card">
                  <span className="notice-card__icon"><Tractor size={16} /></span>
                  <div><strong>Shared tractor available</strong><small>Tomorrow · 7:00 AM · North field</small></div>
                  <ArrowUpRight size={14} />
                </div>
                <div className="notice-card">
                  <span className="notice-card__icon notice-card__icon--gold"><Store size={16} /></span>
                  <div><strong>Saturday farmers market</strong><small>6:00–10:00 AM · Town plaza</small></div>
                  <ArrowUpRight size={14} />
                </div>
                <div className="quick-action"><span><Mic size={16} /></span><p>Ask your community anything…</p><button aria-label="Start voice request"><ArrowRight size={15} /></button></div>
              </div>
            ) : (
              <div className="app-alerts">
                <div className="alert-card alert-card--urgent"><span><CloudSun size={18} /></span><div><strong>Heavy rain expected tonight</strong><p>Secure loose items and check on neighbors near the creek.</p><small>Issued by the local disaster office · 2:14 PM</small></div></div>
                <div className="alert-card"><span><CheckCircle2 size={18} /></span><div><strong>Water service restored</strong><p>Supply is back to the northern district. Boil water until tomorrow.</p><small>Issued by the water cooperative · 11:30 AM</small></div></div>
                <div className="alert-card alert-card--quiet"><span><Bell size={18} /></span><div><strong>Clinic schedule updated</strong><small>Mobile clinic moves to the covered court on Friday.</small></div></div>
              </div>
            )}
          </div>
        </div>
        <div className="app-statusbar"><span><SignalLow size={10} /> 2G</span><span>9:41</span><span>78%</span></div>
      </div>

      <div className="request-float">
        <span className="request-float__check"><Check size={15} /></span>
        <div><strong>Request fulfilled</strong><small>Maya found a ride to the clinic.</small></div>
        <HeartHandshake size={19} />
      </div>
      <span className="visual-caption">A concept preview · made to feel familiar</span>
    </div>
  )
}

function FeatureDetailsPanel({ feature, index, onClose }: { feature: Feature; index: number; onClose: () => void }) {
  const Icon = feature.icon
  const category = categoryDetails[feature.category]
  const reference = featureReferences[feature.title]
  return (
    <section className={`feature-panel feature-panel--${category?.tone ?? feature.tone}`} id={`feature-details-${index}`} aria-label={`${feature.title} details`}>
      <span className="feature-panel__connector" aria-hidden="true" />
      <header className="feature-panel__header">
        <div>
          <span className="feature-panel__category"><i />{feature.category}</span>
          <p>{category?.intro}</p>
        </div>
        <button className="feature-panel__close" onClick={onClose} aria-label="Close feature details"><X size={18} /></button>
      </header>
      <div className="feature-panel__body">
        <div className="feature-panel__title">
          <span className={`feature-icon feature-icon--${feature.tone}`}><Icon size={23} strokeWidth={1.8} /></span>
          <div>
            <span>Feature {String(index + 1).padStart(2, '0')}</span>
            <h2>{feature.title}</h2>
          </div>
        </div>
        <div className="feature-panel__content">
          <div className="feature-panel__main">
            <span className="detail-label">What it does</span>
            <p>{feature.detail}</p>
            <span className="detail-label">Key capabilities</span>
            <ul>
              {feature.points.map((point) => <li key={point}><Check size={15} /><span>{point}</span></li>)}
            </ul>
          </div>
          <aside className="feature-panel__aside">
            <div>
              <span className="detail-label">Best for</span>
              <p>{feature.bestFor}</p>
            </div>
            <div className="feature-panel__example">
              <span className="detail-label">In practice</span>
              <p>{feature.example}</p>
            </div>
          </aside>
        </div>
        {reference && (
          <div className="feature-reference">
            <a href={reference.url} target="_blank" rel="noreferrer" className="feature-reference__link">
              <span className="detail-label">Learn from others</span>
              <span className="feature-reference__name">{reference.name}<ArrowUpRight size={16} /></span>
              <span className="feature-reference__summary">{reference.summary}</span>
            </a>
            <div className="feature-reference__vietnam">
              <span className="detail-label">Transfer to Vietnam</span>
              <p>{reference.vietnam}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All features')
  const [query, setQuery] = useState('')
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dashboardTab, setDashboardTab] = useState<'Today' | 'Alerts'>('Today')
  const [gridColumns, setGridColumns] = useState(() => window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3)

  const filteredFeatures = features.filter((feature) => {
    const matchesCategory = activeCategory === 'All features' || feature.category === activeCategory
    const matchesQuery = `${feature.title} ${feature.description} ${feature.category} ${feature.detail} ${feature.points.join(' ')}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  })

  const selectedFeatureIndex = selectedFeature ? features.findIndex((feature) => feature.title === selectedFeature.title) : -1
  const featureRows: Feature[][] = []
  for (let index = 0; index < filteredFeatures.length; index += gridColumns) {
    featureRows.push(filteredFeatures.slice(index, index + gridColumns))
  }

  useEffect(() => {
    const updateColumns = () => setGridColumns(window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3)
    window.addEventListener('resize', updateColumns)
    return () => window.removeEventListener('resize', updateColumns)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedFeature(null)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="top-note">
        <span className="top-note__dot" />
        Built for low bandwidth, local languages, and real life.
        <a href="#principles">See our approach <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#" aria-label="Sama home">
          <BrandMark />
          <span>sama<span className="brand__period">.</span></span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('principles')}>Our approach</button>
          <button onClick={() => scrollTo('impact')}>Community impact</button>
        </nav>
        <div className="header-actions">
          <span className="language-pill"><Languages size={15} /> EN <ChevronDown size={13} /></span>
          <button className="button button--dark button--small" onClick={() => scrollTo('features')}>
            Explore the hub <ArrowUpRight size={15} />
          </button>
          <button className="menu-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Community infrastructure, reimagined</div>
            <h1>One place for<br />everything <em>local.</em></h1>
            <p className="hero-lede">
              A community hub that brings neighbors, services, opportunities, and vital information together—even when the internet doesn’t reach.
            </p>
            <div className="hero-actions">
              <button className="button button--dark" onClick={() => scrollTo('features')}>
                Discover the features <ArrowRight size={17} />
              </button>
              <button className="text-button" onClick={() => scrollTo('impact')}>
                See it in the community <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span className="avatar avatar--one">LM</span>
                <span className="avatar avatar--two">AR</span>
                <span className="avatar avatar--three">SK</span>
                <span className="avatar avatar--four"><Users size={15} /></span>
              </div>
              <p><strong>Designed around people,</strong><br />not assumptions about them.</p>
            </div>
          </div>

          <HeroDashboard tab={dashboardTab} setTab={setDashboardTab} />
        </section>

        <section className="reality-strip" aria-label="Design principles at a glance">
          <div className="section-wrap reality-strip__inner">
            <div className="reality-intro"><span>Made for the way</span><strong>rural life actually works.</strong></div>
            <div className="reality-item"><WifiOff size={20} /><span><strong>Offline-first</strong><small>Useful without signal</small></span></div>
            <div className="reality-item"><SignalLow size={20} /><span><strong>Low-data</strong><small>Under 1 MB per page</small></span></div>
            <div className="reality-item"><Volume2 size={20} /><span><strong>Voice + SMS</strong><small>Beyond the smartphone</small></span></div>
            <div className="reality-item"><Languages size={20} /><span><strong>Local language</strong><small>Familiar by default</small></span></div>
          </div>
        </section>

        <section className="features-section section-wrap" id="features">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span /> The feature library</div>
              <h2>Small tools.<br /><em>Meaningful</em> everyday impact.</h2>
            </div>
            <p>Every suggestion from the community hub framework, in one place. Tap any card to open its category-aware guide directly beneath the row.</p>
          </div>

          <div className="feature-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Feature categories">
              {categories.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => { setActiveCategory(category); setSelectedFeature(null) }}
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="feature-search">
              <Search size={17} />
              <input value={query} onChange={(event) => { setQuery(event.target.value); setSelectedFeature(null) }} placeholder="Find a feature" aria-label="Find a feature" />
              {query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={14} /></button>}
            </label>
          </div>

          <div className="feature-results" aria-live="polite">
            <span><strong>{filteredFeatures.length}</strong> building blocks</span>
            <span>Tap any card to explore the details <ArrowUpRight size={13} /></span>
          </div>

          <div className="feature-rows">
            {featureRows.map((row, rowIndex) => {
              const selectedInRow = selectedFeature ? row.some((feature) => feature.title === selectedFeature.title) : false
              const selectedColumn = selectedInRow ? row.findIndex((feature) => feature.title === selectedFeature?.title) : -1
              const rowStyle = {
                '--grid-columns': gridColumns,
                '--selected-column': selectedColumn,
                '--connector-x': `${((selectedColumn + 0.5) / gridColumns) * 100}%`,
              } as CSSProperties
              return (
                <div className={`feature-row ${selectedInRow ? 'feature-row--selected' : ''}`} key={rowIndex} style={rowStyle}>
                  <div className="feature-row__grid">
                    {row.map((feature) => {
                      const Icon = feature.icon
                      const index = features.findIndex((item) => item.title === feature.title)
                      const isSelected = selectedFeature?.title === feature.title
                      return (
                        <article className={`feature-card ${isSelected ? 'feature-card--selected' : ''}`} key={feature.title}>
                          <button
                            className="feature-card__trigger"
                            aria-pressed={isSelected}
                            aria-controls={isSelected ? `feature-details-${index}` : undefined}
                            onClick={() => setSelectedFeature(feature)}
                          >
                            <span className="feature-card__top">
                              <span className={`feature-icon feature-icon--${feature.tone}`}><Icon size={22} strokeWidth={1.8} /></span>
                              <span className="feature-number">{String(index + 1).padStart(2, '0')}</span>
                            </span>
                            <span className="feature-tag">{feature.tag}</span>
                            <span className="feature-card__title">{feature.title}</span>
                            <span className="feature-card__description">{feature.description}</span>
                            <span className="feature-link">
                              {isSelected ? 'Viewing details' : 'View details'}
                              <ArrowUpRight size={15} />
                            </span>
                          </button>
                        </article>
                      )
                    })}
                  </div>
                  {selectedInRow && selectedFeature && (
                    <FeatureDetailsPanel feature={selectedFeature} index={selectedFeatureIndex} onClose={() => setSelectedFeature(null)} />
                  )}
                </div>
              )
            })}
          </div>

          {filteredFeatures.length === 0 && (
            <div className="empty-state"><Search size={28} /><h3>No features found</h3><p>Try a different search or category.</p><button onClick={() => { setQuery(''); setActiveCategory('All features') }}>Reset filters</button></div>
          )}
        </section>

        <section className="principles-section" id="principles">
          <div className="section-wrap principles-grid">
            <div className="principles-copy">
              <div className="eyebrow eyebrow--light"><span /> Connection without compromise</div>
              <h2>If the signal drops,<br />the community <em>doesn’t.</em></h2>
              <p>Sama is designed for shared phones, patchy networks, local languages, and the reality that not everyone wants to be online all the time.</p>
              <button className="button button--cream" onClick={() => scrollTo('impact')}>Built for real communities <ArrowUpRight size={17} /></button>
            </div>
            <div className="principle-cards">
              <article className="principle-card">
                <span className="principle-icon"><WifiOff size={21} /></span>
                <span className="principle-index">01</span>
                <h3>Works offline</h3>
                <p>Save directories, notices, prices, and requests before heading out of coverage.</p>
              </article>
              <article className="principle-card">
                <span className="principle-icon"><Smartphone size={21} /></span>
                <span className="principle-index">02</span>
                <h3>Shared-phone friendly</h3>
                <p>Simple sessions, large controls, and privacy that doesn’t depend on a personal device.</p>
              </article>
              <article className="principle-card">
                <span className="principle-icon"><Volume2 size={21} /></span>
                <span className="principle-index">03</span>
                <h3>Voice changes everything</h3>
                <p>Listen to updates or post a request naturally, without typing a single word.</p>
              </article>
              <article className="principle-card">
                <span className="principle-icon"><ShieldCheck size={21} /></span>
                <span className="principle-index">04</span>
                <h3>Trust is the interface</h3>
                <p>Local verification, clear moderation, and safeguards designed around community life.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="impact-section section-wrap" id="impact">
          <div className="impact-image">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85" alt="Sunlit farmland stretching toward distant hills" loading="lazy" />
            <div className="impact-image__overlay" />
            <span className="field-label"><span /> FIELD NOTE 01</span>
            <blockquote>“The best technology is the one that feels like it already belongs here.”</blockquote>
            <div className="image-location"><MapPin size={14} /> Rural community concept · Southeast Asia</div>
          </div>
          <div className="impact-copy">
            <div className="eyebrow"><span /> Community-first by design</div>
            <h2>Distance shouldn’t<br />decide <em>opportunity.</em></h2>
            <p>The most useful community platforms don’t replace local life. They make its existing networks—markets, cooperatives, schools, and neighborhoods—work better.</p>
            <div className="impact-points">
              <div><span><Users size={18} /></span><p><strong>Built with a local steward</strong><small>Every hub has someone accountable to the community.</small></p></div>
              <div><span><HandCoins size={18} /></span><p><strong>Useful before it is profitable</strong><small>Free essentials create value before optional services.</small></p></div>
              <div><span><Compass size={18} /></span><p><strong>Adapts to local priorities</strong><small>A fishing village and a farming town need different starting points.</small></p></div>
            </div>
          </div>
        </section>

        <section className="start-section section-wrap">
          <div className="start-card">
            <div className="start-copy">
              <div className="eyebrow"><span /> A practical way to begin</div>
              <h2>Start small.<br />Grow <em>together.</em></h2>
              <p>A focused first release gives the community something useful quickly—and a clear way to decide what comes next.</p>
            </div>
            <div className="mvp-steps">
              <div><span>1</span><p><strong>Trusted directory</strong><small>Essential services, in one place.</small></p><CheckCircle2 size={18} /></div>
              <div><span>2</span><p><strong>Noticeboard</strong><small>Local news with a clear source.</small></p><CheckCircle2 size={18} /></div>
              <div><span>3</span><p><strong>Help & requests</strong><small>Neighbors supporting neighbors.</small></p><CheckCircle2 size={18} /></div>
              <div><span>4</span><p><strong>SMS alerts</strong><small>Critical updates beyond the app.</small></p><CheckCircle2 size={18} /></div>
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="section-wrap closing-inner">
            <div><BrandMark light /><span className="closing-kicker">Stronger together, closer to home.</span></div>
            <h2>Every community already<br />has the most important feature.<br /><em>Its people.</em></h2>
            <button className="button button--cream" onClick={() => scrollTo('features')}>Explore what’s possible <ArrowRight size={17} /></button>
            <div className="closing-decoration" aria-hidden="true"><span /><span /><span /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#"><BrandMark /><span>sama<span className="brand__period">.</span></span></a>
        <p>A community hub concept for rural and low-connectivity places.</p>
        <div><button onClick={() => scrollTo('features')}>Features</button><button onClick={() => scrollTo('principles')}>Approach</button><button onClick={() => scrollTo('impact')}>Impact</button></div>
        <span>© 2026 Sama Concept</span>
      </footer>

    </div>
  )
}

export default App
