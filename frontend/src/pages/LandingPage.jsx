import { useState } from 'react'
import { postJson } from '../api.js'
import './LandingPage.css'

const tickerItems = [
  ['h', 'ti-flame', '"Invisalign cost Austin" trending +68% - no competitor ranks'],
  ['r', 'ti-trending-up', 'Google Trends: "teeth whitening" momentum building fast'],
  ['a', 'ti-alert-triangle', 'Competitor published 4 new emergency dentist pages'],
  ['n', 'ti-news', 'Austin ranked #3 fastest growing US city'],
  ['r', 'ti-brand-reddit', 'r/Austin: 47 upvotes on whitening dentist thread'],
  ['h', 'ti-eye', 'Competitor ad spend increased on "dental implants Austin"'],
]

const opportunitySections = [
  {
    id: 'seo',
    label: 'SEO OPPORTUNITIES',
    desc: 'Pages to create, prioritized by opportunity score',
    icon: 'ti-search',
    count: 14,
    theme: 's',
    items: [
      {
        title: 'Invisalign cost Austin',
        meta: '1,200/mo | +68% | Easy',
        score: 94,
        detail: 'Invisalign Cost in Austin, TX: Complete 2026 Pricing Guide',
        source: 'Google Trends +68% and 47 Reddit mentions this week',
      },
      {
        title: 'Teeth whitening dentist near me',
        meta: '880/mo | +22% | Easy',
        score: 88,
        detail: 'Professional Teeth Whitening in Austin, TX - Same-Day Results',
        source: 'r/Austin engagement and Google Trends rising',
      },
      {
        title: 'Emergency dentist Austin TX',
        meta: '720/mo | +14% | Medium',
        score: 81,
        detail: 'Emergency Dentist in Austin, TX - Same-Day Appointments',
        source: 'Competitor published 4 pages on this topic this week',
      },
    ],
  },
  {
    id: 'ads',
    label: 'GOOGLE ADWORDS',
    desc: 'Keyword groups, ad copy drafts, bidding strategy',
    icon: 'ti-ad-2',
    count: 6,
    theme: 'a',
    items: [
      {
        title: 'Invisalign Austin [Exact]',
        meta: '800/mo | $4.20 CPC | +68%',
        score: 94,
        detail: 'Invisalign Austin from $99/mo',
        source: 'High purchase intent detected from Google Trends',
      },
      {
        title: 'Emergency dentist Austin [Phrase]',
        meta: '720/mo | $6.80 CPC | +14%',
        score: 88,
        detail: 'Same-Day Emergency Dental Austin',
        source: 'Competitor activity spike on this keyword',
      },
    ],
  },
  {
    id: 'social',
    label: 'SOCIAL CONTENT',
    desc: 'Content briefs from live market signals',
    icon: 'ti-social',
    count: 3,
    theme: 'o',
    items: [
      {
        title: '5 teeth whitening myths debunked',
        meta: 'Instagram carousel | trending',
        score: 94,
        detail: 'Your dentist wants you to stop believing myth #3',
        source: 'r/Austin thread with 47 upvotes',
      },
      {
        title: 'Invisalign vs braces: real cost',
        meta: 'LinkedIn article | +68%',
        score: 88,
        detail: 'The true cost of Invisalign in 2026',
        source: 'Google Trends and LinkedIn dental content trending',
      },
    ],
  },
  {
    id: 'email',
    label: 'EMAIL',
    desc: 'Nurture topics from audience signals',
    icon: 'ti-mail',
    count: 1,
    theme: 'e',
    items: [
      {
        title: 'Dental implant financing options',
        meta: 'High intent | +8%',
        score: 83,
        detail: 'Your guide to dental implant financing in Austin',
        source: 'Recurring patient questions and high search volume',
      },
    ],
  },
]

function LandingPage() {
  const [activeSectionId, setActiveSectionId] = useState('seo')
  const [selectedBySection, setSelectedBySection] = useState({})
  const [monitorStatus, setMonitorStatus] = useState('')

  const activeSection = opportunitySections.find((section) => section.id === activeSectionId)
  const selectedIndex = selectedBySection[activeSectionId] ?? 0
  const selectedOpportunity = activeSection.items[selectedIndex]

  const startMonitor = async (event) => {
    event.preventDefault()
    setMonitorStatus('Starting monitor...')

    try {
      const data = await postJson('/api/monitor')
      setMonitorStatus(data.message)
    } catch (error) {
      setMonitorStatus(error.message || 'Monitor request failed')
    }
  }

  return (
    <>
      <nav aria-label="Main navigation">
        <div className="nav-inner">
          <a className="nav-logo" href="/">
            <div className="nav-logo-mark">
              <i className="ti ti-trending-up" aria-hidden="true" />
            </div>
            <div className="nav-logo-name">
              trend<span>ivo</span>
            </div>
          </a>
          <div className="nav-links">
            <a href="#how">How it works</a>
            <a href="#opps">Opportunities</a>
            <a href="#signals">Signals</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="nav-right">
            <a href="/signin.html" className="nav-sign">
              Sign in
            </a>
            <a href="#pricing" className="nav-cta">
              Start free trial
            </a>
          </div>
        </div>
      </nav>

      <div className="ticker">
        <div className="ticker-inner">
          {[...tickerItems, ...tickerItems].map(([tone, icon, text], index) => (
            <span className={`t-item ${tone}`} key={`${text}-${index}`}>
              <i className={`ti ${icon}`} aria-hidden="true" />
              {text}
            </span>
          ))}
        </div>
      </div>

      <section className="hero">
        <div className="hero-eyebrow">
          <div className="hero-eyebrow-line" />
          <div className="hero-eyebrow-txt">Market Intelligence Platform</div>
        </div>
        <div className="hero-layout">
          <h1>
            Your market is
            <br />
            talking.{' '}
            <em>
              Are you
              <br />
              listening?
            </em>
          </h1>
          <div className="hero-r">
            <p className="hero-desc">
              Trendivo monitors Reddit, Google Trends, competitor moves, and news cycles - then
              automatically builds your SEO strategy, ad campaigns, social content, and email
              briefs.
            </p>
            <div className="hero-btns">
              <a href="#opps" className="btn-blk" onClick={startMonitor}>
                <i className="ti ti-radar" aria-hidden="true" />
                Monitor
              </a>
              <a href="#how" className="btn-out">
                <i className="ti ti-player-play" aria-hidden="true" />
                See how it works
              </a>
            </div>
            <p className="hero-note">
              Trusted by <strong>400+</strong> marketing teams | No credit card required
            </p>
            {monitorStatus && <p className="hero-note">{monitorStatus}</p>}
          </div>
        </div>
        <div className="stats-bar">
          {[
            ['68%', 'faster trend detection vs competitors'],
            ['+4.2k', 'avg. monthly traffic gain per account'],
            ['10x', 'faster than a traditional SEO agency'],
            ['$299', 'vs $3-5k/mo for an equivalent agency'],
          ].map(([value, label]) => (
            <div className="stat-cell" key={label}>
              <div className="stat-val">{value}</div>
              <div className="stat-lbl">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section className="wrap">
        <div className="prob-grid">
          <div>
            <div className="sec-lbl">The problem</div>
            <h2>
              SEO tools show you <em>yesterday&apos;s</em> data
            </h2>
            <p className="body-txt">
              Semrush and Ahrefs tell you what people are already searching for. By the time that
              data exists, 50 competitors have seen the same numbers and are fighting for the same
              positions.
              <br />
              <br />
              The best opportunities exist <strong>before</strong> search volume builds - in Reddit
              threads, competitor moves, news cycles, and community conversations that precede
              demand by weeks.
            </p>
          </div>
          <ComparisonTable />
        </div>
      </section>

      <section className="how-bg" id="how">
        <div className="wrap">
          <div className="sec-lbl">How it works</div>
          <h2>
            Signal to executed brief <em>in minutes</em>
          </h2>
          <div className="steps-grid">
            {[
              ['STEP 01', 'ti-radar', 'Monitor', 'Reddit conversations, Google Trends momentum, competitor publishing, news cycles, and review platforms.', ['Reddit', 'Google Trends', 'Competitors', 'News']],
              ['STEP 02', 'ti-bulb', 'Identify', 'Signals become ranked opportunities scored by momentum, competition level, and first-mover advantage.', ['Opportunity score', 'Gap analysis', 'Trend velocity']],
              ['STEP 03', 'ti-bolt', 'Execute', 'Every opportunity becomes ready-to-use briefs, tickets, ad copy, outlines, and internal links.', ['Confluence', 'Jira', 'Google Ads']],
            ].map(([number, icon, title, text, chips], index) => (
              <div className="step" key={title}>
                <div className="step-n">{number}</div>
                <div className={`step-ico si${index + 1}`}>
                  <i className={`ti ${icon}`} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="chips">
                  {chips.map((chip) => (
                    <span className="chip" key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" id="opps">
        <div className="opp-hdr">
          <div>
            <div className="sec-lbl">Opportunities</div>
            <h2>
              Every channel. <em>One intelligence layer.</em>
            </h2>
          </div>
          <div className="opp-hdr-hint">Click any section to explore</div>
        </div>
        <div className="acc-wrap">
          {opportunitySections.map((section) => (
            <div className="acc-sec" key={section.id}>
              <button
                className={`acc-hd ${section.id === activeSectionId ? 'open' : ''}`}
                type="button"
                onClick={() => setActiveSectionId(section.id)}
              >
                <div className={`acc-ico ai-${section.theme}`}>
                  <i className={`ti ${section.icon}`} aria-hidden="true" />
                </div>
                <div>
                  <div className="acc-info-name">{section.label}</div>
                  <div className="acc-info-sub">{section.desc}</div>
                </div>
                <span className={`acc-pill ap-${section.theme}`}>{section.count} found</span>
                <i
                  className={`ti ti-chevron-down acc-ch-ico ${
                    section.id === activeSectionId ? 'open' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {section.id === activeSectionId && (
                <div className="acc-body open">
                  <div className="list-panel">
                    <div className="list-items">
                      {section.items.map((item, index) => (
                        <button
                          className={`l-row ${index === selectedIndex ? `sel-${section.theme}` : ''}`}
                          key={item.title}
                          type="button"
                          onClick={() =>
                            setSelectedBySection((current) => ({
                              ...current,
                              [section.id]: index,
                            }))
                          }
                        >
                          <div className={`l-score sc-${section.theme}`}>{item.score}</div>
                          <div className="l-info">
                            <div className="l-kw">{item.title}</div>
                            <div className="l-meta">{item.meta}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <OpportunityDetail opportunity={selectedOpportunity} theme={section.theme} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <SignalsSection />
      <PricingSection />
      <TestimonialsSection />
      <FooterSection />
    </>
  )
}

function ComparisonTable() {
  const rows = [
    ['Look up existing keyword databases', 'Generate keywords from real market signals'],
    ['Reactive - shows demand that already exists', 'Predictive - spots trends weeks before they peak'],
    ['Gives you data, you figure out the action', 'Converts signals into ready briefs and tickets'],
    ['Everyone sees the same opportunities', 'Your intelligence is unique to your business'],
    ['$3-5k/mo agency or tedious manual DIY', 'Automated execution at $299/mo'],
  ]

  return (
    <div className="cmp-tbl">
      <div className="cmp-hd">
        <div className="cmp-hd-c">Traditional tools</div>
        <div className="cmp-hd-c">Trendivo</div>
      </div>
      {rows.map(([bad, good]) => (
        <div className="cmp-row" key={bad}>
          <div className="cmp-c bad">
            <i className="ti ti-x" aria-hidden="true" />
            {bad}
          </div>
          <div className="cmp-c good">
            <i className="ti ti-check" aria-hidden="true" />
            {good}
          </div>
        </div>
      ))}
    </div>
  )
}

function OpportunityDetail({ opportunity, theme }) {
  return (
    <div className="det-panel">
      <div className="det-top">
        <div>
          <div className="det-kw">{opportunity.title}</div>
          <div className="det-tags">
            <span className={`d-tag dt-${theme}`}>Score {opportunity.score}</span>
            <span className="d-tag dt-v">{opportunity.meta}</span>
          </div>
        </div>
        <div className="det-score-box">
          <div className="det-sc-num">{opportunity.score}</div>
          <div className="det-sc-lbl">score</div>
        </div>
      </div>
      <div className="d-field">
        <div className="d-field-l">Recommended action</div>
        <div className="d-h1">{opportunity.detail}</div>
      </div>
      <div className="d-field">
        <div className="d-field-l">Signal source</div>
        <div className="d-src">{opportunity.source}</div>
      </div>
      <div className="d-act">
        <button className="d-btn p" type="button">
          <i className="ti ti-brand-confluence" aria-hidden="true" />
          Create brief
        </button>
        <button className="d-btn" type="button">
          <i className="ti ti-ticket" aria-hidden="true" />
          Jira ticket
        </button>
      </div>
    </div>
  )
}

function SignalsSection() {
  return (
    <section className="sig-dark" id="signals">
      <div className="sig-inner">
        <div className="sec-lbl">Signal sources</div>
        <h2>
          We watch your market <em>so you don&apos;t have to</em>
        </h2>
        <p className="sig-sub">
          8 live data sources monitored continuously. Synthesized into ranked opportunities - not
          raw data dumps.
        </p>
        <div className="sig-grid">
          {[
            ['ti-brand-reddit', 'Reddit & Communities', 'Threads, upvotes, and engagement patterns in your niche'],
            ['ti-trending-up', 'Google Trends', 'Momentum scoring before terms peak'],
            ['ti-eye', 'Competitor Activity', 'New pages, ad changes, backlinks, publishing patterns'],
            ['ti-news', 'News & Media', 'Industry coverage, PR angles, and emerging stories'],
            ['ti-star', 'Reviews & Ratings', 'Customer language from reviews and app stores'],
          ].map(([icon, title, text]) => (
            <div className="sig-c" key={title}>
              <div className="sig-c-ico">
                <i className={`ti ${icon}`} aria-hidden="true" />
              </div>
              <h4>{title}</h4>
              <p>{text}</p>
              <span className="sig-c-tag">LIVE</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingSection() {
  const tiers = [
    ['Starter', '$99', 'For small businesses getting started.', ['3 signal sources', '10 SEO opportunities/mo', 'Basic AdWords suggestions']],
    ['Growth', '$299', 'For growing teams that need the full intelligence layer.', ['All 8 signal sources', 'Unlimited opportunities', 'Weekly competitor gap reports']],
    ['Scale', '$799', 'For teams managing multiple products or regions.', ['Everything in Growth', 'Multi-market monitoring', 'Dedicated account manager']],
  ]

  return (
    <section className="pricing-bg" id="pricing">
      <div className="wrap">
        <div className="sec-lbl">Pricing</div>
        <h2>
          Replace your agency. <em>Keep your budget.</em>
        </h2>
        <div className="price-grid">
          {tiers.map(([name, amount, desc, features], index) => (
            <div className={`price-c ${index === 1 ? 'feat' : ''}`} key={name}>
              {index === 1 && <div className="price-pop">Most popular</div>}
              <div className="price-name">{name}</div>
              <div className="price-amt">{amount}</div>
              <div className="price-per">per month</div>
              <hr className="price-hr" />
              <p className="price-desc">{desc}</p>
              <div className="price-feats">
                {features.map((feature) => (
                  <div className="price-feat" key={feature}>
                    <i className="ti ti-check" aria-hidden="true" />
                    {feature}
                  </div>
                ))}
              </div>
              <a href="/signin.html" className={`price-btn ${index === 1 ? 'sol' : 'out'}`}>
                {index === 2 ? 'Talk to sales' : 'Get started free'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="wrap">
      <div className="sec-lbl">What customers say</div>
      <h2>
        Teams who moved faster <em>than their competitors</em>
      </h2>
      <div className="t-grid">
        {[
          ['Sarah Kim', 'Head of Marketing, MedFlow', 'Trendivo spotted a keyword opportunity three weeks before we saw it in Semrush.'],
          ['James Rodriguez', 'CMO, Stackline Commerce', 'We replaced our SEO agency with Trendivo. Better briefs, faster turnaround, a fraction of the cost.'],
          ['Lisa Park', 'Content Director, Brightwave', 'The social content module pulls ideas from real conversations in our niche.'],
        ].map(([name, role, quote]) => (
          <div className="t-card" key={name}>
            <p className="t-quote">&quot;{quote}&quot;</p>
            <div className="t-rule" />
            <div className="t-name">{name}</div>
            <div className="t-role">{role}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function FooterSection() {
  return (
    <>
      <section className="cta-dark">
        <div className="cta-inner">
          <div>
            <h2>
              Stop chasing demand.
              <br />
              Start <em>creating</em> it.
            </h2>
            <p>
              Join marketing teams who spot their next keyword opportunity before competitors know
              it exists.
            </p>
          </div>
          <div className="cta-acts">
            <a href="/signin.html" className="cta-btn">
              <i className="ti ti-arrow-right" aria-hidden="true" />
              Start your free 14-day trial
            </a>
            <a href="#pricing" className="cta-ghost">
              <i className="ti ti-calendar" aria-hidden="true" />
              Book a 20-minute demo
            </a>
            <div className="cta-small">NO CREDIT CARD | CANCEL ANYTIME</div>
          </div>
        </div>
      </section>
      <footer>
        <div className="foot-inner">
          <div className="foot-top">
            <div>
              <div className="foot-logo">
                <div className="foot-logo-mark">
                  <i className="ti ti-trending-up" aria-hidden="true" />
                </div>
                <div className="foot-logo-name">
                  trend<span>ivo</span>
                </div>
              </div>
              <p className="foot-desc">
                Market intelligence that monitors your industry and builds content strategy.
              </p>
              <div className="foot-domain">trendivo.ai</div>
            </div>
            {['Product', 'Company', 'Legal'].map((heading) => (
              <div className="foot-col" key={heading}>
                <div className="foot-h">{heading}</div>
                <a href="#signals">Signals</a>
                <a href="#opps">Opportunities</a>
                <a href="#pricing">Pricing</a>
              </div>
            ))}
          </div>
          <div className="foot-bot">
            <span>2026 Trendivo. All rights reserved.</span>
            <span>Made for marketing teams who move fast.</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default LandingPage
